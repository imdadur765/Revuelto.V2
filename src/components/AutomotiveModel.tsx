"use client";

import { useGLTF, Html, useAnimations } from "@react-three/drei";
import { useLayoutEffect, useRef, useState, useEffect } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

interface HotspotProps {
  label: string;
  position: [number, number, number];
  targetCamera: [number, number, number];
  targetLookAt: [number, number, number];
  onFocus: (camPos: [number, number, number], lookAt: [number, number, number], label: string) => void;
}

const HotspotMarker = ({ label, position, targetCamera, targetLookAt, onFocus }: HotspotProps) => {
  return (
    <Html position={position} center className="pointer-events-auto">
      <div 
        onClick={() => onFocus(targetCamera, targetLookAt, label)}
        className="w-4 h-4 rounded-full border border-hud-accent bg-hud-bg/80 hover:bg-hud-accent/50 hover:scale-150 transition-all duration-300 cursor-pointer flex items-center justify-center group"
      >
        <div className="w-1 h-1 bg-hud-accent rounded-full group-hover:animate-ping" />
        <span className="absolute top-6 left-1/2 -translate-x-1/2 text-[8px] tracking-[0.3em] uppercase text-hud-text opacity-0 group-hover:opacity-100 whitespace-nowrap bg-black/50 px-2 py-1 border border-hud-accent/30 font-mono transition-opacity pointer-events-none">
          {label}
        </span>
      </div>
    </Html>
  );
};

export default function AutomotiveModel({ onFocus, lightsOn }: { 
  onFocus: (cam: [number,number,number], look: [number,number,number], label: string) => void;
  lightsOn: boolean;
}) {
  const { scene, animations } = useGLTF("/lamborghini_centenario.glb");
  const modelRef = useRef<THREE.Group>(null);
  const { actions } = useAnimations(animations, modelRef);
  
  const headlightMatsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const taillightMatsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  
  // 🚪 Interactive Doors
  const [doorOpen, setDoorOpen] = useState(false);
  
  // Auto-sync doors with lights, but allow manual override
  useEffect(() => {
    setDoorOpen(lightsOn);
  }, [lightsOn]);

  // 🎬 Native GLB Animation Controller for the doors
  useEffect(() => {
    const action = actions["Animation"];
    if (action) {
      action.clampWhenFinished = true;
      action.loop = THREE.LoopOnce;
      
      if (doorOpen) {
        action.timeScale = 1;
        action.play();
      } else {
        // Reverse play to close
        if (action.time > 0) {
          action.timeScale = -1;
          action.paused = false;
          action.play();
        }
      }
    }
  }, [doorOpen, actions]);

  // ==========================================
  // 🛠️ LALA, YAHAN SE SET KAR CAR KI POSITION AUR SIZE
  // ==========================================
  const CAR_SCALE = 1.50; // Size (e.g. 1.5, 2.5)
  const CAR_POS_Y = 0;  // Grounding (User fixed at -7)
  const CAR_POS_X = 0;
  const CAR_POS_Z = 0;
  const CAR_ROT_Y = 0; 
  // ==========================================

  useLayoutEffect(() => {
    if (scene) {
      headlightMatsRef.current = [];
      taillightMatsRef.current = [];

      scene.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          // 🚀 Performance: Real-time shadows disabled at mesh level
          
          if (mesh.material instanceof THREE.MeshStandardMaterial) {
            const mat = mesh.material;
            mat.envMapIntensity = 1.0; // 🚀 Optimized Environment Reflections
            mat.needsUpdate = true;
            const matName = mat.name;

            if (matName === "LIGT_BLC") {
              mat.emissiveIntensity = 0;
              mat.emissive = new THREE.Color(0xaaddff);
              mat.color = new THREE.Color(0x050508);
              if (!headlightMatsRef.current.includes(mat)) headlightMatsRef.current.push(mat);
            }
            
            if (matName === "LIGT_RED") {
              mat.emissiveIntensity = 0;
              mat.emissive = new THREE.Color(0xff1500); 
              mat.color = new THREE.Color(0x100000);    
              if (!taillightMatsRef.current.includes(mat)) taillightMatsRef.current.push(mat);
            }

            if (matName === "Body_Colour") {
              mat.color.setHex(0xdde0e5);
              mat.metalness = 0.9;
              mat.roughness = 0.15;
            }

            if (matName === "Glass" || matName === "GLS_AR") {
              mat.transparent = true;
              mat.opacity = 0.25;
              mat.roughness = 0.05;
              mat.metalness = 0.1;
            }

            if (matName === "chrome" || matName === "Metal_C") {
              mat.metalness = 1.0;
              mat.roughness = 0.05;
            }
          }
        }
      });
      
      const box = new THREE.Box3().setFromObject(scene);
      const center = box.getCenter(new THREE.Vector3());
      scene.position.sub(center);
      scene.position.x += CAR_POS_X;
      scene.position.y += CAR_POS_Y;
      scene.position.z += CAR_POS_Z;
      scene.rotation.y = CAR_ROT_Y;
    }
  }, [scene, CAR_POS_X, CAR_POS_Y, CAR_POS_Z, CAR_ROT_Y]);

  // 🚀 Cinematic Light Fade
  useFrame(() => {
    const headTarget = lightsOn ? 25.0 : 0.0;
    const tailTarget = lightsOn ? 15.0 : 0.0;

    headlightMatsRef.current.forEach((mat) => {
      mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, headTarget, 0.05);
    });
    taillightMatsRef.current.forEach((mat) => {
      mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, tailTarget, 0.05);
    });
  });

  return (
    <group ref={modelRef}>
      <primitive object={scene} scale={[CAR_SCALE, CAR_SCALE, CAR_SCALE]} />
      
      {/* Interactive Hotspots */}
      <group scale={[CAR_SCALE, CAR_SCALE, CAR_SCALE]} position={[0, CAR_POS_Y - 0.2, 0]}>
        
        {/* Cockpit / Interior */}
        <HotspotMarker 
          label="Enter Cockpit" 
          position={[0.5, 0.7, 0.2]} 
          targetCamera={[0.4, 0.6, -0.2]} // Inside the car!
          targetLookAt={[0.4, 0.5, 0.8]} // Looking at the dash
          onFocus={(c, l, t) => { onFocus(c, l, t); setDoorOpen(true); }}  // Auto open doors when entering
        />

        {/* Manual Door Control (Overrides Lights) */}
        <HotspotMarker 
          label={doorOpen ? "Close Doors" : "Open Doors"} 
          position={[1.5, 0.8, 0.5]} 
          targetCamera={[4, 1, 2]} 
          targetLookAt={[1, 0.5, 0]} 
          onFocus={(c, l, t) => { onFocus(c, l, t); setDoorOpen(!doorOpen); }} 
        />
        
        {/* Rear Engine (Centenario is mid-engine V12!) */}
        <HotspotMarker 
          label="V12 6.5L Engine" 
          position={[0, 0.8, -1.3]} 
          targetCamera={[0, 2.5, -4.5]} 
          targetLookAt={[0, 0.8, -1.3]} 
          onFocus={onFocus} 
        />
        
        {/* Side body */}
        <HotspotMarker 
          label="Carbon Bodywork" 
          position={[1.4, 0.6, 0]} 
          targetCamera={[5, 1, 0]} 
          targetLookAt={[1.4, 0.6, 0]} 
          onFocus={onFocus} 
        />
      </group>
    </group>
  );
}

useGLTF.preload("/lamborghini_centenario.glb");
