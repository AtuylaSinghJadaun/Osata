"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Link from "next/link";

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
  const [showNotification, setShowNotification] = useState(false);
  const [notificationDismissed, setNotificationDismissed] = useState(false);
  // "Scroll to reveal" permanently disappears once user starts scrolling
  const [scrollHintHidden, setScrollHintHidden] = useState(false);

  // Track scroll specifically within this container so frames end exactly at section end
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Frame index that hits the last frame at 0.75 (75%) of scroll, then holds for the remaining 25%
  const frameIndex = useTransform(scrollYProgress, [0, 0.75], [0, frameCount - 1], { clamp: true });
  // Text fades out by 30% scroll — completely reversible (comes back when scrolling up)
  const textOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0], { clamp: true });
  // Notification progress line (fills from 0 to 100% based on scroll after 70% mark)
  const notifProgress = useTransform(scrollYProgress, [0.7, 1], [0, 1], { clamp: true });

  // Trigger notification at 70% scroll
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (!notificationDismissed && latest >= 0.7 && !showNotification) {
        setShowNotification(true);
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress, showNotification, notificationDismissed]);

  // Auto-dismiss notification after 5 seconds
  useEffect(() => {
    if (!showNotification) return;
    const timer = setTimeout(() => {
      setShowNotification(false);
      setNotificationDismissed(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, [showNotification]);

  // Permanently hide scroll hint the moment any scroll happens
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (latest > 0 && !scrollHintHidden) {
        setScrollHintHidden(true);
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress, scrollHintHidden]);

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

        // Reveal early: fire onLoaded once first 10 images are loaded
        // so the loading screen disappears quickly. Remaining images
        // continue loading in the background.
        if (loadedImages.length === 10) {
          setImages(loadedImages);
          onLoaded?.();
        }
      }
      // Ensure onLoaded is called even if frameCount < 10
      if (loadedImages.length < 10) {
        setImages(loadedImages);
        onLoaded?.();
      } else {
        // Update state with all images once fully loaded (for full scroll experience)
        setImages(loadedImages);
      }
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
      const index = Math.min(Math.max(Math.round(frameIndex.get()), 0), frameCount - 1);
      const img = images[index];

      if (img && img.complete && img.naturalWidth > 0) {
        // Responsive zoom: mobile gets highly zoomed in for dramatic effect
        // Desktop keeps contain-fit showing the full image
        const isMobile = canvas.width < 768;
        const scale = isMobile
          ? Math.max(canvas.width / img.width, (canvas.height * 0.85) / img.height) // Zoomed in, fills ~85% height
          : Math.min(canvas.width / img.width, canvas.height / img.height); // Contain-fit on desktop
        const drawWidth = img.width * scale;
        const drawHeight = img.height * scale;
        const offsetX = (canvas.width - drawWidth) / 2;
        const offsetY = (canvas.height - drawHeight) / 2;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#050505";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);

        // Cloudy borders gradient mask
        const gradient = ctx.createRadialGradient(
          canvas.width / 2, canvas.height / 2, canvas.height * 0.35,
          canvas.width / 2, canvas.height / 2, canvas.height * 0.7
        );
        gradient.addColorStop(0, "rgba(0,0,0,0)");
        gradient.addColorStop(0.7, "rgba(0,0,0,0)");
        gradient.addColorStop(0.85, "rgba(5,5,5,0.15)");
        gradient.addColorStop(0.95, "rgba(5,5,5,0.4)");
        gradient.addColorStop(1, "rgba(5,5,5,0.6)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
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
    <div id="hero-section" ref={containerRef} className="h-[300vh] relative w-full bg-background">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Cloudy/blurred border overlay */}
        <div className="absolute inset-0 pointer-events-none z-[3] shadow-[inset_0_0_150px_rgba(5,5,5,0.4),inset_0_0_80px_rgba(5,5,5,0.2)]" />

        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* Text overlay — fades out by 30% scroll, comes back when scrolling up */}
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

        {/* "Scroll to Reveal" — disappears permanently once scrolling starts */}
        {!scrollHintHidden && (
          <motion.div
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/50">Scroll to Reveal</span>
            {/* Golden animated traveling line */}
            <div className="relative w-[1px] h-12 bg-white/10 overflow-hidden">
              <motion.div
                className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-gold-500 via-gold-400 to-transparent"
                animate={{ top: ["-33%", "100%"] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
            </div>
          </motion.div>
        )}
      </div>

      {/* Notification Toast — appears at 70% scroll */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ x: "120%", opacity: 0, y: 20 }}
            animate={{ x: 0, opacity: 1, y: 0 }}
            exit={{ x: "120%", opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 22, stiffness: 280 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 max-w-sm w-[calc(100%-2rem)]"
          >
            <div className="relative bg-white/[0.06] backdrop-blur-2xl border border-white/[0.08] rounded-2xl overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.4)] group">
              {/* Glow accent — subtle gold edge glow */}
              <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-b from-gold-500/10 via-transparent to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Timer bar container */}
              <div className="relative h-1 bg-white/[0.04] overflow-hidden">
                {/* 5s loading bar at the top — gold gradient with glow */}
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 5, ease: "linear" }}
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-300 shadow-[0_0_8px_rgba(212,175,55,0.4)]"
                />
                {/* Glow overlay on the bar */}
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 5, ease: "linear" }}
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-transparent via-gold-300/20 to-transparent"
                />
              </div>

              {/* Content card */}
              <div className="relative px-5 py-4 flex items-center gap-4">
                {/* Product thumbnail — larger, polished */}
                <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-white/5 ring-1 ring-white/[0.06]">
                  <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
                  <img
                    src="/product-images/KILLER.png"
                    alt="KILLER"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>

                {/* Product info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="text-base font-serif tracking-wider text-white font-medium">KILLER</h4>
                    <span className="px-1.5 py-0.5 text-[8px] tracking-widest uppercase bg-gold-500/15 text-gold-400/80 rounded-full border border-gold-500/20">
                      New
                    </span>
                  </div>
                  <p className="text-[11px] text-white/40 tracking-wider mt-0.5">Premium Fragrance · ₹1,250</p>
                  <div className="flex items-center gap-4 mt-2.5">
                    <Link
                      href="/products/killer"
                      onClick={() => { setShowNotification(false); setNotificationDismissed(true); }}
                      className="text-[10px] tracking-[0.2em] uppercase text-gold-400 hover:text-gold-300 transition-colors flex items-center gap-1.5 group/link"
                    >
                      View Details
                      <svg className="w-2.5 h-2.5 group-hover/link:translate-x-0.5 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </Link>
                    <button
                      onClick={() => {
                        setShowNotification(false);
                        setNotificationDismissed(true);
                      }}
                      className="text-[10px] tracking-[0.2em] uppercase text-white/25 hover:text-white/50 transition-colors"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}