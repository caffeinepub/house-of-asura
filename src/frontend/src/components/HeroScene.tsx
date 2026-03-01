import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

// ─── Floating Geometric Fragment ──────────────────────────────────────────────
interface FragmentProps {
  position: [number, number, number];
  geometry: "icosahedron" | "octahedron" | "tetrahedron";
  color: string;
  scale: number;
  rotationSpeed: [number, number, number];
  floatOffset: number;
  wireframe?: boolean;
}

function Fragment({
  position,
  geometry,
  color,
  scale,
  rotationSpeed,
  floatOffset,
  wireframe = false,
}: FragmentProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    meshRef.current.rotation.x += rotationSpeed[0] * 0.01;
    meshRef.current.rotation.y += rotationSpeed[1] * 0.01;
    meshRef.current.rotation.z += rotationSpeed[2] * 0.01;
    meshRef.current.position.y =
      position[1] + Math.sin(t * 0.6 + floatOffset) * 0.3;
  });

  const geo = useMemo(() => {
    if (geometry === "icosahedron") return new THREE.IcosahedronGeometry(1, 0);
    if (geometry === "octahedron") return new THREE.OctahedronGeometry(1, 0);
    return new THREE.TetrahedronGeometry(1, 0);
  }, [geometry]);

  return (
    <mesh ref={meshRef} position={position} scale={scale} geometry={geo}>
      <meshStandardMaterial
        color={color}
        metalness={0.6}
        roughness={0.3}
        wireframe={wireframe}
      />
    </mesh>
  );
}

// ─── T-Shirt Silhouette ───────────────────────────────────────────────────────
function TShirtMesh() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    meshRef.current.rotation.y = Math.sin(t * 0.3) * 0.4;
    meshRef.current.position.y = Math.sin(t * 0.5) * 0.15;
  });

  // A stylized T-shirt shape using a BoxGeometry proxy
  return (
    <group ref={meshRef}>
      {/* Body */}
      <mesh position={[0, -0.3, 0]}>
        <boxGeometry args={[2.2, 2.4, 0.12]} />
        <meshStandardMaterial
          color="#1a1a1a"
          metalness={0.1}
          roughness={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Left sleeve */}
      <mesh position={[-1.6, 0.55, 0]} rotation={[0, 0, -0.5]}>
        <boxGeometry args={[1.1, 0.6, 0.1]} />
        <meshStandardMaterial
          color="#1a1a1a"
          metalness={0.1}
          roughness={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Right sleeve */}
      <mesh position={[1.6, 0.55, 0]} rotation={[0, 0, 0.5]}>
        <boxGeometry args={[1.1, 0.6, 0.1]} />
        <meshStandardMaterial
          color="#1a1a1a"
          metalness={0.1}
          roughness={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Collar */}
      <mesh position={[0, 0.9, 0]}>
        <torusGeometry args={[0.45, 0.12, 8, 24, Math.PI]} />
        <meshStandardMaterial
          color="#CC2200"
          metalness={0.3}
          roughness={0.6}
          emissive="#660000"
          emissiveIntensity={0.4}
        />
      </mesh>
      {/* Gold print accent */}
      <mesh position={[0, -0.2, 0.07]}>
        <planeGeometry args={[1.4, 1.4]} />
        <meshStandardMaterial
          color="#FFD700"
          metalness={0.8}
          roughness={0.2}
          emissive="#FF6600"
          emissiveIntensity={0.3}
          transparent
          opacity={0.7}
          wireframe
        />
      </mesh>
    </group>
  );
}

// ─── Particle Embers ──────────────────────────────────────────────────────────
function EmberParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 120;

  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8 - 2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
      vel[i * 3] = (Math.random() - 0.5) * 0.005;
      vel[i * 3 + 1] = Math.random() * 0.015 + 0.005;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.005;
    }
    return [pos, vel];
  }, []);

  useFrame(() => {
    if (!pointsRef.current) return;
    const posAttr = pointsRef.current.geometry.attributes.position;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      arr[i * 3] += velocities[i * 3];
      arr[i * 3 + 1] += velocities[i * 3 + 1];
      arr[i * 3 + 2] += velocities[i * 3 + 2];

      // Reset when particle rises too high
      if (arr[i * 3 + 1] > 5) {
        arr[i * 3] = (Math.random() - 0.5) * 10;
        arr[i * 3 + 1] = -4;
        arr[i * 3 + 2] = (Math.random() - 0.5) * 6;
      }
    }
    posAttr.needsUpdate = true;
  });

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [positions]);

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.04}
        color="#FF6600"
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}

