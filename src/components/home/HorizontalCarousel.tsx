"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Product, ProductService } from "@/lib/services/ProductService";
import Link from "next/link";
import Image from "next/image";

// Register ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HorizontalCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    ProductService.getProductsByCategory("FRAGRANCES").then((data) => {
      // Just take the first 6 for the carousel to keep it clean
      setProducts(data.slice(0, 6));
    });
  }, []);

  useEffect(() => {
    if (products.length === 0 || !containerRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      
      const tl = gsap.to(track, {
        // Calculate the exact amount we need to translate left
        x: () => -(track.scrollWidth - window.innerWidth + 100),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          pinSpacing: true, // Prevents footer overlapping
          scrub: 1,
          start: "top top",
          // Give ample scrolling distance to view all products comfortably
          end: () => `+=${track.scrollWidth}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(self.progress);
          }
        }
      });

      // Recalculate if images load
      ScrollTrigger.addEventListener("refreshInit", () => tl.invalidate());

    }, containerRef);

    return () => {
      ScrollTrigger.removeEventListener("refreshInit", () => {});
      ctx.revert();
    }
  }, [products]);

  return (
    <section ref={containerRef} className="h-[100vh] w-full bg-surface overflow-hidden relative flex flex-col justify-center">
      {/* Intro transition dark overlay (simulated by having the background very dark already) */}
      
      <div className="absolute top-20 left-6 md:left-24 z-10 mix-blend-difference text-white">
        <h2 className="text-3xl md:text-5xl font-serif tracking-widest uppercase">The Fragrance Collection</h2>
      </div>

      <div ref={trackRef} className="flex gap-12 px-6 md:px-24 pt-20 w-fit h-[60vh] items-center">
        {products.map((product, index) => {
          // Calculate scale and opacity based on rough viewport position
          // In a real cinematic setup, this would be computed dynamically, but CSS scroll-driven or basic flex works for Phase 1.
          return (
            <div 
              key={product.slug} 
              className="group relative flex-shrink-0 w-[70vw] md:w-[30vw] h-full flex flex-col justify-end p-8 overflow-hidden rounded-sm transition-transform duration-700 ease-out hover:scale-[1.02]"
            >
              {/* Product Background Image/Fallback */}
              <div className="absolute inset-0 bg-surface-light border border-white/5 transition-opacity duration-500 group-hover:opacity-50 overflow-hidden">
                <img 
                  src={ProductService.getProductImage(product.name)} 
                  alt={product.name}
                  className="w-full h-full object-cover opacity-80"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                    (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                  }}
                />
                <div className="hidden absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
              </div>
              
              {/* Text Info */}
              <div className="relative z-10 flex flex-col items-center text-center gap-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                <h3 className="text-2xl font-serif tracking-widest text-white">{product.name}</h3>
                <p className="text-sm tracking-widest text-white/50">INR {product.price.toLocaleString("en-IN")}</p>
                <Link 
                  href={`/products/${product.slug}`}
                  className="mt-4 px-6 py-2 border border-white/30 text-xs tracking-widest uppercase hover:bg-white hover:text-black transition-colors"
                >
                  Discover
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-48 h-[1px] bg-white/20">
        <div 
          className="absolute top-1/2 -translate-y-1/2 left-0 w-2 h-2 rounded-full bg-white transition-all duration-75"
          style={{ transform: `translate(calc(${progress * 192}px - 50%), -50%)` }}
        />
      </div>
    </section>
  );
}
