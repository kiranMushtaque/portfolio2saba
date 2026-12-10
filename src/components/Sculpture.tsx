import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";

function ChromeForm() {
  const group = useRef<THREE.Group>(null);
  const reduceMotion = useReducedMotion();

  const geometry = useMemo(
    () => new THREE.TorusKnotGeometry(1.3, 0.37, 220, 36, 2, 3),
    [],
  );

  useFrame((state, delta) => {
    if (!group.current || reduceMotion) return;
    group.current.rotation.y += delta * 0.13;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      state.pointer.y * 0.22,
      0.035,
    );
    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      state.pointer.x * 0.14,
      0.035,
    );
  });

  return (
    <group ref={group} rotation={[0.15, -0.45, -0.18]}>
      <Float speed={reduceMotion ? 0 : 1.3} rotationIntensity={0.12} floatIntensity={0.32}>
        <mesh geometry={geometry} castShadow>
          <meshPhysicalMaterial
            color="#d8f28b"
            metalness={0.82}
            roughness={0.13}
            clearcoat={1}
            clearcoatRoughness={0.08}
            iridescence={0.34}
            iridescenceIOR={1.3}
            envMapIntensity={1.55}
          />
        </mesh>
      </Float>
      <mesh position={[1.8, -1.12, 0.4]}>
        <sphereGeometry args={[0.16, 32, 32]} />
        <meshPhysicalMaterial color="#f6f2e8" metalness={0.95} roughness={0.12} />
      </mesh>
      <mesh position={[-1.65, 1.25, -0.2]} rotation={[0.6, 0.4, 0.2]}>
        <sphereGeometry args={[0.09, 24, 24]} />
        <meshStandardMaterial color="#252b1d" metalness={0.6} roughness={0.2} />
      </mesh>
    </group>
  );
}

export default function Sculpture() {
  const reduceMotion = useReducedMotion();
  const [supported] = useState(() => {
    try {
      const canvas = document.createElement("canvas");
      return Boolean(
        window.WebGLRenderingContext &&
          (canvas.getContext("webgl2") || canvas.getContext("webgl")),
      );
    } catch {
      return false;
    }
  });

  if (!supported) {
    return (
      <div className="sculpture-fallback" aria-hidden="true">
        <div />
      </div>
    );
  }

  return (
    <div className="sculpture-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6.3], fov: 38 }}
        dpr={[1, 1.75]}
        frameloop={reduceMotion ? "demand" : "always"}
        performance={{ min: 0.5 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 5, 4]} intensity={2.4} color="#fff8e9" />
        <directionalLight position={[-4, -2, 2]} intensity={1.1} color="#c8ef83" />
        <ChromeForm />
        <Environment resolution={256}>
          <Lightformer intensity={3} position={[0, 4, -4]} scale={[8, 3, 1]} />
          <Lightformer intensity={2} position={[-4, 0, 2]} rotation={[0, Math.PI / 2, 0]} scale={[5, 5, 1]} />
          <Lightformer intensity={2.5} position={[4, 1, 2]} rotation={[0, -Math.PI / 2, 0]} scale={[4, 6, 1]} />
          <Lightformer intensity={1.5} position={[0, -4, 1]} rotation={[Math.PI / 2, 0, 0]} scale={[6, 3, 1]} />
        </Environment>
      </Canvas>
    </div>
  );
}
