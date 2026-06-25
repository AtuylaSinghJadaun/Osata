"use client";

import React, { useEffect, useState } from "react";
import { Product, ProductService } from "@/lib/services/ProductService";
import ProductCard from "@/components/products/ProductCard";
import FilterBar from "@/components/products/FilterBar";
import { motion, AnimatePresence } from "framer-motion";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState<"ALL" | "FRAGRANCES" | "APPARELS">("ALL");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const fetchProducts = async () => {
      let data: Product[];
      if (category === "ALL") {
        data = await ProductService.getAllProducts();
      } else {
        data = await ProductService.getProductsByCategory(category);
      }
      setProducts(data);
      setIsLoading(false);
    };
    fetchProducts();
  }, [category]);

  return (
    <div className="min-h-screen bg-background pb-32">
      <FilterBar activeCategory={category} setCategory={setCategory} />

      {/* Product Grid */}
      <div className="max-w-screen-2xl mx-auto px-6 pt-10">
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {!isLoading && products.map((product) => (
              <motion.div
                key={product.slug}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, type: "spring", bounce: 0.2 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {isLoading && (
          <div className="w-full flex justify-center py-32">
            <div className="w-8 h-8 border-2 border-white/10 border-t-gold-500 rounded-full animate-spin"></div>
          </div>
        )}
      </div>
    </div>
  );
}
