"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-surface-light text-foreground pt-24 pb-8 px-6 border-t border-white/5">
      <div className="max-w-screen-2xl mx-auto">
        {/* Top row: Brand */}
        <div className="text-center mb-24">
          <h2 className="text-6xl md:text-8xl font-serif tracking-widest text-white/90">
            OSATA
          </h2>
        </div>

        {/* Middle block */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24 text-sm font-sans tracking-widest uppercase">
          {/* Nav */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="text-white/50 hover:text-white transition-colors relative group w-fit">
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/products" className="text-white/50 hover:text-white transition-colors relative group w-fit">
              Collection
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="#" className="text-white/50 hover:text-white transition-colors relative group w-fit">
              Our Story
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </div>

          {/* Social */}
          <div className="flex flex-col gap-4">
            <a href="#" className="text-white/50 hover:text-white transition-colors relative group w-fit">
              Instagram
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="text-white/50 hover:text-white transition-colors relative group w-fit">
              Facebook
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-4">
            <Link href="#" className="text-white/50 hover:text-white transition-colors relative group w-fit">
              Privacy Policy
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="#" className="text-white/50 hover:text-white transition-colors relative group w-fit">
              Terms
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="#" className="text-white/50 hover:text-white transition-colors relative group w-fit">
              Returns
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-4">
            <label htmlFor="newsletter" className="text-white/50 normal-case tracking-normal">
              Enter the world of Osata
            </label>
            <div className="relative border-b border-white/20 pb-2 flex items-center">
              <input 
                type="email" 
                id="newsletter" 
                placeholder="Email Address" 
                className="bg-transparent outline-none text-white w-full placeholder:text-white/30 lowercase tracking-normal"
              />
              <button aria-label="Submit Newsletter">
                <ArrowRight className="w-4 h-4 text-white/50 hover:text-white transition-colors" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/30 tracking-widest uppercase">
          <p>© {new Date().getFullYear()} OSATA. ALL RIGHTS RESERVED.</p>
          <div className="mt-4 md:mt-0">
            <span>INR (₹)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
