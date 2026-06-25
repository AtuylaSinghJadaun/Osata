"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Product, ProductService } from "@/lib/services/ProductService";
import { ArrowUpRight } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

// A deterministic subtle gradient per abbreviation letter so every card is unique but cohesive
const getGradient = (abbr: string) => {
  const palettes = [
    "from-[#1a1206] via-[#0d0d0d] to-[#0a0a0a]",
    "from-[#0e1a12] via-[#0d0d0d] to-[#0a0a0a]",
    "from-[#0f0f1a] via-[#0d0d0d] to-[#0a0a0a]",
    "from-[#1a100e] via-[#0d0d0d] to-[#0a0a0a]",
    "from-[#121212] via-[#111] to-[#0a0a0a]",
  ];
  const idx = (abbr.charCodeAt(0) + abbr.charCodeAt(1)) % palettes.length;
  return palettes[idx];
};

export default function ProductCard({ product }: ProductCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const abbr = ProductService.getProductAbbr(product.name);
  const gradient = getGradient(abbr);

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block relative w-full aspect-[3/4] bg-[#0d0d0d] border border-white/5 overflow-hidden rounded-sm"
    >
      {/* Image or Fallback */}
      <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
        {!imgFailed ? (
          <img
            src={ProductService.getProductImage(product.name)}
            alt={product.name}
            className="w-full h-full object-cover"
            onError={() => setImgFailed(true)}
          />
        ) : (
          /* ── Aesthetic Fallback ── */
          <div className={`w-full h-full bg-gradient-to-br ${gradient} flex flex-col items-center justify-center gap-3`}>
            {/* Subtle dot grid texture */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "22px 22px" }}
            />
            {/* Corner lines — top left */}
            <div className="absolute top-5 left-5 w-6 h-6 border-t border-l border-gold-500/30" />
            {/* Corner lines — bottom right */}
            <div className="absolute bottom-5 right-5 w-6 h-6 border-b border-r border-gold-500/30" />

            {/* The two-letter monogram */}
            <span className="relative z-10 font-serif text-5xl tracking-widest text-white/80 select-none">
              {abbr}
            </span>
            {/* Thin gold rule */}
            <div className="relative z-10 w-8 h-px bg-gold-500/50" />
            {/* Category micro-label */}
            <span className="relative z-10 text-[9px] tracking-[0.35em] text-white/25 uppercase">
              {product.category === "FRAGRANCES" ? "Fragrance" : "Article"}
            </span>
          </div>
        )}
      </div>

      {/* Bottom content overlay */}
      <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col gap-1.5 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
        <h3 className="text-sm font-serif text-white tracking-widest uppercase leading-snug">
          {product.name}
        </h3>
        <div className="flex items-center gap-3">
          <span className="text-sm font-light tracking-wider text-gold-500">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          <span className="text-xs tracking-wider text-white/30 line-through">
            ₹{product.originalPrice.toLocaleString("en-IN")}
          </span>
        </div>
      </div>

      {/* Hover CTA */}
      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <div className="translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400 delay-75 flex items-center gap-2 text-white border border-white/25 px-5 py-2.5 rounded-full backdrop-blur-sm bg-black/20 hover:bg-white hover:text-black hover:border-white">
          <span className="text-[10px] tracking-[0.2em] uppercase font-semibold">View Details</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </Link>
  );
}
