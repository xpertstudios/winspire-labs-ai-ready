import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useMotionAllowed } from "@/components/home/motion";
import { KindBadge } from "@/components/portfolio-sections/shared";
import { PreviewVideo } from "@/components/portfolio-sections/VideoWork";
import { cn } from "@/lib/utils";
import { galaxyPlanets, galaxyRings, galaxyTones, planetAngle, ringRadius } from "./data";

/** The projects the camera visits, in order: one stop per section. */
const stops = [
  "summit-solar-commons",
  "kiss-agency",
  "ai-quote-builder",
  "ai-receptionist",
  "fixora",
  "medieval-3d-chess",
  "glitchbreak-arena",
  "rockys-hot-honey",
].flatMap((slug) => {
  const planetIndex = galaxyPlanets.findIndex((planet) => planet.item.slug === slug);
  return planetIndex >= 0 ? [{ planetIndex, item: galaxyPlanets[planetIndex]!.item }] : [];
});

/** Every section the camera knows: the opening, each stop, all orbits, then contact. */
const views = [
  { id: "top", label: "Start" },
  ...stops.map((stop) => ({ id: `stop-${stop.item.slug}`, label: stop.item.name })),
  { id: "orbits", label: "All orbits" },
  { id: "contact", label: "Contact" },
];

const totalProjects = galaxyPlanets.length;

/**
 * Project Galaxy, the website. A fixed three.js galaxy fills the screen: every planet is a real
 * project, one orbit per line of work. Scrolling flies the camera from planet to planet, and each
 * stop is a section with the project's clip, details and link. It closes on every orbit at once
 * and a contact section at the core.
 */
