import { useEffect, useRef, useState } from "react";
import { Eraser, Hammer, Mountain, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

const palette = [
  { name: "Moss", color: "#4f9d5b" },
  { name: "Soil", color: "#8a5a3b" },
  { name: "Stone", color: "#8b93a3" },
  { name: "Timber", color: "#c08a4d" },
  { name: "Glass", color: "#22d3ee" },
  { name: "Gold", color: "#f59e0b" },
  { name: "Signal", color: "#2563ff" },
];

const SIZE = 14;
type Tool = "build" | "erase";

type Api = {
  generate: () => void;
  clear: () => void;
};

/** Value noise for the island generator — seeded, smooth, no dependencies. */
function noise2(seed: number) {
  const hash = (x: number, y: number) => {
    const s = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
    return s - Math.floor(s);
  };
  return (x: number, y: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const u = xf * xf * (3 - 2 * xf);
    const v = yf * yf * (3 - 2 * yf);
    const a = hash(xi, yi);
    const b = hash(xi + 1, yi);
    const c = hash(xi, yi + 1);
    const d = hash(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
}

/** Voxel Builder — a Three.js creative-mode sandbox: orbit, place and erase blocks, generate islands. */
export function VoxelBuilder() {
  const mountRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<Api | null>(null);
  const toolRef = useRef<Tool>("build");
  const colorRef = useRef(0);
  const [tool, setTool] = useState<Tool>("build");
  const [color, setColor] = useState(0);
  const [count, setCount] = useState(0);
  const [ready, setReady] = useState(false);

  toolRef.current = tool;
  colorRef.current = color;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let disposed = false;
    let cleanup = () => undefined as void;

    void (async () => {
      const THREE = await import("three");
      const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");
      if (disposed) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      mount.appendChild(renderer.domElement);
      renderer.domElement.style.display = "block";
      renderer.domElement.setAttribute("aria-hidden", "true");

      const scene = new THREE.Scene();
      scene.background = new THREE.Color("#0b1020");
      scene.fog = new THREE.Fog("#0b1020", 34, 70);
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
      camera.position.set(14.5, 12.5, 16);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.target.set(0, 1.2, 0);
      controls.enableDamping = false;
      controls.minDistance = 12;
      controls.maxDistance = 48;
      controls.maxPolarAngle = Math.PI * 0.48;
      controls.mouseButtons = {
        LEFT: -1 as never,
        MIDDLE: THREE.MOUSE.DOLLY,
        RIGHT: THREE.MOUSE.ROTATE,
      };
      controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };

      scene.add(new THREE.HemisphereLight("#cfe0ff", "#1c2238", 1.3));
      const sun = new THREE.DirectionalLight("#fff1d6", 2.4);
      sun.position.set(14, 26, 10);
      sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024);
      Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16 });
      scene.add(sun);

      const base = new THREE.Mesh(
        new THREE.BoxGeometry(SIZE, 0.6, SIZE),
        new THREE.MeshStandardMaterial({ color: "#151d36", roughness: 0.95 }),
      );
      base.position.y = -0.3;
      base.receiveShadow = true;
      scene.add(base);
      const grid = new THREE.GridHelper(SIZE, SIZE, "#2a3558", "#1f2946");
      grid.position.y = 0.01;
      scene.add(grid);

      const geometry = new THREE.BoxGeometry(1, 1, 1);
      const materials = palette.map((item) =>
        item.name === "Glass"
          ? new THREE.MeshPhysicalMaterial({
              color: item.color,
              roughness: 0.1,
              transmission: 0.55,
              transparent: true,
              opacity: 0.75,
            })
          : new THREE.MeshStandardMaterial({ color: item.color, roughness: 0.75 }),
      );
      const ghost = new THREE.Mesh(
        geometry,
        new THREE.MeshBasicMaterial({
          color: "#ffffff",
          transparent: true,
          opacity: 0.25,
          depthWrite: false,
        }),
      );
      ghost.visible = false;
      scene.add(ghost);

      const blocks = new Map<string, InstanceType<typeof THREE.Mesh>>();
      const key = (x: number, y: number, z: number) => `${x},${y},${z}`;
      const half = SIZE / 2;
      const inBounds = (x: number, y: number, z: number) =>
        x >= -half && x < half && z >= -half && z < half && y >= 0 && y < 12;

      const add = (x: number, y: number, z: number, material: number) => {
        if (!inBounds(x, y, z) || blocks.has(key(x, y, z))) return;
        const mesh = new THREE.Mesh(geometry, materials[material]!);
        mesh.position.set(x + 0.5, y + 0.5, z + 0.5);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.userData = { x, y, z };
        scene.add(mesh);
        blocks.set(key(x, y, z), mesh);
      };
      const remove = (x: number, y: number, z: number) => {
        const mesh = blocks.get(key(x, y, z));
        if (!mesh) return;
        scene.remove(mesh);
        blocks.delete(key(x, y, z));
      };
      const clear = () => {
        for (const mesh of blocks.values()) scene.remove(mesh);
        blocks.clear();
      };

      const generate = () => {
        clear();
        const n = noise2(Math.random() * 1000);
        for (let x = -half; x < half; x += 1) {
          for (let z = -half; z < half; z += 1) {
            const falloff = 1 - Math.min(1, Math.hypot(x + 0.5, z + 0.5) / (half * 0.98));
            const h = Math.round(
              (n(x * 0.18, z * 0.18) * 0.7 + n(x * 0.45, z * 0.45) * 0.3) * 7 * falloff,
            );
            for (let y = 0; y < h; y += 1)
              add(x, y, z, y === h - 1 ? (h > 4 ? 2 : 0) : y > h - 3 ? 1 : 2);
          }
        }
        // a small timber tower with a gold beacon
        const tx = -2;
        const tz = 1;
        let top = 0;
        while (blocks.has(key(tx, top, tz))) top += 1;
        for (let y = top; y < top + 4; y += 1) add(tx, y, tz, 3);
        add(tx, top + 4, tz, 5);
        add(tx + 1, top + 2, tz, 4);
        add(tx - 1, top + 2, tz, 4);
        setCount(blocks.size);
        render();
      };

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      const pick = (event: PointerEvent) => {
        const bounds = renderer.domElement.getBoundingClientRect();
        pointer.set(
          ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
          -((event.clientY - bounds.top) / bounds.height) * 2 + 1,
        );
        raycaster.setFromCamera(pointer, camera);
        return raycaster.intersectObjects([...blocks.values(), base], false)[0];
      };
      const targetFor = (hit: ReturnType<typeof pick>) => {
        if (!hit || !hit.face) return null;
        if (toolRef.current === "erase") {
          if (hit.object === base) return null;
          const { x, y, z } = hit.object.userData as { x: number; y: number; z: number };
          return { x, y, z };
        }
        const point = hit.point.clone().add(hit.face.normal.clone().multiplyScalar(0.5));
        return {
          x: Math.floor(point.x),
          y: Math.max(0, Math.floor(point.y)),
          z: Math.floor(point.z),
        };
      };

      let down: { x: number; y: number } | null = null;
      const onMove = (event: PointerEvent) => {
        const target = targetFor(pick(event));
        ghost.visible = Boolean(target) && event.pointerType !== "touch";
        if (target) ghost.position.set(target.x + 0.5, target.y + 0.5, target.z + 0.5);
        render();
      };
      const onDown = (event: PointerEvent) => {
        down = { x: event.clientX, y: event.clientY };
      };
      const onUp = (event: PointerEvent) => {
        if (!down || event.button === 2) return;
        const moved = Math.hypot(event.clientX - down.x, event.clientY - down.y);
        down = null;
        if (moved > 6) return;
        const target = targetFor(pick(event));
        if (!target) return;
        if (toolRef.current === "erase") remove(target.x, target.y, target.z);
        else add(target.x, target.y, target.z, colorRef.current);
        setCount(blocks.size);
        render();
      };
      const canvas = renderer.domElement;
      canvas.addEventListener("pointermove", onMove);
      canvas.addEventListener("pointerdown", onDown);
      canvas.addEventListener("pointerup", onUp);
      canvas.addEventListener("pointerleave", () => {
        ghost.visible = false;
        render();
      });
      canvas.addEventListener("contextmenu", (event) => event.preventDefault());

      const render = () => renderer.render(scene, camera);
      controls.addEventListener("change", render);
      const resize = () => {
        const width = mount.clientWidth;
        const height = mount.clientHeight;
        renderer.setSize(width, height, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        camera.aspect = width / Math.max(1, height);
        camera.updateProjectionMatrix();
        render();
      };
      const observer = new ResizeObserver(resize);
      observer.observe(mount);
      resize();
      generate();
      apiRef.current = { generate, clear: () => (clear(), setCount(0), render()) };
      setReady(true);

      cleanup = () => {
        observer.disconnect();
        controls.dispose();
        geometry.dispose();
        materials.forEach((material) => material.dispose());
        renderer.dispose();
        canvas.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div className="grid gap-4">
      <div
        ref={mountRef}
        data-cursor-label={tool === "build" ? "Place" : "Erase"}
        aria-label="Voxel Builder 3D scene. Click to place or erase blocks, right-drag or one-finger drag to orbit, scroll or pinch to zoom."
        role="img"
        className="relative aspect-[4/3] w-full touch-none overflow-hidden rounded-2xl border border-ink-border bg-ink sm:aspect-[16/10]"
      >
        {!ready ? (
          <span className="mono-label absolute inset-0 grid place-items-center text-ink-muted">
            Loading 3D…
          </span>
        ) : null}
        <span className="mono-label pointer-events-none absolute top-4 left-4 rounded-full bg-ink/70 px-3 py-1.5 text-ink-muted backdrop-blur">
          {count} blocks
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <div
          className="flex rounded-full border border-border bg-card p-1"
          role="group"
          aria-label="Tool"
        >
          {(
            [
              ["build", Hammer, "Build"],
              ["erase", Eraser, "Erase"],
            ] as const
          ).map(([id, Icon, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={tool === id}
              onClick={() => setTool(id)}
              className={cn(
                "inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-medium",
                tool === id
                  ? "bg-ink text-ink-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon aria-hidden className="size-4" /> {label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Block colour">
          {palette.map((item, index) => (
            <button
              key={item.name}
              type="button"
              aria-label={item.name}
              aria-pressed={color === index}
              onClick={() => {
                setColor(index);
                setTool("build");
              }}
              className={cn(
                "size-10 rounded-xl border-2 transition-transform hover:-translate-y-0.5",
                color === index ? "border-foreground" : "border-transparent",
              )}
              style={{ background: item.color }}
            />
          ))}
        </div>
        <div className="ml-auto flex gap-2">
          <button
            type="button"
            onClick={() => apiRef.current?.generate()}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground"
          >
            <Mountain aria-hidden className="size-4" /> New island
          </button>
          <button
            type="button"
            onClick={() => apiRef.current?.clear()}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium"
          >
            <RotateCcw aria-hidden className="size-4" /> Clear
          </button>
        </div>
      </div>
      <p className="mono-label">
        Click to place · right-drag to orbit · scroll to zoom · touch: tap to place, drag to orbit
      </p>
    </div>
  );
}
