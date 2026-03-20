"use client";

import { useGLTF } from "@react-three/drei";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Showroom() {
  const { scene } = useGLTF("/showroom_.glb");
  const modelRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (scene) {
      // Traverse the showroom and disable shadows for extreme mobile performance
      scene.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.castShadow = false;
          mesh.receiveShadow = true;
          
          // Soften materials so the showroom doesn't overpower the car's reflections
          if (mesh.material instanceof THREE.MeshStandardMaterial) {
            mesh.material.envMapIntensity = 0.3;
          }
        }
      });
      
      // Ensure the floor sits slightly below the car's origin
      scene.position.set(0, -1.05, 0); 
    }
  }, [scene]);

  return (
    <group ref={modelRef}>
      <primitive object={scene} scale={[2.5, 2.5, 2.5]} />
    </group>
  );
}

// Preload the showroom model to avoid pop-in
useGLTF.preload("/showroom_.glb");
