import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Minus, Plus, RotateCcw, X } from "lucide-react";
import { useMotionAllowed } from "@/components/home/motion";
import {
  galaxyPlanets as planets,
  galaxyRings as rings,
  galaxyTones as tones,
  planetAngle,
  ringRadius,
} from "@/components/galaxy/data";
import type { WorkItem } from "@/lib/portfolioView";
import { playCue } from "@/lib/sound";
import { cn } from "@/lib/utils";

type Api = { zoom: (factor: number) => void; reset: () => void };

/**
 * Project Galaxy: the studio's real projects as glowing planets, one orbit per line of work,
 * around a bright core. Built with techniques from the official three.js examples (bloom
 * post-processing, raycast picking, orbit controls). Drag to turn the system, point at a planet
 * to read it, click it (or pick it from the list) to open its details.
 */
export function ProjectGalaxy() {
  const mountRef = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<Api | null>(null);
  const motion = useMotionAllowed();
  const motionRef = useRef(motion);
  const selectedRef = useRef<number | null>(null);
  const [ready, setReady] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);

  motionRef.current = motion;
  selectedRef.current = selected;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let disposed = false;
    let cleanup = () => {};

    void (async () => {
      const THREE = await import("three");
      const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");
      const { EffectComposer } =
        await import("three/examples/jsm/postprocessing/EffectComposer.js");
      const { RenderPass } = await import("three/examples/jsm/postprocessing/RenderPass.js");
      const { UnrealBloomPass } =
        await import("three/examples/jsm/postprocessing/UnrealBloomPass.js");
      const { OutputPass } = await import("three/examples/jsm/postprocessing/OutputPass.js");
      if (disposed) return;

      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.domElement.style.display = "block";
      mount.prepend(renderer.domElement);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color("#05070f");
      scene.fog = new THREE.Fog("#05070f", 22, 60);

      const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 200);
      const home = new THREE.Vector3(0, 7.2, 15.5);
      camera.position.copy(home);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.enablePan = false;
      controls.enableZoom = false; // zoom with the buttons, so the page still scrolls
      controls.minPolarAngle = 0.35;
      controls.maxPolarAngle = 1.45;
      controls.rotateSpeed = 0.6;
      controls.autoRotateSpeed = 0.35;

      scene.add(new THREE.AmbientLight("#8ea6ff", 0.55));
      const coreLight = new THREE.PointLight("#6aa8ff", 40, 40, 1.6);
      scene.add(coreLight);

      // The core: a bright sphere inside a slowly turning wire shell.
      const coreGeometry = new THREE.SphereGeometry(1.05, 48, 32);
      const coreMaterial = new THREE.MeshStandardMaterial({
        color: "#2563ff",
        emissive: "#2563ff",
        emissiveIntensity: 1.15,
        roughness: 0.3,
      });
      const core = new THREE.Mesh(coreGeometry, coreMaterial);
      scene.add(core);
      const shellGeometry = new THREE.IcosahedronGeometry(1.6, 1);
      const shellMaterial = new THREE.MeshBasicMaterial({
        color: "#06b6d4",
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      });
      const shell = new THREE.Mesh(shellGeometry, shellMaterial);
      scene.add(shell);

      // Stars on a far shell.
      const starCount = 1400;
      const starPositions = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount; i++) {
        const radius = 28 + Math.random() * 30;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        starPositions[i * 3 + 1] = radius * Math.cos(phi);
        starPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
      }
      const starGeometry = new THREE.BufferGeometry();
      starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
      const starMaterial = new THREE.PointsMaterial({
        color: "#9db8ff",
        size: 0.09,
        sizeAttenuation: true,
      });
      scene.add(new THREE.Points(starGeometry, starMaterial));

      // Orbits and planets.
      const system = new THREE.Group();
      scene.add(system);
      const planetGeometry = new THREE.SphereGeometry(1, 28, 18);
      const disposables: Array<{ dispose: () => void }> = [];
      const ringGroups = rings.map((ring, ringIndex) => {
        const radius = ringRadius(ringIndex);
        const group = new THREE.Group();
        group.rotation.x = 0.05 * (ringIndex % 2 ? 1 : -1);
        group.rotation.z = 0.04 * ringIndex;
        const points = Array.from({ length: 160 }, (_, step) => {
          const angle = (step / 160) * Math.PI * 2;
          return new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
        });
        const orbitGeometry = new THREE.BufferGeometry().setFromPoints(points);
        const orbitMaterial = new THREE.LineBasicMaterial({
          color: tones[ring.category] ?? "#ffffff",
          transparent: true,
          opacity: 0.22,
        });
        group.add(new THREE.LineLoop(orbitGeometry, orbitMaterial));
        disposables.push(orbitGeometry, orbitMaterial);
        system.add(group);
        return { group, radius, speed: 0.16 / Math.sqrt(radius) };
      });

      const meshes = planets.map((planet, planetIndex) => {
        const tone = tones[planet.item.category] ?? "#ffffff";
        const material = new THREE.MeshStandardMaterial({
          color: tone,
          emissive: tone,
          emissiveIntensity: 0.75,
          roughness: 0.45,
          metalness: 0.1,
        });
        disposables.push(material);
        const mesh = new THREE.Mesh(planetGeometry, material);
        const size = planet.item.kind === "Case study" ? 0.3 : 0.22;
        mesh.scale.setScalar(size);
        mesh.userData = {
          planetIndex,
          size,
          angle: planetAngle(planet),
        };
        ringGroups[planet.ringIndex]!.group.add(mesh);
        return mesh;
      });

      // A thin ring that marks the planet you picked.
      const markerGeometry = new THREE.RingGeometry(1.5, 1.7, 48);
      const markerMaterial = new THREE.MeshBasicMaterial({
        color: "#ffffff",
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
      });
      const marker = new THREE.Mesh(markerGeometry, markerMaterial);
      marker.visible = false;
      scene.add(marker);

      const composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.9, 0.55, 0.12);
      composer.addPass(bloom);
      composer.addPass(new OutputPass());

      const resize = () => {
        const width = mount.clientWidth;
        const height = mount.clientHeight;
        renderer.setSize(width, height, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        composer.setSize(width, height);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };
      resize();

      // Picking.
      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2(9, 9);
      let hover: number | null = null;
      let down = { x: 0, y: 0 };
      const onMove = (event: PointerEvent) => {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.set(
          ((event.clientX - rect.left) / rect.width) * 2 - 1,
          -((event.clientY - rect.top) / rect.height) * 2 + 1,
        );
      };
      const onLeave = () => pointer.set(9, 9);
      const onDown = (event: PointerEvent) => {
        down = { x: event.clientX, y: event.clientY };
      };
      const onUp = (event: PointerEvent) => {
        const moved = Math.hypot(event.clientX - down.x, event.clientY - down.y);
        if (moved < 6 && hover !== null) {
          setSelected(hover);
          playCue("pop");
        }
      };
      renderer.domElement.addEventListener("pointermove", onMove);
      renderer.domElement.addEventListener("pointerleave", onLeave);
      renderer.domElement.addEventListener("pointerdown", onDown);
      renderer.domElement.addEventListener("pointerup", onUp);

      const world = new THREE.Vector3();
      const clock = new THREE.Clock();
      const tick = () => {
        const dt = Math.min(clock.getDelta(), 0.05);
        const moving = motionRef.current;
        controls.autoRotate = moving && hover === null;
        if (moving) {
          ringGroups.forEach((ring) => {
            ring.group.children.forEach((child) => {
              if (child.userData["angle"] === undefined) return;
              child.userData["angle"] += ring.speed * dt;
            });
          });
          shell.rotation.y += dt * 0.15;
          shell.rotation.x += dt * 0.05;
        }
        const pulse = moving ? 1 + Math.sin(clock.elapsedTime * 1.6) * 0.04 : 1;
        core.scale.setScalar(pulse);

        meshes.forEach((mesh, index) => {
          const ring = ringGroups[planets[index]!.ringIndex]!;
          const angle = mesh.userData["angle"] as number;
          mesh.position.set(Math.cos(angle) * ring.radius, 0, Math.sin(angle) * ring.radius);
          const size = mesh.userData["size"] as number;
          const target = index === hover || index === selectedRef.current ? size * 1.7 : size;
          mesh.scale.setScalar(mesh.scale.x + (target - mesh.scale.x) * 0.2);
        });

        raycaster.setFromCamera(pointer, camera);
        const hit = raycaster.intersectObjects(meshes, false)[0];
        const next = hit ? (hit.object.userData["planetIndex"] as number) : null;
        if (next !== hover) {
          hover = next;
          setHovered(next);
          renderer.domElement.style.cursor = next === null ? "grab" : "pointer";
        }

        // The tooltip follows the hovered planet on screen.
        const tip = tipRef.current;
        if (tip && hover !== null) {
          meshes[hover]!.getWorldPosition(world);
          world.project(camera);
          tip.style.transform = `translate(${((world.x + 1) / 2) * mount.clientWidth}px, ${((1 - world.y) / 2) * mount.clientHeight}px)`;
        }

        const chosen = selectedRef.current;
        if (chosen !== null) {
          meshes[chosen]!.getWorldPosition(world);
          marker.visible = true;
          marker.position.copy(world);
          marker.scale.setScalar((meshes[chosen]!.userData["size"] as number) * 1.4);
          marker.lookAt(camera.position);
        } else {
          marker.visible = false;
        }

        controls.update();
        composer.render();
      };

      let visible = true;
      const io = new IntersectionObserver(([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        renderer.setAnimationLoop(visible && !document.hidden ? tick : null);
      });
      io.observe(mount);
      const onVisibility = () =>
        renderer.setAnimationLoop(visible && !document.hidden ? tick : null);
      document.addEventListener("visibilitychange", onVisibility);
      const observer = new ResizeObserver(resize);
      observer.observe(mount);

      apiRef.current = {
        zoom: (factor) => {
          const distance = THREE.MathUtils.clamp(camera.position.length() * factor, 8, 26);
          camera.position.setLength(distance);
        },
        reset: () => {
          camera.position.copy(home);
          controls.target.set(0, 0, 0);
          setSelected(null);
        },
      };
      renderer.setAnimationLoop(tick);
      setReady(true);

      cleanup = () => {
        renderer.setAnimationLoop(null);
        io.disconnect();
        observer.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        renderer.domElement.removeEventListener("pointermove", onMove);
        renderer.domElement.removeEventListener("pointerleave", onLeave);
        renderer.domElement.removeEventListener("pointerdown", onDown);
        renderer.domElement.removeEventListener("pointerup", onUp);
        controls.dispose();
        [
          coreGeometry,
          coreMaterial,
          shellGeometry,
          shellMaterial,
          starGeometry,
          starMaterial,
          planetGeometry,
          markerGeometry,
          markerMaterial,
          ...disposables,
        ].forEach((item) => item.dispose());
        bloom.dispose();
        composer.dispose();
        renderer.dispose();
        renderer.domElement.remove();
        apiRef.current = null;
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  const hoveredItem: WorkItem | undefined = hovered === null ? undefined : planets[hovered]?.item;
  const chosen = selected === null ? undefined : planets[selected]?.item;

  return (
    <div className="grid gap-4">
      <div
        ref={mountRef}
        role="img"
        aria-label="Project Galaxy: a 3D map of the studio's projects as planets orbiting a core, one orbit per line of work. Drag to turn it; pick a project from the list below to open its details."
        className="relative aspect-[4/3] w-full touch-none overflow-hidden rounded-2xl border border-ink-border bg-[#05070f] sm:aspect-[16/10]"
      >
        {!ready ? (
          <span className="mono-label absolute inset-0 grid place-items-center text-ink-muted">
            Loading 3D…
          </span>
        ) : null}

        <div
          ref={tipRef}
          aria-hidden
          className={cn(
            "pointer-events-none absolute top-0 left-0 transition-opacity duration-150",
            hoveredItem ? "opacity-100" : "opacity-0",
          )}
        >
          <div className="mt-4 ml-4 rounded-lg border border-white/15 bg-black/75 px-3 py-2 whitespace-nowrap text-ink-foreground backdrop-blur">
            <p className="text-sm font-semibold">{hoveredItem?.name}</p>
            <p className="font-mono text-[0.58rem] tracking-[0.14em] text-ink-muted uppercase">
              {hoveredItem?.category} · click to open
            </p>
          </div>
        </div>

        <div className="pointer-events-none absolute top-4 left-4 flex flex-wrap gap-1.5">
          {rings.map((ring) => (
            <span
              key={ring.category}
              className="inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[0.65rem] text-ink-muted backdrop-blur"
            >
              <span
                aria-hidden
                className="size-2 rounded-full"
                style={{ background: tones[ring.category] }}
              />
              {ring.category}
            </span>
          ))}
        </div>

        <div className="absolute top-4 right-4 flex flex-col gap-1.5">
          {(
            [
              ["Zoom in", Plus, () => apiRef.current?.zoom(0.85)],
              ["Zoom out", Minus, () => apiRef.current?.zoom(1.18)],
              ["Reset view", RotateCcw, () => apiRef.current?.reset()],
            ] as const
          ).map(([label, Icon, run]) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onClick={run}
              className="grid size-10 place-items-center rounded-full border border-white/15 bg-black/60 text-ink-foreground backdrop-blur transition-colors hover:bg-white/10"
            >
              <Icon aria-hidden className="size-4" />
            </button>
          ))}
        </div>

        {chosen ? (
          <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/15 bg-black/70 p-4 text-ink-foreground backdrop-blur-md sm:inset-x-auto sm:left-4 sm:max-w-sm">
            <button
              type="button"
              aria-label="Close details"
              onClick={() => setSelected(null)}
              className="absolute top-2 right-2 grid size-9 place-items-center rounded-full hover:bg-white/10"
            >
              <X aria-hidden className="size-4" />
            </button>
            <p className="font-mono text-[0.6rem] tracking-[0.14em] text-cyan uppercase">
              {chosen.category} · {chosen.kind}
            </p>
            <p className="mt-1.5 pr-8 text-base leading-snug font-semibold">{chosen.title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{chosen.summary}</p>
            {chosen.href ? (
              <a
                href={chosen.href}
                target={chosen.external ? "_blank" : undefined}
                rel={chosen.external ? "noreferrer" : undefined}
                className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-cyan px-4 text-sm font-semibold text-ink"
              >
                {chosen.action} <ArrowUpRight aria-hidden className="size-4" />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>

      <a
        href="/galaxy"
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary"
      >
        <span>
          <span className="block font-semibold">Open the full Project Galaxy website</span>
          <span className="block text-sm text-muted-foreground">
            A scroll-through 3D site: fly from planet to planet, one project per stop.
          </span>
        </span>
        <span className="inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground">
          Open the website <ArrowUpRight aria-hidden className="size-4" />
        </span>
      </a>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {rings.map((ring) => (
          <div key={ring.category}>
            <p className="mono-label flex items-center gap-2">
              <span
                aria-hidden
                className="size-2 rounded-full"
                style={{ background: tones[ring.category] }}
              />
              {ring.category}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {ring.items.map((item) => {
                const index = planets.findIndex((planet) => planet.item === item);
                return (
                  <button
                    key={item.slug}
                    type="button"
                    aria-pressed={selected === index}
                    onClick={() => {
                      setSelected(index);
                      playCue("pop");
                    }}
                    className={cn(
                      "min-h-9 rounded-full border px-3 text-xs font-medium transition-colors",
                      selected === index
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-card text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
