"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ScrollSequenceProps {
  sequencePath: string;
  frameCount: number;
  filenamePattern: string; // e.g., "ezgif-frame-{index}.png"
  onLoaded?: () => void;
}

export default function ScrollSequenceAnimation({ sequencePath, frameCount, filenamePattern, onLoaded }: ScrollSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  // Track scroll specifically within this container so frames end exactly at section end
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);
  // Text fades out completely by the end of the scroll
  const textOpacity = useTransform(scrollYProgress, [0, 1], [1, 0], { clamp: true });

  useEffect(() => {
    const loadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];

      for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        const paddedIndex = i.toString().padStart(3, "0");
        const filename = filenamePattern.replace("{index}", paddedIndex);
        img.src = `${sequencePath}${filename}`;

        await new Promise((resolve) => {
          img.onload = () => { loadedImages.push(img); resolve(true); };
          img.onerror = () => { loadedImages.push(new Image()); resolve(true); };
        });
      }
      setImages(loadedImages);
      onLoaded?.();
    };

    loadImages();
  }, [sequencePath, frameCount, filenamePattern, onLoaded]);

  useEffect(() => {
    if (images.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let renderTask: number;

    const render = () => {
      // Clamp to valid range so we always reach the last frame
      const index = Math.min(Math.max(Math.round(frameIndex.get()), 0), frameCount - 1);
      const img = images[index];

      if (img && img.complete && img.naturalWidth > 0) {
        // Height-fit: never crop top/bottom; only crop sides if needed
        const scale = canvas.height / img.height;
        const drawWidth = img.width * scale;
        const drawHeight = canvas.height;
        const offsetX = (canvas.width - drawWidth) / 2;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, offsetX, 0, drawWidth, drawHeight);
      } else {
        ctx.fillStyle = "#050505";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    };

    render();

    const unsubscribe = frameIndex.on("change", () => {
      renderTask = requestAnimationFrame(render);
    });

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render();
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      unsubscribe();
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(renderTask);
    };
  }, [images, frameIndex, frameCount]);

  return (
    // id="hero-section" — the Header's IntersectionObserver watches this element
    <div id="hero-section" ref={containerRef} className="h-[300vh] relative w-full bg-background">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Left & right edge faders — softens the borders of the sequence image */}
        <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background via-background/60 to-transparent pointer-events-none z-[5]" />
        <div className="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background via-background/60 to-transparent pointer-events-none z-[5]" />
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* Title fades out as the scroll progresses */}
        <motion.div
          style={{ opacity: textOpacity }}
          className="relative z-10 flex flex-col items-center justify-center pointer-events-none mix-blend-difference"
        >
          <h1 className="text-6xl md:text-9xl font-serif tracking-widest text-white uppercase">
            OSATA
          </h1>
          <p className="text-sm tracking-[0.3em] uppercase text-white/70 mt-4">
            The Essence of Luxury
          </p>
        </motion.div>
      </div>
    </div>
  );
}