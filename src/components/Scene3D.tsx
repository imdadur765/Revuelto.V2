"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, CameraControls, ContactShadows } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { Suspense, useEffect, useRef } from "react";
import AutomotiveModel from "./AutomotiveModel";
import Showroom from "./Showroom";

// 🚀 Dynamic Camera Constraints based on Zoom Distance
const DynamicCameraLimits = ({ controlsRef }: { controlsRef: any }) => {
  const wasZoomedIn = useRef(false);

  useFrame(() => {
    if (controlsRef.current) {
      const distance = controlsRef.current.distance;
      const isZoomedIn = distance < 12; // Lower threshold for "Detail View"
      const lockedPolar = Math.PI / 2.2;
      
      // 🔄 Smooth Reset Logic (Azimuth + Polar)
      if (wasZoomedIn.current && !isZoomedIn) {
        // Smoothly rotate back to the professional side-profile view [0, lockedPolar]
        controlsRef.current.rotateTo(0, lockedPolar, true);
      }
      wasZoomedIn.current = isZoomedIn;

      if (isZoomedIn) {
        // 🔓 Detail View: Full 360 & Top View allowed
        controlsRef.current.minPolarAngle = Math.PI / 4; 
        controlsRef.current.maxPolarAngle = Math.PI / 2.1;
        controlsRef.current.minAzimuthAngle = -Math.PI;
        controlsRef.current.maxAzimuthAngle = Math.PI;
      } else {
        // 🔒 Far View: Professional locked silhouette
        controlsRef.current.minPolarAngle = lockedPolar;
        controlsRef.current.maxPolarAngle = lockedPolar;
        // Only allow small rotation at a distance
        controlsRef.current.minAzimuthAngle = -Math.PI / 6;
        controlsRef.current.maxAzimuthAngle = Math.PI / 6;
      }
    }
  });
  return null;
};

interface Scene3DProps {
  activeFeature: string | null;
  onHotspotClick: (label: string) => void;
  lightsOn: boolean;
}

export default function Scene3D({ activeFeature, onHotspotClick, lightsOn }: Scene3DProps) {
  const controlsRef = useRef<any>(null);

  useEffect(() => {
    // If the HUD is closed, fly back to the main showroom overview
    if (!activeFeature && controlsRef.current) {
      controlsRef.current.setLookAt(6, 2, 6, 0, 0, 0, true);
    }
  }, [activeFeature]);

  const handleFocus = (cam: [number,number,number], look: [number,number,number], label: string) => {
    if (controlsRef.current) {
      controlsRef.current.setLookAt(cam[0], cam[1], cam[2], look[0], look[1], look[2], true);
      onHotspotClick(label);
    }
  };

  return (
    <div className="fixed inset-0 w-full h-full z-0 pointer-events-auto bg-[#010205]">
      <Canvas
        camera={{ position: [14, 5, 18], fov: 75 }} // Sweeping wide angle view for showroom entrance
        dpr={1} // 🚀 Performance Boost: Standard resolution for all devices
        gl={{ antialias: false, toneMapping: 3, powerPreference: "high-performance" }} 
        shadows={false} // 🚀 Performance Boost: Real-time shadows disabled
      >
        <Suspense fallback={null}>
          <CameraControls 
            ref={controlsRef} 
            makeDefault 
            minDistance={4} 
            maxDistance={22} 
            truckSpeed={0} // 🔒 Disable Panning (Upar/Neeche shift factor)
            dollySpeed={1} // Keep Zooming enabled
          />
          <DynamicCameraLimits controlsRef={controlsRef} />
          
          <ambientLight intensity={0.15} />
          <spotLight position={[0, 15, 0]} intensity={1.5} angle={0.8} penumbra={1} color="#ffffff" castShadow={false} />
          <pointLight position={[-5, 2, -5]} intensity={2.0} color="#22d3ee" distance={15} />
          <pointLight position={[5, 2, 5]} intensity={1.0} color="#ffffff" distance={15} />
          
          <Showroom />
          <AutomotiveModel onFocus={handleFocus} lightsOn={lightsOn} />

          {/* 🚀 Highly Optimized Grounding Shadows (ContactShadows are very lightweight) */}
          <ContactShadows position={[0, -0.9, 0]} opacity={0.6} scale={15} blur={2.5} far={4} color="#000000" />

          {/* 🌙 Dark Stealth Reflections */}
          <Environment preset="night" environmentIntensity={0.6} />

          <EffectComposer>
            <Bloom luminanceThreshold={1.5} mipmapBlur intensity={0.5} />
          </EffectComposer>

        </Suspense>
      </Canvas>
    </div>
  );
}
