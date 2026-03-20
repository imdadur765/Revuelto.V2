"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, Github, Terminal } from "lucide-react";
import React from "react";

interface FrostCardProps {
  title: string;
  category: string;
  description: string;
  tags: string[];
  externalLink?: string;
  githubLink?: string;
}

export default function FrostCard({
  title,
  category,
  description,
  tags,
  externalLink,
  githubLink,
}: FrostCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative group w-full max-w-sm aspect-[4/5] hud-panel p-6 flex flex-col justify-between overflow-hidden"
    >
      {/* Technical UI Accents */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-hud-accent/50" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-hud-accent/50" />
      
      {/* Scanning Line Effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-hud-accent/5 to-transparent h-1 w-full opacity-0 group-hover:opacity-100 group-hover:animate-[scan_2s_ease-in-out_infinite]" />

      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex items-center gap-2 text-[10px] text-hud-accent uppercase tracking-widest">
          <Terminal size={12} />
          <span>DATA_CLASS: {category}</span>
        </div>
        <h3 className="text-2xl font-bold tracking-tight text-hud-text uppercase">
          {title}
        </h3>
      </div>

      <div className="relative z-10 flex flex-col gap-6">
        <p className="text-xs text-hud-text/70 leading-relaxed font-light font-sans">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, i) => (
            <span
              key={tag}
              className="px-2 py-1 bg-white/5 border border-white/10 text-[9px] uppercase tracking-widest text-hud-text/50"
            >
              [{i}] {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/10">
          {externalLink && (
            <a href={externalLink} className="text-[10px] uppercase tracking-widest text-hud-text hover:text-hud-accent flex items-center gap-2 transition-colors">
              <ExternalLink size={12} /> LAUNCH
            </a>
          )}
          {githubLink && (
            <a href={githubLink} className="text-[10px] uppercase tracking-widest text-hud-text hover:text-hud-accent flex items-center gap-2 transition-colors">
              <Github size={12} /> REPO
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
