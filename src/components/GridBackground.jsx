import React, { useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  ContactShadows,
  PerspectiveCamera,
} from "@react-three/drei";
import * as THREE from "three";

const Grid = ({ size, divisions }) => {
  const points = useMemo(() => {
    const coords = [];
    const step = size / divisions;
    for (let x = -size / 2; x <= size / 2; x += step) {
      for (let z = -size / 2; z <= size / 2; z += step) {
        coords.push(x, 0, z);
      }
    }
    return new THREE.Float32BufferAttribute(coords, 3);
  }, [size, divisions]);

  return (
    <>
      <gridHelper args={[size, divisions, "#0444444", "#e5e5e5"]} />
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" {...points} />
        </bufferGeometry>
        <pointsMaterial color="#000000" size={0.05} sizeAttenuation />
      </points>
      <axesHelper args={[-size/2]} />
      <axesHelper args={[size/2]} />
    </>
  );
};

const GridBackground = () => {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -1,
        backgroundColor: "#f0f0f0",
      }}
    >
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[12, 12, 12]} fov={45} />

        <ambientLight intensity={0.7} />
        <pointLight position={[10, 10, 10]} />

        <Grid size={25} divisions={25} />

        <OrbitControls
          enableZoom={true} 
        />

        <ContactShadows opacity={0.3} scale={30} blur={2.5} far={5} />
      </Canvas>
    </div>
  );
};

export default GridBackground;
