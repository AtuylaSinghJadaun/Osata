"use client";

import React, { useState } from "react";
import { Product, ProductService } from "@/lib/services/ProductService";

interface ProductGalleryProps {
  product: Product;
}

export default function ProductGallery({ product }: ProductGalleryProps) {
  // Phase 1 Mock: Usually there would be an array of images. We simulate it.
  const mainImage = ProductService.getProductImage(product.name);
  const [activeIndex, setActiveIndex] = useState(0);

  // Fallback thumbnails simulation
  const thumbnails = [mainImage, mainImage, mainImage];

  return (
    <div className="flex flex-col-reverse md:flex-row gap-6 w-full h-full">
      {/* Thumbnails */}
      <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible">
        {thumbnails.map((thumb, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={`w-20 h-24 flex-shrink-0 bg-surface-light border transition-colors relative overflow-hidden ${
              activeIndex === idx ? "border-gold-500" : "border-white/10 opacity-50 hover:opacity-100"
            }`}
          >
            <img 
              src={thumb} 
              alt={`${product.name} thumbnail ${idx}`}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
                (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
              }}
            />
            <div className="hidden w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.2) 1px, transparent 0)', backgroundSize: '8px 8px' }}></div>
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div className="flex-1 aspect-[3/4] md:aspect-auto md:h-[80vh] bg-surface-light border border-white/5 relative overflow-hidden flex items-center justify-center">
        <img 
          src={thumbnails[activeIndex]} 
          alt={product.name}
          className="w-full h-full object-cover relative z-20"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
            (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
          }}
        />
        <div className="hidden absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '30px 30px' }}></div>
        <span className="hidden text-white/20 font-serif tracking-widest text-xl uppercase relative z-10">{product.name} IMAGE</span>
      </div>
    </div>
  );
}
