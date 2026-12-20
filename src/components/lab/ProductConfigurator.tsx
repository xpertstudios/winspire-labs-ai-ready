import { useEffect, useRef, useState } from "react";
import { ShoppingBag, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMotionAllowed } from "@/components/home/motion";

const colors = [
  { name: "Midnight", hex: "#14203f" },
  { name: "Signal Blue", hex: "#2563ff" },
  { name: "Lagoon", hex: "#0ea5b7" },
  { name: "Sunrise", hex: "#f59e0b" },
  { name: "Chalk", hex: "#eef1f6" },
];
const finishes = [
  { name: "Matte", extra: 0 },
  { name: "Gloss", extra: 4 },
  { name: "Brushed metal", extra: 9 },
];
const sizes = [
  { name: "500 ml", scale: 0.86, price: 29 },
  { name: "750 ml", scale: 1, price: 34 },
  { name: "1 L", scale: 1.14, price: 39 },
];

type Config = { color: number; finish: number; size: number; engraving: string };
type Scene = { update: (config: Config) => void };

/** "Halo Flask" — a sample Three.js product configurator with live pricing and a cart. */
export function ProductConfigurator() {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<Scene | null>(null);
  const motion = useMotionAllowed();
  const motionRef = useRef(motion);
  motionRef.current = motion;
  const [config, setConfig] = useState<Config>({
    color: 1,
    finish: 1,
    size: 1,
    engraving: "WINSPIRE",
  });
  const [cart, setCart] = useState<{ label: string; price: number }[]>([]);
  const [ready, setReady] = useState(false);
  const price =
    sizes[config.size]!.price + finishes[config.finish]!.extra + (config.engraving.trim() ? 5 : 0);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let disposed = false;
    let cleanup = () => undefined as void;

    void (async () => {
      const THREE = await import("three");
      const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");
      const { RoomEnvironment } =
        await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (disposed) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      mount.appendChild(renderer.domElement);
      renderer.domElement.setAttribute("aria-hidden", "true");

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      camera.position.set(0, 2.2, 9.5);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enablePan = false;
      controls.enableZoom = false;
      controls.minPolarAngle = Math.PI * 0.32;
      controls.maxPolarAngle = Math.PI * 0.58;
      controls.target.set(0, 1.7, 0);
      controls.update();

      const key = new THREE.DirectionalLight("#ffffff", 1.6);
      key.position.set(4, 6, 5);
      scene.add(key);

      const profile = [
        [0, 0],
        [0.94, 0],
        [1, 0.1],
        [1, 2.55],
        [0.94, 2.85],
        [0.74, 3.02],
        [0.72, 3.15],
        [0, 3.15],
      ].map(([x, y]) => new THREE.Vector2(x, y));
      const bodyMaterial = new THREE.MeshPhysicalMaterial({ color: colors[1]!.hex });
      const body = new THREE.Mesh(new THREE.LatheGeometry(profile, 96), bodyMaterial);
      const lid = new THREE.Mesh(
        new THREE.CylinderGeometry(0.74, 0.74, 0.62, 64),
        new THREE.MeshPhysicalMaterial({ color: "#0b1020", roughness: 0.35, clearcoat: 1 }),
      );
      lid.position.y = 3.44;
      const loop = new THREE.Mesh(
        new THREE.TorusGeometry(0.32, 0.07, 16, 48),
        new THREE.MeshStandardMaterial({ color: "#0b1020", roughness: 0.4 }),
      );
      loop.position.set(0, 3.84, 0);

      const labelCanvas = document.createElement("canvas");
      labelCanvas.width = 2048;
      labelCanvas.height = 160;
      const labelTexture = new THREE.CanvasTexture(labelCanvas);
      labelTexture.colorSpace = THREE.SRGBColorSpace;
      labelTexture.anisotropy = 8;
      const band = new THREE.Mesh(
        new THREE.CylinderGeometry(1.006, 1.006, 0.62, 96, 1, true),
        new THREE.MeshStandardMaterial({ map: labelTexture, transparent: true, roughness: 0.6 }),
      );
      band.position.y = 1.4;
      band.rotation.y = -Math.PI / 2;

      const product = new THREE.Group();
      product.add(body, lid, loop, band);
      scene.add(product);

      const shadowCanvas = document.createElement("canvas");
      shadowCanvas.width = shadowCanvas.height = 128;
      const shadowContext = shadowCanvas.getContext("2d")!;
      const gradient = shadowContext.createRadialGradient(64, 64, 0, 64, 64, 64);
      gradient.addColorStop(0, "rgba(11,16,32,0.45)");
      gradient.addColorStop(1, "rgba(11,16,32,0)");
      shadowContext.fillStyle = gradient;
      shadowContext.fillRect(0, 0, 128, 128);
      const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(4.4, 4.4),
        new THREE.MeshBasicMaterial({
          map: new THREE.CanvasTexture(shadowCanvas),
          transparent: true,
          depthWrite: false,
        }),
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = 0.01;
      scene.add(shadow);

      const update = (next: Config) => {
        const color = colors[next.color]!;
        bodyMaterial.color.set(color.hex);
        bodyMaterial.metalness = next.finish === 2 ? 1 : 0;
        bodyMaterial.roughness = next.finish === 0 ? 0.85 : next.finish === 1 ? 0.22 : 0.32;
        bodyMaterial.clearcoat = next.finish === 1 ? 1 : 0;
        bodyMaterial.needsUpdate = true;
        const scale = sizes[next.size]!.scale;
        product.scale.set(1, scale, 1);
        shadow.scale.setScalar(0.9 + scale * 0.1);

        const context = labelCanvas.getContext("2d")!;
        context.clearRect(0, 0, labelCanvas.width, labelCanvas.height);
        const text = next.engraving.trim().toUpperCase().slice(0, 14);
        if (text) {
          context.fillStyle =
            next.color === 4 || next.color === 3 ? "rgba(11,16,32,0.85)" : "rgba(248,250,255,0.92)";
          context.font = "700 84px Inter, sans-serif";
          context.textAlign = "center";
          context.textBaseline = "middle";
          if ("letterSpacing" in context)
            (context as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
              "12px";
          context.fillText(text, labelCanvas.width / 4, labelCanvas.height / 2);
        }
        labelTexture.needsUpdate = true;
      };

      let frame = 0;
      let visible = true;
      const tick = () => {
        frame = 0;
        if (!visible) return;
        if (motionRef.current) product.rotation.y += 0.004;
        renderer.render(scene, camera);
        frame = window.requestAnimationFrame(tick);
      };
      const start = () => {
        if (!frame) frame = window.requestAnimationFrame(tick);
      };
      const io = new IntersectionObserver(([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        if (visible) start();
      });
      io.observe(mount);
      const resize = () => {
        renderer.setSize(mount.clientWidth, mount.clientHeight, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        camera.aspect = mount.clientWidth / Math.max(1, mount.clientHeight);
        camera.updateProjectionMatrix();
      };
      const observer = new ResizeObserver(resize);
      observer.observe(mount);
      resize();
      sceneRef.current = { update };
      setReady(true);
      start();

      cleanup = () => {
        window.cancelAnimationFrame(frame);
        io.disconnect();
        observer.disconnect();
        controls.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  useEffect(() => sceneRef.current?.update(config), [config, ready]);

  const option = "min-h-10 rounded-full border px-4 text-sm font-medium transition-colors";

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
      <div
        ref={mountRef}
        role="img"
        aria-label={`3D preview of the Halo Flask in ${colors[config.color]!.name}, ${finishes[config.finish]!.name.toLowerCase()}, ${sizes[config.size]!.name}. Drag to rotate.`}
        data-cursor-label="Rotate"
        className="relative aspect-square w-full touch-pan-y overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_50%_35%,#ffffff,#e7edf7_70%)] sm:aspect-[5/4]"
      >
        {!ready ? (
          <span className="mono-label absolute inset-0 grid place-items-center">Loading 3D…</span>
        ) : null}
        <span className="mono-label pointer-events-none absolute top-5 left-5 rounded-full bg-white/80 px-3 py-1.5 backdrop-blur">
          Drag to rotate
        </span>
      </div>

      <div className="grid content-start gap-6">
        <div>
          <p className="mono-label">Sample store · Halo Flask</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight">${price}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Insulated steel bottle · keeps drinks cold for 24 hours
          </p>
        </div>
        <fieldset>
          <legend className="text-sm font-semibold">Colour · {colors[config.color]!.name}</legend>
          <div className="mt-3 flex gap-2">
            {colors.map((color, index) => (
              <button
                key={color.name}
                type="button"
                aria-label={color.name}
                aria-pressed={config.color === index}
                onClick={() => setConfig((value) => ({ ...value, color: index }))}
                className={cn(
                  "size-10 rounded-full border-2 ring-offset-2 transition-shadow",
                  config.color === index ? "ring-2 ring-primary" : "border-border",
                )}
                style={{ background: color.hex }}
              />
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-semibold">Finish</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {finishes.map((finish, index) => (
              <button
                key={finish.name}
                type="button"
                aria-pressed={config.finish === index}
                onClick={() => setConfig((value) => ({ ...value, finish: index }))}
                className={cn(
                  option,
                  config.finish === index
                    ? "border-ink bg-ink text-ink-foreground"
                    : "border-border bg-card",
                )}
              >
                {finish.name}
                {finish.extra ? ` +$${finish.extra}` : ""}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-semibold">Size</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {sizes.map((size, index) => (
              <button
                key={size.name}
                type="button"
                aria-pressed={config.size === index}
                onClick={() => setConfig((value) => ({ ...value, size: index }))}
                className={cn(
                  option,
                  config.size === index
                    ? "border-ink bg-ink text-ink-foreground"
                    : "border-border bg-card",
                )}
              >
                {size.name}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="grid gap-2">
          <span className="text-sm font-semibold">Engraving (+$5)</span>
          <input
            value={config.engraving}
            maxLength={14}
            onChange={(event) =>
              setConfig((value) => ({ ...value, engraving: event.target.value }))
            }
            className="min-h-11 rounded-xl border border-input bg-card px-3.5 text-sm outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/30"
            placeholder="Your name"
          />
        </label>
        <button
          type="button"
          onClick={() =>
            setCart((items) => [
              ...items,
              {
                label: `${colors[config.color]!.name} · ${finishes[config.finish]!.name} · ${sizes[config.size]!.name}`,
                price,
              },
            ])
          }
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
        >
          <ShoppingBag aria-hidden className="size-4" /> Add to cart
        </button>
        <div className="rounded-2xl border border-border bg-card p-4" aria-live="polite">
          <p className="flex items-center justify-between text-sm font-semibold">
            Cart{" "}
            <span className="tabular-nums">
              {cart.length} item{cart.length === 1 ? "" : "s"} · $
              {cart.reduce((sum, item) => sum + item.price, 0)}
            </span>
          </p>
          <ul className="mt-2 grid gap-1 text-xs text-muted-foreground">
            {cart.slice(-3).map((item, index) => (
              <li key={index} className="home-log-line flex justify-between gap-3">
                <span className="truncate">{item.label}</span> <span>${item.price}</span>
              </li>
            ))}
            {cart.length === 0 ? (
              <li className="flex items-center gap-1.5">
                <Sparkles aria-hidden className="size-3" /> Configure it, then add to cart
              </li>
            ) : null}
          </ul>
        </div>
        <p className="text-xs text-muted-foreground">
          Fictional product and store. Real builds run on Shopify, WooCommerce or Stripe checkout.
        </p>
      </div>
    </div>
  );
}
