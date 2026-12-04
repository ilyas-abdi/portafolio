"use client";

import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import { CanvasTexture, SRGBColorSpace, TextureLoader } from "three";
import type { Group } from "three";

function PortraitPhoto() {
  const image = useLoader(TextureLoader, "/images/ilyas-profile.jpeg");
  const portrait = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Could not create circular portrait");

    ctx.fillStyle = "#17110D";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.beginPath();
    ctx.arc(512, 512, 500, 0, Math.PI * 2);
    ctx.clip();

    const img = image.image as HTMLImageElement;
    const scale = Math.max(1000 / img.naturalWidth, 1000 / img.naturalHeight);
    const width = img.naturalWidth * scale;
    const height = img.naturalHeight * scale;
    ctx.drawImage(img, (1024 - width) / 2, (1024 - height) / 2, width, height);
    ctx.restore();

    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.needsUpdate = true;
    return texture;
  }, [image]);

  return (
    <group>
      <mesh position={[0, 0, 0.08]}>
        <circleGeometry args={[1.45, 96]} />
        <meshBasicMaterial map={portrait} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, -0.08]} rotation={[0, Math.PI, 0]}>
        <circleGeometry args={[1.45, 96]} />
        <meshBasicMaterial map={portrait} toneMapped={false} />
      </mesh>
    </group>
  );
}

function GlobeRings() {
  const frame = useRef<Group>(null);

  useFrame((_, delta) => {
    if (frame.current) {
      frame.current.rotation.z += delta * 0.28;
    }
  });

  return (
    <group ref={frame}>
      <mesh>
        <torusGeometry args={[1.48, 0.035, 16, 180]} />
        <meshStandardMaterial color="#C77B35" emissive="#C77B35" emissiveIntensity={0.8} metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh>
        <torusGeometry args={[1.54, 0.012, 12, 180]} />
        <meshStandardMaterial color="#E6A15C" emissive="#8C451B" emissiveIntensity={0.7} metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[1.48, 0, 0.035]}>
        <sphereGeometry args={[0.075, 24, 24]} />
        <meshStandardMaterial color="#FFD39C" emissive="#C77B35" emissiveIntensity={1.3} />
      </mesh>
    </group>
  );
}

export default function ThreeScene() {
  return (
    <div className="h-full w-full touch-none">
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={1.2} />
          <directionalLight position={[4, 5, 5]} intensity={2.5} color="#F1E9DF" />
          <pointLight position={[-3, 2, 3]} intensity={18} color="#E6A15C" />
          <pointLight position={[3, -2, -3]} intensity={10} color="#C77B35" />
          <PortraitPhoto />
          <GlobeRings />
          <OrbitControls
            enableRotate
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.06}
            rotateSpeed={0.7}
            minPolarAngle={0}
            maxPolarAngle={Math.PI}
            autoRotate={false}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
