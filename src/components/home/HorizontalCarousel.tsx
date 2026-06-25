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
    <section ref={containerRef} className="h-[100vh] w-full bg-surface overflow-hidden relative flex flex-col">
      {/* Title — sits naturally in the flow, no absolute positioning */}
      <div className="pt-28 pb-16 px-6 md:px-24 flex-shrink-0">
        <h2 className="text-3xl md:text-5xl font-serif tracking-widest uppercase text-white">
          The Fragrance Collection
        </h2>
      </div>

      {/* Track fills the remaining vertical space, cards centered within it */}
      <div ref={trackRef} className="flex gap-12 px-6 md:px-24 flex-1 items-center w-fit">
        {products.map((product, index) => {
          return (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="group relative flex-shrink-0 w-[50vw] md:w-[20vw] aspect-[3/4] overflow-hidden rounded-sm transition-transform duration-700 ease-out hover:scale-[1.02]"
            >
              {/* Product Background Image/Fallback */}
              <div className="absolute inset-0 bg-surface-light border border-white/5 transition-opacity duration-500 group-hover:opacity-50 overflow-hidden">
                <img 
                  src={ProductService.getProductImage(product.name)} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                    (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                  }}
                />
                <div className="hidden absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
              </div>
              
              {/* Text Info */}
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100 flex flex-col items-center gap-4">
                  <h3 className="text-2xl font-serif tracking-widest text-white drop-shadow-lg">{product.name}</h3>
                  <p className="text-sm tracking-widest text-white/70 drop-shadow-lg">INR {product.price.toLocaleString("en-IN")}</p>
                  <div className="mt-2 px-6 py-2 border border-white/30 text-xs tracking-widest uppercase hover:bg-white hover:text-black transition-colors">
                    Discover
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Progress Indicator — sits naturally below the cards */}
      <div className="flex-shrink-0 flex justify-center pb-10 pt-6">
        <div className="relative w-48 h-[1px] bg-white/20">
          <div 
            className="absolute top-1/2 -translate-y-1/2 left-0 w-2 h-2 rounded-full bg-white transition-all duration-75"
            style={{ transform: `translate(calc(${progress * 192}px - 50%), -50%)` }}
          />
        </div>
      </div>
    </section>
  );
}