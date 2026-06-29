"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function CtaSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect(); // Only trigger once
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="h-screen w-full flex items-center justify-center bg-background relative overflow-hidden">
      {/* Abstract blurred background elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute top-1/2 left-1/4 w-96 h-96 bg-gold-600/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 mix-blend-screen pointer-events-none"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
        className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-white/5 rounded-full blur-[100px] pointer-events-none"
      />

      <Link
        href="/products"
        className="group relative flex flex-col items-center gap-6"
      >
        <motion.span
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          className="text-4xl md:text-7xl lg:text-8xl font-serif tracking-widest text-white uppercase text-center max-w-4xl leading-tight transition-transform duration-700 group-hover:scale-105"
        >
          Show All <br/> Products
        </motion.span>
        
        {/* Animated pill button — slides up on scroll into view, hover effects preserved */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
          className="flex items-center gap-4 px-8 py-4 rounded-full border border-white/20 relative overflow-hidden transition-all duration-500 group-hover:border-gold-500 group-hover:shadow-[0_0_30px_rgba(212,175,55,0.2)]"
        >
          {/* Fill sweep on hover */}
          <div className="absolute inset-0 bg-gold-500 translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0"></div>
          
          <span className="relative z-10 text-xs tracking-[0.2em] uppercase text-white group-hover:text-black font-semibold transition-colors duration-500">
            Explore Collection
          </span>
          <ArrowRight className="w-4 h-4 relative z-10 text-white group-hover:text-black transition-colors duration-500 group-hover:translate-x-1" />
        </motion.div>
      </Link>
    </section>
  );
}