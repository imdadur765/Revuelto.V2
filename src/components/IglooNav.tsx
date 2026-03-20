"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Home, Layers, Mail, User } from "lucide-react";
import React from "react";

export default function IglooNav() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 100], [0.8, 1]);
  const blur = useTransform(scrollY, [0, 100], [10, 20]);

  const navItems = [
    { icon: <Home size={18} />, label: "Home", href: "#" },
    { icon: <Layers size={18} />, label: "Projects", href: "#projects" },
    { icon: <User size={18} />, label: "About", href: "#about" },
    { icon: <Mail size={18} />, label: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      style={{ opacity, backdropFilter: `blur(${blur}px)` }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 hud-panel p-2 flex items-center gap-2 border border-hud-accent/30 rounded-none shadow-[0_0_15px_rgba(34,211,238,0.2)]"
    >
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-hud-accent" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-hud-accent" />
      
      {navItems.map((item) => (
        <a
          key={item.label}
          href={item.href}
          className="p-3 text-hud-text opacity-60 hover:opacity-100 hover:text-hud-accent hover:bg-hud-accent/10 transition-all duration-300 relative group font-mono"
        >
          {item.icon}
          <span className="absolute -top-12 left-1/2 -translate-x-1/2 bg-hud-bg/90 backdrop-blur-md px-3 py-1 text-[10px] sm:text-xs uppercase tracking-[0.3em] font-mono text-hud-accent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-hud-accent/50 whitespace-nowrap">
            {item.label}
          </span>
        </a>
      ))}
    </motion.nav>
  );
}
