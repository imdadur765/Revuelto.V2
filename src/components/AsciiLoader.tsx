"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function AsciiLoader({ onComplete }: { onComplete: () => void }) {
  const [frames] = useState(["-", "--", "-=", "-=+", "-=+=", "-=+", "-=", "--", "-"]);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // ASCII Animation Loop
    const interval = setInterval(() => {
      setCurrentFrame((prev) => (prev + 1) % frames.length);
    }, 100);

    // Simulate load time for WebGL (in a real app, this waits for R3F to mount)
    const timeout = setTimeout(() => {
      setIsLoaded(true);
      setTimeout(onComplete, 1000); // Allow fade out animation to finish
    }, 2500);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [frames.length, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isLoaded ? 0 : 1 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-hud-bg flex flex-col items-center justify-center pointer-events-none"
    >
      <div className="text-hud-text font-mono text-sm tracking-[0.3em] opacity-80 mb-4 h-4">
        {frames[currentFrame]}
      </div>
      <div className="text-[10px] text-hud-text/40 tracking-[0.5em] uppercase">
        Initializing WebGL Sequence
      </div>
    </motion.div>
  );
}
