import { useEffect, useRef, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

type ShaderFieldProps = {
  /** Three hex colours blended by the flow field. */
  colors?: [string, string, string];
  /** "aurora" flowing light; "horizon" adds a receding perspective grid floor. */
  variant?: "aurora" | "horizon";
  /** Base colour behind the light. */
  tone?: "dark" | "light";
  intensity?: number;
  className?: string;
};

const VERTEX = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

const FRAGMENT = `
precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uPointer;
uniform vec3 uA;
uniform vec3 uB;
uniform vec3 uC;
uniform vec3 uBase;
uniform float uHorizon;
uniform float uIntensity;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  vec2 p = (gl_FragCoord.xy - 0.5 * uResolution.xy) / uResolution.y;
  vec2 m = (uPointer - 0.5) * vec2(uResolution.x / uResolution.y, 1.0);
  float t = uTime * 0.06;

  // domain-warped flow field
  vec2 q = vec2(fbm(p * 1.4 + t), fbm(p * 1.4 - t + 4.0));
  vec2 r = vec2(fbm(p * 1.8 + q * 1.6 + vec2(1.7, 9.2) + t * 1.4), fbm(p * 1.8 + q * 1.6 + vec2(8.3, 2.8) - t));
  float f = fbm(p * 1.2 + r * 1.8);
  float pointer = exp(-4.0 * length(p - m));

  vec3 col = uBase;
  col = mix(col, uA, smoothstep(0.25, 0.85, f) * 0.85 * uIntensity);
  col = mix(col, uB, smoothstep(0.45, 1.0, r.x) * 0.7 * uIntensity);
  col = mix(col, uC, smoothstep(0.55, 1.0, q.y) * 0.45 * uIntensity);
  col += uA * pointer * 0.35 * uIntensity;

  if (uHorizon > 0.5) {
    float horizon = 0.42;
    if (uv.y < horizon) {
      float depth = (horizon - uv.y);
      vec2 g = vec2((uv.x - 0.5) / depth, 1.0 / depth + uTime * 0.6);
      vec2 grid = abs(fract(g * vec2(0.9, 0.35)) - 0.5);
      float line = 1.0 - smoothstep(0.0, 0.04 * depth * 6.0 + 0.012, min(grid.x, grid.y));
      float fade = smoothstep(0.0, 0.32, depth);
      col = mix(col, uB, line * fade * 0.55);
    }
    col += uA * exp(-60.0 * abs(uv.y - horizon)) * 0.5;
  }

  // vignette + film grain
  col *= mix(1.0, 0.72, smoothstep(0.4, 1.2, length(p)));
  col += (hash(gl_FragCoord.xy + uTime) - 0.5) * 0.035;
  gl_FragColor = vec4(col, 1.0);
}
`;

function rgb(hex: string): [number, number, number] {
  const value = Number.parseInt(hex.replace("#", ""), 16);
  return [((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
}

/**
 * Animated WebGL light field used behind page heroes. Rendered at reduced resolution,
 * paused off-screen and in hidden tabs, and frozen for reduced motion or "Motion off".
 */
export function ShaderField({
  colors = ["#2563ff", "#06b6d4", "#f59e0b"],
  variant = "aurora",
  tone = "dark",
  intensity = 1,
  className,
}: ShaderFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const colorKey = colors.join(",");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      powerPreference: "low-power",
    });
    if (!gl) {
      canvas.dataset["fallback"] = "true";
      return;
    }

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      canvas.dataset["fallback"] = "true";
      return;
    }
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uResolution = uniform("uResolution");
    const uTime = uniform("uTime");
    const uPointer = uniform("uPointer");
    const [a, b, c] = colorKey.split(",").map(rgb) as [number, number, number][];
    gl.uniform3fv(uniform("uA"), a!);
    gl.uniform3fv(uniform("uB"), b!);
    gl.uniform3fv(uniform("uC"), c!);
    gl.uniform3fv(
      uniform("uBase"),
      tone === "dark" ? [0.043, 0.063, 0.125] : [0.965, 0.973, 0.996],
    );
    gl.uniform1f(uniform("uHorizon"), variant === "horizon" ? 1 : 0);
    gl.uniform1f(uniform("uIntensity"), tone === "dark" ? intensity : intensity * 0.55);

    const pointer = { x: 0.65, y: 0.6, tx: 0.65, ty: 0.6 };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const paused = () => reduced || document.documentElement.dataset["motion"] === "paused";
    let visible = true;
    let frame = 0;
    const start = performance.now() - Math.random() * 20000;

    const resize = () => {
      const scale = 0.55;
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      draw(performance.now());
    };
    const draw = (now: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.uniform2f(uPointer, pointer.x, pointer.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const tick = (now: number) => {
      frame = 0;
      if (!visible || document.hidden || paused()) return;
      draw(now);
      frame = window.requestAnimationFrame(tick);
    };
    const ensure = () => {
      if (!frame && visible && !paused()) frame = window.requestAnimationFrame(tick);
    };
    const onPointer = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointer.tx = (event.clientX - bounds.left) / Math.max(1, bounds.width);
      pointer.ty = 1 - (event.clientY - bounds.top) / Math.max(1, bounds.height);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      ensure();
    });
    io.observe(canvas);
    const motion = new MutationObserver(ensure);
    motion.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", ensure);
    resize();
    ensure();
    canvas.dataset["ready"] = "true";

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      io.disconnect();
      motion.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", ensure);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [colorKey, variant, tone, intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn("shader-field pointer-events-none absolute inset-0 h-full w-full", className)}
      data-tone={tone}
      style={
        {
          "--sf-a": colors[0],
          "--sf-b": colors[1],
        } as CSSProperties
      }
    />
  );
}
