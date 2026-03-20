"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ReactNode, useRef } from "react";

export default function HudLayout({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  return (
    <div ref={containerRef} className="relative min-h-[300vh] w-full text-hud-text selection:bg-hud-accent selection:text-hud-bg">
      {/* HUD Frame Overlays - Static */}
      <div className="fixed inset-0 pointer-events-none z-50 p-6 mix-blend-screen">
        <div className="hud-frame-line horizontal top-6 left-0" />
        <div className="hud-frame-line horizontal bottom-6 left-0" />
        <div className="hud-frame-line vertical left-6 top-0" />
        <div className="hud-frame-line vertical right-6 top-0" />
        
        {/* Corner Markers */}
        <div className="absolute top-4 left-4 w-3 h-3 border-t-2 border-l-2 border-hud-accent opacity-50" />
        <div className="absolute top-4 right-4 w-3 h-3 border-t-2 border-r-2 border-hud-accent opacity-50" />
        <div className="absolute bottom-4 left-4 w-3 h-3 border-b-2 border-l-2 border-hud-accent opacity-50" />
        <div className="absolute bottom-4 right-4 w-3 h-3 border-b-2 border-r-2 border-hud-accent opacity-50" />

        {/* Technical Labels */}
        <div className="absolute top-8 left-8 text-[10px] opacity-40 uppercase tracking-[0.3em]">
          SYS.RDY // V1.0.0
        </div>
        <div className="absolute top-8 right-8 text-[10px] opacity-40 uppercase tracking-[0.3em] flex gap-4">
          <span>MEM: OK</span>
          <span>GPU: ACTIVE</span>
        </div>
        <div className="absolute bottom-8 right-8 text-[10px] opacity-40 uppercase tracking-[0.3em]">
          COORD: [0.00, 0.00, 8.00]
        </div>
      </div>

      {/* Main Scrollable Content Area */}
      <motion.div
        style={{ opacity }}
        className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden z-10"
      >
        {children}
      </motion.div>
      
      {/* Scroll Indicator */}
      <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-3 opacity-60">
        <span className="text-[9px] text-hud-accent uppercase tracking-[0.5em] font-bold">INITIATE DESCENT</span>
        <div className="h-16 w-[1px] bg-gradient-to-b from-hud-accent to-transparent relative overflow-hidden">
           <motion.div 
             animate={{ y: ["-100%", "100%"] }}
             transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
             className="absolute top-0 left-0 w-full h-1/2 bg-white drop-shadow-[0_0_8px_rgba(34,211,238,1)]"
           />
        </div>
      </div>
    </div>
  );
}
