
"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import ScrollSequenceAnimation from "@/components/home/ScrollSequenceAnimation";
import HorizontalCarousel from "@/components/home/HorizontalCarousel";
import CtaSection from "@/components/home/CtaSection";
import LoadingScreen from "@/components/home/LoadingScreen";

export default function Home() {
  const [imagesReady, setImagesReady] = useState(false);

  const handleImagesLoaded = useCallback(() => {
    setImagesReady(true);
  }, []);

  return (
    <>
      {/* Loading screen — visible until hero images are fully loaded */}
      <AnimatePresence>
        {!imagesReady && <LoadingScreen />}
      </AnimatePresence>

      {/* Site content — hidden until loading finishes, then fades in */}
      <div
        className={`w-full flex flex-col transition-opacity duration-1000 ease-out ${imagesReady ? 'opacity-100' : 'opacity-0'}`}
      >
        <ScrollSequenceAnimation
          sequencePath="/scroll-sequences/"
          filenamePattern="ezgif-frame-{index}.png"
          frameCount={112}
          onLoaded={handleImagesLoaded}
        />
        <HorizontalCarousel />
        <CtaSection />
      </div>
    </>
  );
}