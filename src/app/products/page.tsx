"use client";

import React, { Suspense, useEffect, useState, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Product, ProductService } from "@/lib/services/ProductService";
import ProductCard from "@/components/products/ProductCard";
import FilterBar from "@/components/products/FilterBar";
import { Search, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function ProductsContent() {
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState<"ALL" | "FRAGRANCES" | "APPARELS">("ALL");
  const [isLoading, setIsLoading] = useState(true);
  const [localSearch, setLocalSearch] = useState("");
  const searchParams = useSearchParams();
  const router = useRouter();
  const searchQuery = searchParams.get("q") || "";
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync local search from URL on mount/change
  useEffect(() => {
    if (searchQuery) {
      setLocalSearch(searchQuery);
    }
  }, [searchQuery]);

  useEffect(() => {
    setIsLoading(true);
    const fetchProducts = async () => {
      let data: Product[];
      if (category === "ALL") {
        data = await ProductService.getAllProducts();
      } else {
        data = await ProductService.getProductsByCategory(category);
      }

      // Apply search filter if query exists
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        data = data.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        );
      }

      setProducts(data);
      setIsLoading(false);
    };
    fetchProducts();
  }, [category, searchQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = localSearch.trim();
    router.push(`/products${trimmed ? `?q=${encodeURIComponent(trimmed)}` : ""}`);
  };

  const handleClear = () => {
    setLocalSearch("");
    router.push("/products");
  };

  return (
    <div className="min-h-screen bg-background pt-20 pb-32">
      <FilterBar activeCategory={category} setCategory={setCategory} />

      <div className="max-w-screen-2xl mx-auto px-6 pt-6">
        {/* Search box on the products page itself */}
        <form onSubmit={handleSearch} className="relative max-w-md mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
          <input
            ref={inputRef}
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full bg-transparent border border-white/20 rounded-[4px] pl-11 pr-10 py-2.5 text-sm text-white placeholder-white/30 tracking-wider outline-none focus:border-white/50 transition-colors"
          />
          {localSearch && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </form>
      </div>

      {/* Product Grid */}
      <div className="max-w-screen-2xl mx-auto px-6">
        {!isLoading && searchQuery && products.length === 0 && (
          <div className="text-center py-20">
            <p className="text-white/40 font-serif text-2xl tracking-widest">No results for &ldquo;{searchQuery}&rdquo;</p>
            <p className="text-white/20 text-xs tracking-widest mt-4">Try a different search term</p>
          </div>
        )}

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

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white/10 border-t-gold-500 rounded-full animate-spin" />
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}