export function GalaxySite() {
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const motion = useMotionAllowed();
  const motionRef = useRef(motion);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState(0);
  motionRef.current = motion;

  // Scroll position as a float: 2.5 means halfway between the third and fourth section.
  useEffect(() => {
    let current = -1;
    const measure = () => {
      const sections = views
        .map((view) => document.getElementById(view.id))
        .filter((node): node is HTMLElement => Boolean(node));
      const middle = window.scrollY + window.innerHeight / 2;
      const centres = sections.map((node) => node.offsetTop + node.offsetHeight / 2);
      let value = 0;
      if (middle <= centres[0]!) value = 0;
      else if (middle >= centres[centres.length - 1]!) value = centres.length - 1;
      else {
        const i = centres.findIndex(
          (centre, index) => middle >= centre && middle < centres[index + 1]!,
        );
        value = i + (middle - centres[i]!) / (centres[i + 1]! - centres[i]!);
      }
      progressRef.current = value;
      const rounded = Math.round(value);
      if (rounded !== current) {
        current = rounded;
        setActive(rounded);
      }
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};

    void (async () => {
      const THREE = await import("three");
      const { EffectComposer } =
        await import("three/examples/jsm/postprocessing/EffectComposer.js");
      const { RenderPass } = await import("three/examples/jsm/postprocessing/RenderPass.js");
      const { UnrealBloomPass } =
        await import("three/examples/jsm/postprocessing/UnrealBloomPass.js");
      const { OutputPass } = await import("three/examples/jsm/postprocessing/OutputPass.js");
      if (disposed) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          powerPreference: "high-performance",
        });
      } catch {
        setFailed(true);
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.domElement.style.display = "block";
      host.append(renderer.domElement);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color("#05070f");
      scene.fog = new THREE.Fog("#05070f", 26, 70);
      const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 220);

      scene.add(new THREE.AmbientLight("#8ea6ff", 0.55));
      scene.add(new THREE.PointLight("#6aa8ff", 45, 45, 1.6));

      const disposables: Array<{ dispose: () => void }> = [];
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
      disposables.push(coreGeometry, coreMaterial, shellGeometry, shellMaterial);

      const starCount = 2200;
      const starPositions = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount; i++) {
        const radius = 30 + Math.random() * 40;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        starPositions[i * 3 + 1] = radius * Math.cos(phi);
        starPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
      }
      const starGeometry = new THREE.BufferGeometry();
      starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
      const starMaterial = new THREE.PointsMaterial({ color: "#9db8ff", size: 0.1 });
      const stars = new THREE.Points(starGeometry, starMaterial);
      scene.add(stars);
      disposables.push(starGeometry, starMaterial);

      galaxyRings.forEach((ring, ringIndex) => {
        const radius = ringRadius(ringIndex);
        const points = Array.from({ length: 180 }, (_, step) => {
          const angle = (step / 180) * Math.PI * 2;
          return new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
        });
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const material = new THREE.LineBasicMaterial({
          color: galaxyTones[ring.category] ?? "#ffffff",
          transparent: true,
          opacity: 0.22,
        });
        scene.add(new THREE.LineLoop(geometry, material));
        disposables.push(geometry, material);
      });

      // The planets stay put on their orbits here, so every camera stop has a fixed target.
      const planetGeometry = new THREE.SphereGeometry(1, 28, 18);
      disposables.push(planetGeometry);
      const meshes = galaxyPlanets.map((planet) => {
        const tone = galaxyTones[planet.item.category] ?? "#ffffff";
        const material = new THREE.MeshStandardMaterial({
          color: tone,
          emissive: tone,
          emissiveIntensity: 0.8,
          roughness: 0.45,
        });
        disposables.push(material);
        const mesh = new THREE.Mesh(planetGeometry, material);
        const radius = ringRadius(planet.ringIndex);
        const angle = planetAngle(planet);
        mesh.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
        const size = planet.item.kind === "Case study" ? 0.3 : 0.22;
        mesh.scale.setScalar(size);
        mesh.userData = { size };
        scene.add(mesh);
        return mesh;
      });

      const markerGeometry = new THREE.RingGeometry(1.45, 1.6, 64);
      const markerMaterial = new THREE.MeshBasicMaterial({
        color: "#ffffff",
        transparent: true,
        opacity: 0.8,
        side: THREE.DoubleSide,
      });
      const marker = new THREE.Mesh(markerGeometry, markerMaterial);
      marker.visible = false;
      scene.add(marker);
      disposables.push(markerGeometry, markerMaterial);

      const composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.7, 0.5, 0.18);
      composer.addPass(bloom);
      composer.addPass(new OutputPass());

      // A camera position and a point to look at, for every section.
      const narrow = () => window.innerWidth < 768;
      const viewFor = (index: number) => {
        const view = views[index]!;
        if (view.id === "top") {
          return { position: new THREE.Vector3(0, 8.5, 19), look: new THREE.Vector3(0, -0.6, 0) };
        }
        if (view.id === "orbits") {
          return { position: new THREE.Vector3(0, 23, 7), look: new THREE.Vector3(0, -1, 0) };
        }
        if (view.id === "contact") {
          return { position: new THREE.Vector3(0, 3.4, 8.5), look: new THREE.Vector3(0, 2.6, 0) };
        }
        const stopIndex = index - 1;
        const planet = meshes[stops[stopIndex]!.planetIndex]!.position;
        const out = new THREE.Vector3(planet.x, 0, planet.z).normalize();
        const right = new THREE.Vector3(out.z, 0, -out.x); // screen-right while looking inward
        const position = planet
          .clone()
          .addScaledVector(out, 5.6)
          .add(new THREE.Vector3(0, 2, 0));
        const look = planet.clone();
        if (narrow())
          look.y -= 1.5; // planet sits high on phones, above the card
        else look.addScaledVector(right, stopIndex % 2 === 0 ? -1.9 : 1.9); // away from the card
        return { position, look };
      };

      let viewList = views.map((_, index) => viewFor(index));
      const cameraPosition = viewList[0]!.position.clone();
      const cameraLook = viewList[0]!.look.clone();
      const desiredPosition = new THREE.Vector3();
      const desiredLook = new THREE.Vector3();

      const resize = () => {
        const width = host.clientWidth;
        const height = host.clientHeight;
        renderer.setSize(width, height, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        composer.setSize(width, height);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };
      resize();
      const onResize = () => {
        resize();
        viewList = views.map((_, index) => viewFor(index));
      };

      const clock = new THREE.Clock();
      const tick = () => {
        const dt = Math.min(clock.getDelta(), 0.05);
        const moving = motionRef.current;
        const progress = progressRef.current;
        const from = Math.floor(progress);
        const to = Math.min(from + 1, views.length - 1);
        const t = progress - from;
        const eased = t * t * (3 - 2 * t);
        const a = viewList[from]!;
        const b = viewList[to]!;
        desiredPosition.lerpVectors(a.position, b.position, eased);
        desiredLook.lerpVectors(a.look, b.look, eased);
        const follow = moving ? 1 - Math.pow(0.0025, dt) : 1;
        cameraPosition.lerp(desiredPosition, follow);
        cameraLook.lerp(desiredLook, follow);
        camera.position.copy(cameraPosition);
        camera.lookAt(cameraLook);

        if (moving) {
          shell.rotation.y += dt * 0.15;
          shell.rotation.x += dt * 0.05;
          stars.rotation.y += dt * 0.006;
          core.scale.setScalar(1 + Math.sin(clock.elapsedTime * 1.6) * 0.04);
        }

        const nearest = Math.round(progress);
        const focus =
          nearest >= 1 && nearest <= stops.length ? stops[nearest - 1]!.planetIndex : -1;
        meshes.forEach((mesh, index) => {
          const size = mesh.userData["size"] as number;
          const target = index === focus ? size * 1.4 : size;
          mesh.scale.setScalar(mesh.scale.x + (target - mesh.scale.x) * 0.15);
        });
        if (focus >= 0) {
          marker.visible = true;
          marker.position.copy(meshes[focus]!.position);
          marker.scale.setScalar((meshes[focus]!.userData["size"] as number) * 1.5);
          marker.lookAt(camera.position);
        } else {
          marker.visible = false;
        }
        composer.render();
      };

      const run = () => renderer.setAnimationLoop(document.hidden ? null : tick);
      document.addEventListener("visibilitychange", run);
      const observer = new ResizeObserver(onResize);
      observer.observe(host);
      run();
      setReady(true);

      cleanup = () => {
        renderer.setAnimationLoop(null);
        document.removeEventListener("visibilitychange", run);
        observer.disconnect();
        disposables.forEach((item) => item.dispose());
        bloom.dispose();
        composer.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  const jump = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: motion ? "smooth" : "auto" });

  return (
    <div className="relative bg-[#05070f] text-ink-foreground">
      <div
        ref={canvasHostRef}
        aria-hidden
        className={cn("galaxy-canvas fixed inset-0 z-0", failed && "galaxy-canvas-fallback")}
      />
      {!ready && !failed ? (
        <p className="mono-label fixed inset-x-0 top-1/2 z-10 text-center text-ink-muted">
          Loading the galaxy…
        </p>
      ) : null}

      <header className="fixed inset-x-0 top-0 z-30">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-10">
          <a
            href="#top"
            className="flex items-center gap-2.5"
            onClick={(event) => {
              event.preventDefault();
              jump("top");
            }}
          >
            <img src="/brand/logo-symbol.svg" alt="" className="size-7" />
            <span className="leading-tight">
              <span className="block text-sm font-semibold tracking-wide">Project Galaxy</span>
              <span className="block font-mono text-[0.56rem] tracking-[0.16em] text-ink-muted uppercase">
                by Winspire Labs
              </span>
            </span>
          </a>
          <nav
            aria-label="Project Galaxy"
            className="hidden items-center gap-6 text-sm text-ink-muted md:flex"
          >
            {[
              ["Work", `stop-${stops[0]?.item.slug}`],
              ["All orbits", "orbits"],
              ["Contact", "contact"],
            ].map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(event) => {
                  event.preventDefault();
                  jump(id!);
                }}
                className="transition-colors hover:text-ink-foreground"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="/"
              className="hidden text-sm text-ink-muted transition-colors hover:text-ink-foreground sm:inline"
            >
              winspirelabs.com
            </a>
            <a
              href="/#contact"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-cyan px-4 text-sm font-semibold text-ink"
            >
              Start a project
            </a>
          </div>
        </div>
      </header>

      <nav
        aria-label="Sections"
        className="fixed top-1/2 right-3 z-30 hidden -translate-y-1/2 flex-col gap-2 md:flex"
      >
        {views.map((view, index) => (
          <button
            key={view.id}
            type="button"
            onClick={() => jump(view.id)}
            aria-label={`Go to ${view.label}`}
            aria-current={index === active ? "step" : undefined}
            className="group grid size-6 place-items-center"
          >
            <span
              className={cn(
                "block rounded-full transition-all",
                index === active
                  ? "size-2.5 bg-cyan"
                  : "size-1.5 bg-white/35 group-hover:bg-white/70",
              )}
            />
          </button>
        ))}
      </nav>

      <main className="relative z-10">
        <section
          id="top"
          className="galaxy-scrim flex min-h-[100svh] flex-col items-center justify-center px-5 text-center"
        >
          <p className="mono-label text-cyan">A 3D portfolio · {totalProjects} projects</p>
          <h1 className="display-hero mt-6 max-w-4xl">
            A galaxy of <span className="text-cyan">shipped work.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
            Every planet is a real project by Winspire Labs, one orbit per line of work. Scroll to
            fly from one to the next.
          </p>
          <button
            type="button"
            onClick={() => jump(views[1]!.id)}
            className="mt-10 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-medium transition-colors hover:bg-white/10"
          >
            Start the tour <ArrowDown aria-hidden className="size-4" />
          </button>
        </section>

        {stops.map(({ item }, index) => (
          <section
            key={item.slug}
            id={`stop-${item.slug}`}
            aria-labelledby={`title-${item.slug}`}
            className="flex min-h-[100svh] items-end px-4 pb-6 md:items-center md:px-10 md:pb-0"
          >
            <article
              className={cn(
                "galaxy-card w-full max-w-md rounded-3xl border border-white/12 bg-[#05070f]/72 p-5 backdrop-blur-md md:p-6",
                index % 2 === 0 ? "md:mr-auto" : "md:ml-auto",
              )}
            >
              <p className="flex flex-wrap items-center gap-2.5">
                <span
                  aria-hidden
                  className="size-2 rounded-full"
                  style={{ background: galaxyTones[item.category] }}
                />
                <span className="font-mono text-[0.6rem] tracking-[0.16em] text-ink-muted uppercase">
                  Stop {String(index + 1).padStart(2, "0")} /{" "}
                  {String(stops.length).padStart(2, "0")}
                  {" · "}
                  {item.category}
                </span>
              </p>
              <h2 id={`title-${item.slug}`} className="display-md mt-3">
                {item.title}
              </h2>
              {item.preview ? (
                <div className="mt-4 aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-black">
                  <PreviewVideo src={item.preview.src} poster={item.preview.poster} />
                </div>
              ) : null}
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">{item.summary}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <KindBadge kind={item.kind} />
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/12 px-2.5 py-1 text-xs text-ink-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
                >
                  {item.action} <ArrowUpRight aria-hidden className="size-4" />
                </a>
              ) : null}
            </article>
          </section>
        ))}

        <section
          id="orbits"
          aria-labelledby="orbits-title"
          className="flex min-h-[100svh] items-center px-4 py-24 md:px-10"
        >
          <div className="galaxy-card mx-auto w-full max-w-5xl rounded-3xl border border-white/12 bg-[#05070f]/78 p-6 backdrop-blur-md md:p-10">
            <p className="mono-label text-cyan">All orbits</p>
            <h2 id="orbits-title" className="display-lg mt-3">
              {totalProjects} projects, <span className="text-cyan">five lines of work.</span>
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {galaxyRings.map((ring) => (
                <div key={ring.category}>
                  <p className="mono-label flex items-center gap-2 text-ink-muted">
                    <span
                      aria-hidden
                      className="size-2 rounded-full"
                      style={{ background: galaxyTones[ring.category] }}
                    />
                    {ring.category} · {ring.items.length}
                  </p>
                  <ul className="mt-2 space-y-1">
                    {ring.items.map((item) => (
                      <li key={item.slug}>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.external ? "_blank" : undefined}
                            rel={item.external ? "noreferrer" : undefined}
                            className="group flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-white/8"
                          >
                            <span className="truncate">{item.name}</span>
                            <ArrowUpRight
                              aria-hidden
                              className="size-3.5 shrink-0 text-ink-muted group-hover:text-cyan"
                            />
                          </a>
                        ) : (
                          <span className="block px-2 py-1.5 text-sm text-ink-muted">
                            {item.name}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-title"
          className="galaxy-scrim flex min-h-[100svh] flex-col items-center justify-center px-5 text-center"
        >
          <p className="mono-label text-cyan">The core</p>
          <h2 id="contact-title" className="display-hero mt-6 max-w-3xl">
            Have a project for <span className="text-cyan">the next orbit?</span>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-muted">
            Websites, apps, AI agents and games. Tell Winspire Labs what you are building.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a
              href="/#contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-cyan px-5 text-sm font-semibold text-ink"
            >
              Start a project <ArrowUpRight aria-hidden className="size-4" />
            </a>
            <a
              href="/portfolio"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-medium transition-colors hover:bg-white/10"
            >
              See the full portfolio
            </a>
          </div>
          <footer className="mt-24 flex flex-col items-center gap-2 text-xs text-ink-muted">
            <p>Project Galaxy is a studio sample by Winspire Labs, built with three.js.</p>
            <p>
              <a href="/lab/project-galaxy" className="underline-offset-4 hover:underline">
                The interactive version
              </a>
              {" · "}
              <a href="/" className="underline-offset-4 hover:underline">
                winspirelabs.com
              </a>
            </p>
          </footer>
        </section>
      </main>
    </div>
  );
}
