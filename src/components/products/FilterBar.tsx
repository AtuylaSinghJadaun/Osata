"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FilterBarProps {
  activeCategory: "ALL" | "FRAGRANCES" | "APPARELS";
  setCategory: (category: "ALL" | "FRAGRANCES" | "APPARELS") => void;
}

const categories = ["ALL", "FRAGRANCES", "APPARELS"] as const;

export default function FilterBar({ activeCategory, setCategory }: FilterBarProps) {
  return (
    <div className="sticky top-0 z-40 w-full bg-background/90 backdrop-blur-md border-b border-white/8">
      <div className="max-w-screen-2xl mx-auto px-6 flex gap-8 h-14 items-center">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "relative h-full flex items-center text-xs tracking-[0.2em] uppercase transition-colors duration-200",
                isActive ? "text-white" : "text-white/30 hover:text-white/60"
              )}
            >
              {cat}
              {isActive && (
                <motion.div
                  layoutId="underline"
                  className="absolute bottom-0 left-0 right-0 h-px bg-gold-500"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
