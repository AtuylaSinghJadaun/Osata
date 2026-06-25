"use client";

import React from "react";
import { useCart } from "@/lib/context/CartContext";
import { ProductService } from "@/lib/services/ProductService";
import { X, ShoppingBag, Minus, Plus, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, totalItems, totalPrice, removeItem, updateQuantity, clearCart } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="relative w-full sm:w-[420px] h-full bg-[#0a0a0a] border-l border-white/[0.06] flex flex-col"
          >
            {/* ── Header ── */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-white/[0.06]">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-4 h-4 text-gold-500" />
                <h2 className="text-sm tracking-[0.2em] uppercase text-white font-medium">
                  Cart
                </h2>
                {totalItems > 0 && (
                  <span className="text-[10px] tracking-[0.15em] text-white/30">
                    ({totalItems})
                  </span>
                )}
              </div>
              <button
                onClick={onClose}
                className="text-white/30 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* ── Content ── */}
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 text-white/20 px-8">
                <ShoppingBag className="w-10 h-10 stroke-[1]" />
                <p className="text-xs tracking-[0.2em] uppercase">Your cart is empty</p>
              </div>
            ) : (
              <>
                {/* Items */}
                <div className="flex-1 overflow-y-auto px-8 py-6 space-y-0 divide-y divide-white/[0.04]">
                  {items.map((item) => (
                    <motion.div
                      key={item.product.slug}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex gap-5 py-5 first:pt-0"
                    >
                      {/* Image */}
                      <div className="shrink-0 w-[72px] h-[96px] bg-[#0d0d0d] border border-white/[0.06] overflow-hidden">
                        <img
                          src={ProductService.getProductImage(item.product.name)}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                        />
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <h3 className="text-sm text-white/90 font-serif tracking-wide leading-snug">
                            {item.product.name}
                          </h3>
                          <p className="text-[10px] text-white/30 tracking-[0.15em] uppercase mt-1">
                            {item.product.category}
                          </p>
                        </div>

                        <div className="flex items-end justify-between">
                          <span className="text-sm font-light tracking-wider text-gold-500">
                            ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                          </span>

                          {/* Quantity controls */}
                          <div className="flex items-center border border-white/[0.08]">
                            <button
                              onClick={() =>
                                updateQuantity(item.product.slug, item.quantity - 1)
                              }
                              className="w-8 h-8 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/[0.04] transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center text-xs text-white/80 font-light tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.product.slug, item.quantity + 1)
                              }
                              className="w-8 h-8 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/[0.04] transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeItem(item.product.slug)}
                            className="text-white/15 hover:text-red-400 transition-colors ml-2"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* ── Footer ── */}
                <div className="border-t border-white/[0.06] px-8 py-6 space-y-5">
                  {/* Summary lines */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs tracking-[0.15em] uppercase">
                      <span className="text-white/30">Subtotal</span>
                      <span className="text-white/60 font-light">
                        ₹{totalPrice.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs tracking-[0.15em] uppercase">
                      <span className="text-white/30">Shipping</span>
                      <span className="text-white/30">—</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-baseline pt-3 border-t border-white/[0.06]">
                    <span className="text-xs tracking-[0.2em] uppercase text-white/50 font-medium">
                      Total
                    </span>
                    <span className="text-lg font-light tracking-wider text-white">
                      ₹{totalPrice.toLocaleString("en-IN")}
                    </span>
                  </div>

                  {/* Checkout — matches the "Add to Cart" button style from product page */}
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    className="relative w-full py-4 border border-gold-500 text-xs tracking-[0.25em] uppercase font-semibold overflow-hidden group"
                  >
                    <span className="absolute inset-0 bg-gold-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                    <span className="relative transition-colors duration-300 group-hover:text-black text-gold-500">
                      Checkout
                    </span>
                  </motion.button>

                  <button
                    onClick={clearCart}
                    className="w-full text-[10px] tracking-[0.2em] uppercase text-white/20 hover:text-white/40 transition-colors"
                  >
                    Clear Cart
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}