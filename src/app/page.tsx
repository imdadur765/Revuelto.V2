"use client";

import { useState, useEffect } from "react";
import Scene3D from "@/components/Scene3D";
import SciFiHud from "@/components/SciFiHud";
import IglooNav from "@/components/IglooNav";
import Loader from "@/components/Loader";

export default function Home() {
  const [activeFeature, setActiveFeature] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [lightsOn, setLightsOn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // 🌟 Welcome Sequence: lights slowly power up 3 seconds after the showroom appears
  useEffect(() => {
    if (isReady) {
      const timer = setTimeout(() => setLightsOn(true), 3000);
      return () => clearTimeout(timer);
    }
  }, [isReady]);

  return (
    <main className="fixed inset-0 w-full h-full overflow-hidden bg-hud-bg text-hud-text selection:bg-hud-accent selection:text-hud-bg">
      
      {!isReady && <Loader onLoaded={() => setIsReady(true)} />}

      <IglooNav />
      
      <Scene3D activeFeature={activeFeature} onHotspotClick={setActiveFeature} lightsOn={lightsOn} />

      <div className="pointer-events-none absolute inset-0 z-10">
        
        {/* Main Title */}
        <div className={`absolute top-8 left-8 transition-opacity duration-500 ${activeFeature ? 'opacity-0' : 'opacity-100'}`}>
           <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-hud-text mb-2 drop-shadow-hud-glow">
              REVUELTO<span className="text-hud-accent">.</span>V12
           </h1>
           <p className="text-[10px] md:text-xs uppercase tracking-[0.5em] text-hud-accent font-mono border-l-2 border-hud-accent pl-4 max-w-sm">
              INTERACTIVE SHOWROOM MODE // SELECT A COMPONENT
           </p>
        </div>

        {/* Dynamic Vector HUD */}
        <SciFiHud activeFeature={activeFeature} onClose={() => setActiveFeature(null)} />

        {/* ⋯ Hidden Settings Menu */}
        <div className="pointer-events-auto absolute bottom-6 right-6 flex flex-col items-end gap-2">
          
          {/* Popover panel — only visible when menu is open */}
          {menuOpen && (
            <div className="mb-1 border border-hud-accent/30 bg-black/80 backdrop-blur-sm px-4 py-3 flex flex-col gap-3 font-mono text-[10px] uppercase tracking-[0.25em]">
              <button
                onClick={() => setLightsOn(prev => !prev)}
                className="flex items-center gap-2 text-left transition-colors hover:text-hud-accent"
              >
                <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 transition-all duration-300 ${lightsOn ? 'bg-hud-accent shadow-[0_0_6px_rgba(34,211,238,1)] animate-pulse' : 'bg-hud-text/40'}`} />
                <span className={lightsOn ? 'text-hud-accent' : 'text-hud-text/60'}>
                  Lights {lightsOn ? 'On' : 'Off'}
                </span>
              </button>
            </div>
          )}

          {/* 3-dot trigger */}
          <button
            onClick={() => setMenuOpen(prev => !prev)}
            className={`w-8 h-8 flex items-center justify-center border transition-all duration-300 text-base leading-none ${
              menuOpen 
                ? 'border-hud-accent text-hud-accent bg-hud-accent/10' 
                : 'border-hud-text/20 text-hud-text/40 hover:border-hud-accent/50 hover:text-hud-accent/70 bg-black/40'
            }`}
            title="Settings"
          >
            ···
          </button>
        </div>
        
      </div>
    </main>
  );
}
