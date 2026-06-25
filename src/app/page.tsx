"use client";

import ScrollSequenceAnimation from "@/components/home/ScrollSequenceAnimation";
import HorizontalCarousel from "@/components/home/HorizontalCarousel";
import CtaSection from "@/components/home/CtaSection";

export default function Home() {
  return (
    <div className="w-full flex flex-col">
      <ScrollSequenceAnimation
        sequencePath="/scroll-sequences/"
        filenamePattern="ezgif-frame-{index}.png"
        frameCount={112}
      />
      <HorizontalCarousel />
      <CtaSection />
    </div>
  );
}