// ─── Scene Camera with Mouse Parallax ────────────────────────────────────────
function SceneCamera({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  const { camera } = useThree();

  useFrame(() => {
    camera.position.x += (mouseX * 1.5 - camera.position.x) * 0.04;
    camera.position.y += (-mouseY * 1.0 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

// ─── Fragment positions (memoized outside component) ─────────────────────────
const FRAGMENTS: (FragmentProps & { id: string })[] = [
  {
    id: "f1",
    position: [-3.5, 1.5, -2],
    geometry: "icosahedron",
    color: "#8B0000",
    scale: 0.35,
    rotationSpeed: [1, 0.8, 0.5],
    floatOffset: 0,
    wireframe: true,
  },
  {
    id: "f2",
    position: [3.8, 0.5, -1.5],
    geometry: "octahedron",
    color: "#FFD700",
    scale: 0.25,
    rotationSpeed: [0.5, 1.2, 0.3],
    floatOffset: 1.2,
    wireframe: false,
  },
  {
    id: "f3",
    position: [-3.2, -1.8, -1],
    geometry: "tetrahedron",
    color: "#CC2200",
    scale: 0.3,
    rotationSpeed: [0.8, 0.4, 1.1],
    floatOffset: 2.4,
    wireframe: true,
  },
  {
    id: "f4",
    position: [4.0, -1.2, -2],
    geometry: "icosahedron",
    color: "#8B0000",
    scale: 0.2,
    rotationSpeed: [1.5, 0.6, 0.9],
    floatOffset: 0.8,
    wireframe: false,
  },
  {
    id: "f5",
    position: [-1.5, 2.8, -3],
    geometry: "octahedron",
    color: "#FF6600",
    scale: 0.28,
    rotationSpeed: [0.3, 1.0, 0.7],
    floatOffset: 1.6,
    wireframe: true,
  },
  {
    id: "f6",
    position: [2.0, 2.5, -2.5],
    geometry: "tetrahedron",
    color: "#FFD700",
    scale: 0.22,
    rotationSpeed: [1.1, 0.7, 1.3],
    floatOffset: 3.0,
    wireframe: false,
  },
  {
    id: "f7",
    position: [-4.5, -0.5, -2],
    geometry: "icosahedron",
    color: "#CC2200",
    scale: 0.18,
    rotationSpeed: [0.6, 1.4, 0.5],
    floatOffset: 2.0,
    wireframe: true,
  },
];

// ─── Main Scene Content ───────────────────────────────────────────────────────
function SceneContent({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  return (
    <>
      <SceneCamera mouseX={mouseX} mouseY={mouseY} />

      {/* Lighting */}
      <ambientLight intensity={0.15} color="#1a0a00" />
      <pointLight
        position={[0, 3, 3]}
        intensity={2}
        color="#FFD700"
        distance={10}
      />
      <pointLight
        position={[-3, -1, 2]}
        intensity={1.5}
        color="#CC2200"
        distance={8}
      />
      <pointLight
        position={[3, 1, 2]}
        intensity={1}
        color="#FF6600"
        distance={8}
      />
      <spotLight
        position={[0, 6, 4]}
        intensity={3}
        color="#FFD700"
        angle={0.4}
        penumbra={0.8}
      />

      {/* T-Shirt */}
      <TShirtMesh />

      {/* Geometric Fragments */}
      {FRAGMENTS.map((fragment) => (
        <Fragment key={fragment.id} {...fragment} />
      ))}

      {/* Ember Particles */}
      <EmberParticles />
    </>
  );
}

// ─── Exported Canvas Component ────────────────────────────────────────────────
interface HeroSceneProps {
  mouseX: number;
  mouseY: number;
}

export default function HeroScene({ mouseX, mouseY }: HeroSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 50 }}
      gl={{ alpha: true, antialias: true }}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 5,
      }}
    >
      <SceneContent mouseX={mouseX} mouseY={mouseY} />
    </Canvas>
  );
}
