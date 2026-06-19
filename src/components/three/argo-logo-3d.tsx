"use client";

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  MeshTransmissionMaterial,
  Environment,
  Lightformer,
  Float,
} from "@react-three/drei";
import * as THREE from "three";

/**
 * Builds the Argo peak/"A" mark as an extruded 3D geometry, traced from the
 * same path used by the flat <ArgoMark/> (public/icon.svg).
 * SVG space is 0..100 with y pointing down; we recentre and flip y for 3D.
 */
function useArgoGeometry() {
  return React.useMemo(() => {
    const pts: [number, number][] = [
      [50, 13],
      [12, 88],
      [27, 88],
      [50, 40],
      [73, 88],
      [88, 88],
    ];
    const s = 0.026;
    const shape = new THREE.Shape();
    pts.forEach(([x, y], i) => {
      const X = (x - 50) * s;
      const Y = -(y - 50) * s;
      if (i === 0) shape.moveTo(X, Y);
      else shape.lineTo(X, Y);
    });
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.36,
      bevelEnabled: true,
      bevelThickness: 0.07,
      bevelSize: 0.05,
      bevelSegments: 6,
      curveSegments: 24,
    });
    geo.center();
    return geo;
  }, []);
}

function Mark({ spinSpeed = 0.5 }: { spinSpeed?: number }) {
  const ref = React.useRef<THREE.Group>(null);
  const geo = useArgoGeometry();

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * spinSpeed;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.3}>
      <group ref={ref}>
        {/* frosted-glass body — single-pass, frosty enough to stay visible
            at every spin angle (no backside / distortion to flicker) */}
        <mesh geometry={geo}>
          <MeshTransmissionMaterial
            samples={6}
            resolution={256}
            transmission={0.9}
            thickness={1.3}
            roughness={0.42}
            ior={1.45}
            chromaticAberration={0.03}
            anisotropy={0.1}
            color="#e8f3ec"
            attenuationColor="#2fd072"
            attenuationDistance={0.9}
            clearcoat={1}
            clearcoatRoughness={0.35}
          />
        </mesh>
        {/* green inner glow — lit from inside, no geometry to z-fight */}
        <pointLight position={[0, 0, 0]} intensity={3} color="#2fd072" distance={2.6} />
        <pointLight position={[0, -0.2, 0.4]} intensity={1.4} color="#3ddc84" distance={2} />
      </group>
    </Float>
  );
}

export default function ArgoLogo3D({ spinSpeed }: { spinSpeed?: number }) {
  // R3F sizes its <canvas> from the container's getBoundingClientRect at mount.
  // This canvas mounts inside an opacity:0 / off-centre wrapper, so that first
  // measure can come back wrong and stick at the 300x150 default. Nudge a few
  // resize events after mount so R3F re-reads the real box size.
  React.useEffect(() => {
    const fire = () => window.dispatchEvent(new Event("resize"));
    const raf = requestAnimationFrame(fire);
    const t1 = setTimeout(fire, 120);
    const t2 = setTimeout(fire, 400);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <Canvas
      frameloop="always"
      camera={{ position: [0, 0, 4.2], fov: 38 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
      resize={{ scroll: false }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} />
      <directionalLight position={[-4, -2, 2]} intensity={0.5} color="#9bf0c0" />

      <Mark spinSpeed={spinSpeed} />

      <Environment resolution={128}>
        <Lightformer
          intensity={2.2}
          position={[0, 2, 4]}
          scale={[7, 7, 1]}
          color="#ffffff"
        />
        <Lightformer
          intensity={1.1}
          position={[-3, -1, 2]}
          scale={[4, 4, 1]}
          color="#2fd072"
        />
        <Lightformer
          intensity={0.8}
          position={[4, 1, -2]}
          scale={[4, 4, 1]}
          color="#cfe9da"
        />
      </Environment>
    </Canvas>
  );
}
