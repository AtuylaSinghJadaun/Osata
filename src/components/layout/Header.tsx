"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/context/CartContext";
import { useAuth } from "@/lib/context/AuthContext";
import { ShoppingBag, User, Menu, X } from "lucide-react";
import CartDrawer from "@/components/layout/CartDrawer";

export default function Header() {
  const { totalItems } = useCart();
  const { user } = useAuth();
  const [show, setShow] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Always show header on non-homepage routes
    if (pathname !== "/") {
      setShow(true);
      return;
    }

    const heroEl = document.getElementById('hero-section');
    if (!heroEl) {
      setShow(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        // When hero is out of view, show the header
        setShow(!entry.isIntersecting);
      },
      { root: null, threshold: 0 }
    );
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-background/50 backdrop-blur-md border-b border-white/5 transform ${
          show ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
        }`}
      >
        <div className="max-w-screen-2xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Mobile Menu */}
          <button className="md:hidden text-foreground">
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-serif tracking-widest text-gold-500 uppercase font-bold absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0"
          >
            OSATA
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            <Link href="/" className="text-sm tracking-widest uppercase hover:text-gold-500 transition-colors">
              Home
            </Link>
            <Link href="/products" className="text-sm tracking-widest uppercase hover:text-gold-500 transition-colors">
              Collection
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-6">
            <button className="hidden md:flex items-center gap-2 hover:text-gold-500 transition-colors">
              <User className="w-5 h-5" />
              <span className="text-xs uppercase tracking-widest">{user ? user.name : "Sign In"}</span>
            </button>

            <button
              onClick={() => setCartOpen(!cartOpen)}
              className="flex items-center gap-2 hover:text-gold-500 transition-colors relative"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-2 bg-gold-500 text-black text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Cart Drawer */}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}