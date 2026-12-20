import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type ModelKind = "laptop" | "phone";

type Model3DProps = {
  model: ModelKind;
  /** Accent colours used by the model (first is primary). */
  colors?: string[];
  /** Screenshot shown on device screens. */
  image?: string | undefined;
  className?: string;
  label?: string | undefined;
};

type Three = typeof import("three");

/**
 * Procedural 3D hero models rendered with Three.js. The library is loaded on demand,
 * rendering pauses off-screen, models lean towards the pointer and float when idle,
 * and reduced motion (or the site's "Motion off") renders a single still frame.
 */
export function Model3D({
  model,
  colors = ["#2563ff", "#06b6d4", "#f59e0b"],
  image,
  className,
  label,
}: Model3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const colorKey = colors.join(",");

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let disposed = false;
    let cleanup = () => undefined as void;

    const start = async () => {
      const THREE: Three = await import("three");
      const { RoomEnvironment } =
        await import("three/examples/jsm/environments/RoomEnvironment.js");
      const { RoundedBoxGeometry } =
        await import("three/examples/jsm/geometries/RoundedBoxGeometry.js");
      if (disposed) return;
      const palette = colorKey.split(",");

      let renderer: InstanceType<Three["WebGLRenderer"]>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.setAttribute("aria-hidden", "true");
      renderer.domElement.style.display = "block";
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
      camera.position.set(0, 0, 8);
      const key = new THREE.DirectionalLight("#ffffff", 2.2);
      key.position.set(3, 5, 6);
      scene.add(key);
      const rim = new THREE.PointLight(palette[0], 30, 20);
      rim.position.set(-4, -2, 3);
      scene.add(rim);

      const root = new THREE.Group();
      scene.add(root);
      const disposables: { dispose: () => void }[] = [];
      const track = <T extends { dispose: () => void }>(item: T) => {
        disposables.push(item);
        return item;
      };

      {
        const loader = new THREE.TextureLoader();
        const fitQueue: (() => void)[] = [];
        const texture = image
          ? loader.load(image, () => {
              fitQueue.forEach((fit) => fit());
              render();
            })
          : null;
        if (texture) {
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.anisotropy = 8;
        }
        /** Cover-fit the screenshot to the screen's aspect ratio, anchored to the top. */
        const fitScreen = (screenAspect: number) => {
          if (!texture) return;
          const apply = () => {
            const source = texture.image as { width?: number; height?: number } | undefined;
            if (!source?.width || !source.height) return;
            const imageAspect = source.width / source.height;
            if (imageAspect > screenAspect) {
              texture.repeat.set(screenAspect / imageAspect, 1);
              texture.offset.set((1 - texture.repeat.x) / 2, 0);
            } else {
              texture.repeat.set(1, imageAspect / screenAspect);
              texture.offset.set(0, 1 - texture.repeat.y);
            }
            texture.needsUpdate = true;
            render();
          };
          if ((texture.image as { width?: number } | undefined)?.width) apply();
          else fitQueue.push(apply);
        };
        const shell = track(
          new THREE.MeshPhysicalMaterial({
            color: "#151a2c",
            metalness: 0.7,
            roughness: 0.3,
            clearcoat: 1,
          }),
        );
        const screenMaterial = track(
          new THREE.MeshBasicMaterial({ color: texture ? "#ffffff" : "#1d2a55", map: texture }),
        );
        if (model === "phone") {
          const body = new THREE.Mesh(
            track(new RoundedBoxGeometry(1.9, 3.9, 0.22, 6, 0.28)),
            shell,
          );
          const screen = new THREE.Mesh(track(new THREE.PlaneGeometry(1.72, 3.66)), screenMaterial);
          screen.position.z = 0.115;
          fitScreen(1.72 / 3.66);
          root.add(body, screen);
          root.rotation.set(0.12, -0.45, 0.06);
        } else {
          const lid = new THREE.Group();
          const lidBody = new THREE.Mesh(
            track(new RoundedBoxGeometry(4.2, 2.75, 0.12, 4, 0.06)),
            shell,
          );
          const screen = new THREE.Mesh(track(new THREE.PlaneGeometry(3.95, 2.5)), screenMaterial);
          screen.position.z = 0.065;
          fitScreen(3.95 / 2.5);
          lid.add(lidBody, screen);
          lid.position.set(0, 1.375, 0);
          const hinge = new THREE.Group();
          hinge.add(lid);
          hinge.rotation.x = -0.18;
          const base = new THREE.Mesh(
            track(new RoundedBoxGeometry(4.3, 0.14, 2.9, 4, 0.06)),
            shell,
          );
          base.position.set(0, -0.07, 1.45);
          const laptop = new THREE.Group();
          laptop.add(hinge, base);
          laptop.position.y = -0.9;
          root.add(laptop);
          root.rotation.set(0.22, -0.5, 0);
          camera.position.set(0, 0.6, 9.5);
        }
      }

      const pointer = { x: 0, y: 0 };
      const tilt = { x: 0, y: 0 };
      const baseRotation = { x: root.rotation.x, y: root.rotation.y };
      const onPointer = (event: PointerEvent) => {
        pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const still = () => reduced || document.documentElement.dataset["motion"] === "paused";
      let visible = true;
      let frame = 0;
      let lastFrame = performance.now();
      let time = 0;

      function render() {
        renderer.render(scene, camera);
      }
      const animate = () => {
        frame = 0;
        if (!visible || document.hidden || still()) return;
        const now = performance.now();
        const delta = Math.min(0.05, (now - lastFrame) / 1000);
        lastFrame = now;
        time += delta;
        tilt.x += (pointer.y * 0.25 - tilt.x) * 0.05;
        tilt.y += (pointer.x * 0.4 - tilt.y) * 0.05;
        root.rotation.x = baseRotation.x + tilt.x;
        root.rotation.y = baseRotation.y + tilt.y;
        root.position.y = Math.sin(time * 0.9) * 0.12;
        render();
        frame = window.requestAnimationFrame(animate);
      };
      const ensure = () => {
        if (!frame && visible && !still()) frame = window.requestAnimationFrame(animate);
        else if (still()) render();
      };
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
      const io = new IntersectionObserver(([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        ensure();
      });
      io.observe(mount);
      const motion = new MutationObserver(ensure);
      motion.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-motion"],
      });
      resize();
      ensure();
      setReady(true);

      cleanup = () => {
        window.cancelAnimationFrame(frame);
        window.removeEventListener("pointermove", onPointer);
        observer.disconnect();
        io.disconnect();
        motion.disconnect();
        disposables.forEach((item) => item.dispose());
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    // Load only when the model is near the viewport.
    const gate = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        gate.disconnect();
        void start();
      },
      { rootMargin: "200px" },
    );
    gate.observe(mount);

    return () => {
      disposed = true;
      gate.disconnect();
      cleanup();
    };
  }, [model, colorKey, image]);

  return (
    <div
      ref={mountRef}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-ready={ready ? "true" : "false"}
      className={cn("model-3d relative", className)}
    />
  );
}
