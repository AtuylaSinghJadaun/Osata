"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Product, ProductService } from "@/lib/services/ProductService";
import { useCart } from "@/lib/context/CartContext";
import SimilarProducts from "@/components/products/SimilarProducts";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ShieldCheck, Truck, ChevronLeft, Star, Plus, Minus } from "lucide-react";
import Link from "next/link";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"description" | "details">("description");
  const [addedToCart, setAddedToCart] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const { addItem, items, updateQuantity, removeItem } = useCart();

  // Find this product in the cart
  const cartItem = items.find((item) => item.product.slug === slug);
  const isInCart = !!cartItem;
  const cartQuantity = cartItem?.quantity ?? 0;

  useEffect(() => {
    if (slug) {
      setIsLoading(true);
      ProductService.getProductBySlug(slug).then((data) => {
        setProduct(data || null);
        setIsLoading(false);
      });
    }
  }, [slug]);

  const handleAddToCart = () => {
    if (!product) return;
    addItem(product, 1);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  const handleIncrease = () => {
    if (!product) return;
    updateQuantity(slug, cartQuantity + 1);
  };

  const handleDecrease = () => {
    if (!product) return;
    if (cartQuantity <= 1) {
      removeItem(slug);
    } else {
      updateQuantity(slug, cartQuantity - 1);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-6">
          <div className="w-10 h-10 border-2 border-white/10 border-t-gold-500 rounded-full animate-spin" />
          <p className="text-white/30 text-xs tracking-[0.3em] uppercase">Loading</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-6">
        <p className="text-white/40 font-serif text-2xl tracking-widest">Product Not Found</p>
        <Link href="/products" className="text-gold-500 text-xs tracking-widest uppercase border-b border-gold-500/30 pb-1 hover:border-gold-500 transition-colors">
          Back to Collection
        </Link>
      </div>
    );
  }

  const imageSrc = ProductService.getProductImage(product.name);
  const isFragrance = product.category === "FRAGRANCES";
  const abbr = ProductService.getProductAbbr(product.name);
  const gradient = (() => {
    const palettes = [
      "from-[#1a1206] via-[#0d0d0d] to-[#0a0a0a]",
      "from-[#0e1a12] via-[#0d0d0d] to-[#0a0a0a]",
      "from-[#0f0f1a] via-[#0d0d0d] to-[#0a0a0a]",
      "from-[#1a100e] via-[#0d0d0d] to-[#0a0a0a]",
      "from-[#121212] via-[#111] to-[#0a0a0a]",
    ];
    const idx = (abbr.charCodeAt(0) + abbr.charCodeAt(1)) % palettes.length;
    return palettes[idx];
  })();

  return (
    <div className="min-h-screen bg-background">
      {/* Top breadcrumb */}
      <div className="max-w-screen-xl mx-auto px-6 pt-8 pb-0">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 text-white/30 text-xs tracking-widest uppercase"
        >
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-white transition-colors">Collection</Link>
          <span>/</span>
          <span className="text-white/60">{product.name}</span>
        </motion.div>
      </div>

      {/* Main product grid */}
      <div className="max-w-screen-xl mx-auto px-6 pt-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* ── LEFT: Image ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative aspect-[3/4] w-full bg-[#0d0d0d] border border-white/5 overflow-hidden rounded-sm">
              {/* Subtle grid texture */}
              <div
                className="absolute inset-0 opacity-5"
                style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '28px 28px' }}
              />

              {!imgFailed ? (
                <img
                  src={imageSrc}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-contain p-10 drop-shadow-2xl"
                  onError={() => setImgFailed(true)}
                />
              ) : (
                /* ── Aesthetic Fallback (same as ProductCard) ── */
                <div className={`w-full h-full bg-gradient-to-br ${gradient} flex flex-col items-center justify-center gap-3`}>
                  {/* Subtle dot grid texture */}
                  <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "22px 22px" }}
                  />
                  {/* Corner lines — top left */}
                  <div className="absolute top-5 left-5 w-6 h-6 border-t border-l border-gold-500/30" />
                  {/* Corner lines — bottom right */}
                  <div className="absolute bottom-5 right-5 w-6 h-6 border-b border-r border-gold-500/30" />

                  {/* The two-letter monogram */}
                  <span className="relative z-10 font-serif text-5xl tracking-widest text-white/80 select-none">
                    {abbr}
                  </span>
                  {/* Thin gold rule */}
                  <div className="relative z-10 w-8 h-px bg-gold-500/50" />
                  {/* Category micro-label */}
                  <span className="relative z-10 text-[9px] tracking-[0.35em] text-white/25 uppercase">
                    {product.category === "FRAGRANCES" ? "Fragrance" : "Article"}
                  </span>
                </div>
              )}

              {/* Gold shimmer gradient */}
              <div className="absolute inset-0 bg-gradient-to-tr from-gold-500/5 via-transparent to-transparent pointer-events-none" />

              {/* Discount badge */}
              <div className="absolute top-5 left-5 bg-gold-500 text-black text-[10px] font-bold tracking-widest px-3 py-1 uppercase">
                {product.discount}
              </div>
            </div>

            {/* Thumbnails row (Phase 1 — same image simulating multiple angles) */}
            <div className="mt-4 flex gap-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className={`w-16 h-20 bg-[#0d0d0d] border overflow-hidden rounded-sm cursor-pointer transition-colors ${i === 0 ? 'border-gold-500' : 'border-white/10 hover:border-white/30'}`}
                >
                  {!imgFailed ? (
                    <img src={imageSrc} alt={product.name} className="w-full h-full object-contain p-2 opacity-70" onError={() => setImgFailed(true)} />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="font-serif text-lg tracking-widest text-white/40">{abbr}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── RIGHT: Info ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="flex flex-col gap-7"
          >
            {/* Category tag */}
            <div className="flex items-center gap-3">
              <span className="text-[10px] tracking-[0.25em] text-gold-500 uppercase border border-gold-500/30 px-3 py-1">
                {product.category}
              </span>
              {isFragrance && (
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(s => <Star key={s} className="w-3 h-3 fill-gold-500 text-gold-500" />)}
                  <span className="text-white/30 text-xs ml-1">(128)</span>
                </div>
              )}
            </div>

            {/* Name */}
            <div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif tracking-widest text-white uppercase leading-tight mb-4">
                {product.name}
              </h1>
              <div className="flex items-baseline gap-4">
                <span className="text-3xl font-light tracking-wider text-gold-500">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
                <span className="text-base text-white/30 line-through tracking-widest">
                  ₹{product.originalPrice.toLocaleString("en-IN")}
                </span>
                <span className="text-xs text-emerald-400 tracking-widest uppercase">Save {product.discount}</span>
              </div>
            </div>

            {/* Description / Details Tabs */}
            <div>
              <div className="flex gap-6 border-b border-white/10 mb-5">
                {(["description", "details"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3 text-xs tracking-[0.2em] uppercase transition-all duration-300 relative ${activeTab === tab ? 'text-white' : 'text-white/30 hover:text-white/60'}`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-px bg-gold-500" />
                    )}
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  {activeTab === "description" ? (
                    <p className="text-white/60 text-sm leading-relaxed tracking-wide">
                      {product.description || "An exclusive piece from the Osata Collection. Crafted with the finest ingredients and designed for those who appreciate true luxury. A signature experience, bottled."}
                    </p>
                  ) : (
                    <ul className="text-white/60 text-sm leading-loose tracking-wide space-y-2">
                      <li className="flex justify-between border-b border-white/5 pb-2"><span className="text-white/30 uppercase text-xs tracking-widest">Category</span><span>{product.category}</span></li>
                      {isFragrance && <>
                        <li className="flex justify-between border-b border-white/5 pb-2"><span className="text-white/30 uppercase text-xs tracking-widest">Volume</span><span>50 ML</span></li>
                        <li className="flex justify-between border-b border-white/5 pb-2"><span className="text-white/30 uppercase text-xs tracking-widest">Type</span><span>Eau de Parfum</span></li>
                        <li className="flex justify-between border-b border-white/5 pb-2"><span className="text-white/30 uppercase text-xs tracking-widest">Gender</span><span>Unisex</span></li>
                      </>}
                      <li className="flex justify-between pb-2"><span className="text-white/30 uppercase text-xs tracking-widest">Brand</span><span>OSATA</span></li>
                    </ul>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Quantity — only shown after item is in cart */}
            <AnimatePresence>
              {isInCart && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex items-center gap-6 overflow-hidden"
                >
                  <span className="text-xs tracking-[0.2em] text-white/40 uppercase">Quantity</span>
                  <div className="flex items-center border border-white/15 rounded-sm">
                    <button onClick={handleDecrease} className="px-4 py-3 text-white/50 hover:text-white transition-colors">
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-8 text-center text-sm text-white font-light">{cartQuantity}</span>
                    <button onClick={handleIncrease} className="px-4 py-3 text-white/50 hover:text-white transition-colors">
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* CTAs */}
            <div className="flex flex-col gap-3">
              <motion.button
                onClick={handleAddToCart}
                whileTap={{ scale: 0.97 }}
                className="relative w-full py-4 border border-gold-500 text-xs tracking-[0.25em] uppercase font-semibold overflow-hidden group"
              >
                <span className="absolute inset-0 bg-gold-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                <span className="relative transition-colors duration-300 group-hover:text-black">
                  {addedToCart ? "✓ Added to Cart" : isInCart ? "Add Another" : "Add to Cart"}
                </span>
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.97 }}
                className="w-full py-4 bg-white text-black text-xs tracking-[0.25em] uppercase font-semibold hover:bg-white/90 transition-colors"
              >
                Buy It Now
              </motion.button>
            </div>

            {/* Perks */}
            <div className="grid grid-cols-3 gap-4 py-5 border-y border-white/8">
              {[
                { Icon: Truck, label: "Free Shipping" },
                { Icon: ShieldCheck, label: "7 Day Returns" },
                { Icon: MapPin, label: "COD Available" },
              ].map(({ Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2 text-center">
                  <Icon className="w-5 h-5 text-gold-500" />
                  <span className="text-[10px] tracking-widest text-white/40 uppercase">{label}</span>
                </div>
              ))}
            </div>

            {/* Pincode checker */}
            <div className="flex flex-col gap-3">
              <span className="text-xs tracking-[0.2em] text-white/40 uppercase">Check Delivery</span>
              <div className="flex items-center border-b border-white/15 pb-3">
                <input
                  type="text"
                  placeholder="Enter Pincode"
                  maxLength={6}
                  className="flex-1 bg-transparent outline-none text-sm text-white placeholder-white/20 tracking-widest"
                />
                <button className="text-[10px] tracking-[0.2em] text-gold-500 uppercase hover:text-gold-400 transition-colors">Check</button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Similar Products */}
        <SimilarProducts currentProduct={product} />
      </div>
    </div>
  );
}