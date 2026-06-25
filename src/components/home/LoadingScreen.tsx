"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Smooth progress simulation — reaches 100% quickly then holds briefly
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Slow down as we approach 100 for a polished feel
        const increment = Math.max(1, (100 - prev) / 10);
        return Math.min(100, prev + increment);
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center"
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }}
      />

      {/* Brand monogram */}
      <div className="relative flex flex-col items-center gap-6">
        {/* Animated ring */}
        <div className="relative w-24 h-24 flex items-center justify-center">
          {/* Outer rotating ring */}
          <motion.div
            className="absolute inset-0 rounded-full border border-gold-500/20"
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
          {/* Inner rotating ring (opposite direction) */}
          <motion.div
            className="absolute inset-2 rounded-full border-t border-gold-500/60"
            animate={{ rotate: -360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
          {/* Center monogram */}
          <span className="relative z-10 font-serif text-2xl tracking-widest text-white/90 select-none">
            OS
          </span>
        </div>

        {/* Brand name */}
        <h1 className="text-3xl font-serif tracking-[0.3em] text-white/80 uppercase">
          Osata
        </h1>

        {/* Progress bar */}
        <div className="w-40 h-[1px] bg-white/10 mt-4 overflow-hidden">
          <motion.div
            className="h-full bg-gold-500"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.1, ease: "linear" }}
          />
        </div>

        {/* Loading text */}
        <p className="text-[10px] tracking-[0.3em] uppercase text-white/30 mt-1">
          {progress < 100 ? "Curating experience" : "Revealing"}
        </p>
      </div>
    </motion.div>
  );
}