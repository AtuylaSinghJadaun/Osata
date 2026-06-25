"use client";

import React, { useEffect, useState } from "react";
import { Product, ProductService } from "@/lib/services/ProductService";
import ProductCard from "./ProductCard";
import { motion } from "framer-motion";

interface SimilarProductsProps {
  currentProduct: Product;
}

export default function SimilarProducts({ currentProduct }: SimilarProductsProps) {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    ProductService.getSimilarProducts(currentProduct, 4).then(setProducts);
  }, [currentProduct]);

  if (products.length === 0) return null;

  return (
    <section className="mt-24 pt-16 border-t border-white/8">
      {/* Header */}
      <div className="flex flex-col items-center gap-3 mb-14">
        <span className="text-[10px] tracking-[0.3em] text-gold-500 uppercase">Curated For You</span>
        <h2 className="text-2xl md:text-3xl font-serif tracking-widest text-white uppercase">
          You May Also Like
        </h2>
        <div className="w-12 h-px bg-gold-500/40 mt-1" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p, i) => (
          <motion.div
            key={p.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <ProductCard product={p} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
