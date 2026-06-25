"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCart } from "@/lib/context/CartContext";
import { useAuth } from "@/lib/context/AuthContext";
import { ShoppingBag, User, Menu, X, Search } from "lucide-react";
import CartDrawer from "@/components/layout/CartDrawer";

function SearchBar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  // Sync search query from URL when on /products page
  useEffect(() => {
    const q = searchParams.get("q");
    if (q) {
      setSearchQuery(q);
    }
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    router.push(`/products?q=${encodeURIComponent(trimmed)}`);
  };

  const handleClear = () => {
    setSearchQuery("");
    router.push("/products");
  };

  return (
    <form onSubmit={handleSearch} className="relative hidden md:block">
      <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="Search products..."
        className="w-48 lg:w-56 bg-transparent border-0 border-b border-white/20 pl-6 pr-8 py-1.5 text-xs text-white placeholder-white/30 tracking-wider outline-none transition-all duration-300"
        style={{
          borderBottomWidth: focused ? "2px" : "1px",
          borderImage: focused ? "linear-gradient(to right, rgba(212,175,55,0.8), rgba(255,255,255,0.4)) 1" : undefined,
          borderColor: focused ? undefined : "rgba(255,255,255,0.2)",
        }}
      />
      {searchQuery && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-0 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </form>
  );
}

export default function Header() {
  const { totalItems } = useCart();
  const { user } = useAuth();
  const [show, setShow] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Close mobile menu on route change
    setMobileMenuOpen(false);
  }, [pathname]);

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
          <button
            className="md:hidden text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Logo - Brand Image */}
          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0"
          >
            <img
              src="/brand/logo.png"
              alt="Osata"
              className="h-8 md:h-10 w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav — exactly centered */}
          <nav className="hidden md:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
            <Link href="/" className="text-sm tracking-widest uppercase hover:text-gold-500 transition-colors">
              Home
            </Link>
            <Link href="/products" className="text-sm tracking-widest uppercase hover:text-gold-500 transition-colors">
              Collection
            </Link>
          </nav>

          {/* Actions + Search */}
          <div className="flex items-center gap-6">
            <Suspense fallback={null}>
              <SearchBar />
            </Suspense>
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

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/5 bg-background/95 backdrop-blur-md">
            <div className="px-6 py-6 flex flex-col gap-6">
              <Link
                href="/"
                className="text-sm tracking-widest uppercase hover:text-gold-500 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/products"
                className="text-sm tracking-widest uppercase hover:text-gold-500 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Collection
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Cart Drawer */}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}