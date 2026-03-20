"use client";

import { useProgress } from "@react-three/drei";
import { useEffect, useState } from "react";

export default function Loader({ onLoaded }: { onLoaded: () => void }) {
  const { progress, active } = useProgress();
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // When WebGL finishes parsing the GLB
    if (progress === 100 || (!active && progress > 0)) {
      setFading(true);
      // Wait for the CSS fade transition to finish before unmounting to reveal the showroom
      setTimeout(() => {
         onLoaded();
      }, 800);
    }
  }, [progress, active, onLoaded]);

  return (
    <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#010205] transition-opacity duration-700 ease-in-out ${fading ? 'opacity-0' : 'opacity-100 pointer-events-auto'}`}>
      
      {/* Percentage Text */}
      <div className="text-hud-accent font-mono text-4xl font-light tracking-[0.2em] mb-4 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
        {Math.round(progress)}%
      </div>
      
      {/* Progress Bar Track */}
      <div className="w-64 h-1 bg-hud-text/20 overflow-hidden rounded-full">
        {/* Progress Bar Fill */}
        <div 
          className="h-full bg-hud-accent transition-all duration-300 ease-out shadow-[0_0_10px_rgba(34,211,238,0.8)]"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      {/* Subtle details */}
      <div className="mt-6 text-hud-text/40 text-[10px] tracking-[0.4em] uppercase font-mono animate-pulse">
        Initializing Engine Telemetry
      </div>
    </div>
  );
}
