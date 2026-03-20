"use client";

import { motion, AnimatePresence } from "framer-motion";

interface SciFiHudProps {
  activeFeature: string | null;
  onClose: () => void;
}

const hudContent: Record<string, { title: string, desc: string }> = {
  "Forged Alloys": {
    title: "CARBON FORGED ALLOYS",
    desc: "Bespoke 21-inch Monolock wheels designed to reduce unsprung mass and improve steering response under high lateral G-forces."
  },
  "V12 Hybrid Engine": {
    title: "V12 HYBRID PROPULSION",
    desc: "Naturally aspirated 6.5L V12 engine operating with 3 electric motors to generate an unprecedented 1015 CV total output."
  },
  "Carbon Monofuselage": {
    title: "AERONAUTIC MONOFUSELAGE",
    desc: "Complete forged composite chassis integrating the structural components for maximal torsional stiffness and minimal weight."
  }
};

export default function SciFiHud({ activeFeature, onClose }: SciFiHudProps) {
  return (
    <AnimatePresence>
      {activeFeature && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0.9, x: 20 }}
          transition={{ duration: 0.4, type: "spring", bounce: 0.2 }}
          className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 z-50 pointer-events-auto flex items-center scale-75 md:scale-100 origin-right"
        >
          <div className="relative flex items-center">
            {/* The Left Circle (Target Reticle) */}
            <div className="w-16 h-16 rounded-full border border-hud-accent/50 p-1 flex items-center justify-center relative z-10 bg-hud-bg/90 backdrop-blur-md shadow-[0_0_15px_rgba(34,211,238,0.3)]">
                <div className="w-12 h-12 rounded-full border border-hud-accent border-dashed animate-[spin_10s_linear_infinite]" />
                <div className="absolute -top-1 w-6 h-1 bg-hud-accent" />
                <div className="absolute -bottom-1 w-6 h-1 bg-hud-accent" />
                <div className="absolute -left-1 w-1 h-6 bg-hud-accent" />
            </div>

            {/* The Connecting Line */}
            <div className="w-8 h-[2px] bg-hud-accent relative z-0 -ml-2 shadow-[0_0_10px_rgba(34,211,238,1)]" />

            {/* The Main Data Box */}
            <div className="relative border-2 border-hud-accent bg-hud-bg/80 backdrop-blur-md px-8 py-6 max-w-[300px] md:max-w-sm shadow-[0_0_30px_rgba(34,211,238,0.15)]"
                 style={{
                   clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%)" // Chamfered bottom-right corner
                 }}
            >
               <button onClick={onClose} className="absolute top-2 right-2 text-hud-accent hover:text-white font-mono text-xs tracking-widest transition-colors">
                 [CLOSE]
               </button>

               <motion.div
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.2 }}
               >
                 <h2 className="text-xl md:text-2xl font-bold text-hud-text tracking-tighter mb-2 font-mono drop-shadow-[0_0_5px_rgba(255,255,255,0.8)]">
                   {hudContent[activeFeature]?.title || "SYSTEM DATA"}
                 </h2>
                 <p className="text-xs text-hud-accent leading-relaxed font-mono tracking-wide">
                   {hudContent[activeFeature]?.desc || "Extracting technical telemetry..."}
                 </p>
               </motion.div>

               {/* Target Bottom Right UI Line */}
               <div className="absolute -bottom-10 right-8 w-[2px] h-10 bg-hud-accent shadow-[0_0_10px_rgba(34,211,238,1)]" />
               <div className="absolute -bottom-10 -right-6 w-14 h-[2px] bg-hud-accent shadow-[0_0_10px_rgba(34,211,238,1)]" />
               <div className="absolute -bottom-12 -right-10 w-6 h-6 rounded-full border-2 border-hud-accent flex items-center justify-center bg-hud-bg shadow-[0_0_15px_rgba(34,211,238,0.5)]">
                 <div className="w-2 h-2 bg-hud-accent rounded-full animate-pulse" />
               </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
