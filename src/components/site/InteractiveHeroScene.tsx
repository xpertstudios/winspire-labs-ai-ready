import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group, Mesh } from "three";

const nodes = [
  [-1.55, 0.85, -0.2],
  [1.35, 1.15, -0.5],
  [1.6, -0.75, 0.1],
  [-1.25, -1.15, -0.35],
  [0.15, 1.65, -0.8],
] as const;

function ChromeSystem({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<Group>(null);
  const coreRef = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const group = groupRef.current;
    const core = coreRef.current;
    if (!group || !core) return;

    group.rotation.y += delta * 0.12;
    group.rotation.x += (state.pointer.y * 0.14 - group.rotation.x) * 0.035;
    group.rotation.z += (-state.pointer.x * 0.08 - group.rotation.z) * 0.035;
    core.rotation.x -= delta * 0.18;
    core.rotation.z += delta * 0.12;
  });

  return (
    <group ref={groupRef} rotation={[0.22, -0.4, -0.08]}>
      <mesh ref={coreRef} scale={0.72}>
        <torusKnotGeometry args={[1, 0.22, 150, 20, 2, 3]} />
        <meshPhysicalMaterial
          color="#d8c7ff"
          metalness={1}
          roughness={0.16}
          clearcoat={1}
          clearcoatRoughness={0.12}
          iridescence={0.7}
          iridescenceIOR={1.5}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2.7, 0.2, 0]}>
        <torusGeometry args={[1.72, 0.012, 8, 128]} />
        <meshBasicMaterial color="#e6a6df" transparent opacity={0.58} />
      </mesh>
      <mesh rotation={[0.4, Math.PI / 2.4, 0.5]}>
        <torusGeometry args={[1.35, 0.008, 8, 128]} />
        <meshBasicMaterial color="#87a7ff" transparent opacity={0.42} />
      </mesh>

      {nodes.map((position, index) => (
        <mesh key={position.join("-")} position={position} scale={index === 0 ? 0.1 : 0.065}>
          <sphereGeometry args={[1, 20, 20]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? "#f2a5db" : "#91abff"}
            emissive={index % 2 === 0 ? "#f2a5db" : "#91abff"}
            emissiveIntensity={1.4}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function InteractiveHeroScene({
  active,
  reducedMotion,
}: {
  active: boolean;
  reducedMotion: boolean;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.4], fov: 42 }}
      dpr={[1, 1.5]}
      frameloop={active && !reducedMotion ? "always" : "demand"}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.48} />
      <directionalLight position={[3, 4, 5]} intensity={3.2} color="#ffffff" />
      <pointLight position={[-3, -1, 3]} intensity={18} distance={8} color="#9aaeff" />
      <pointLight position={[3, 1, 2]} intensity={15} distance={7} color="#f1a6da" />
      <ChromeSystem reducedMotion={reducedMotion} />
    </Canvas>
  );
}
