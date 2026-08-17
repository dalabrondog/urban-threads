"use client";

import React, { useState } from "react";
import { ProductCard } from "../product/product-card";
import { Product } from "@/context/shop-context";
import { motion, AnimatePresence } from "framer-motion";
import productsData from "@/data/products.json";

export function Trending() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Products" },
    { id: "men", name: "Men" },
    { id: "women", name: "Women" },
    { id: "shoes", name: "Shoes" },
    { id: "accessories", name: "Accessories" },
  ];

  const filteredProducts =
    activeCategory === "all"
      ? (productsData as Product[])
      : (productsData as Product[]).filter((p) => p.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <section id="new-arrivals" className="bg-background py-24 font-sans border-b border-border/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
          <span className="text-[10px] font-bold tracking-[0.25em] text-zinc-400 dark:text-zinc-500 uppercase block">
            Customer Favorites
          </span>
          <h2 className="text-2xl sm:text-3xl font-light tracking-widest text-foreground uppercase">
            TRENDING PRODUCTS
          </h2>
          <div className="w-8 h-px bg-zinc-300 dark:bg-zinc-700 mx-auto" />
          <p className="text-xs text-muted-foreground mt-3 uppercase tracking-wider font-light leading-relaxed">
            Explore our most popular seasonal fits and accessories, crafted to bring modular versatility to your wardrobe.
          </p>
        </div>

        {/* Minimalist Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mb-12 border-b border-border/40 pb-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`pb-2 text-[10px] font-semibold uppercase tracking-widest transition-all duration-200 cursor-pointer border-b-2 ${
                activeCategory === cat.id
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <motion.div
          layout
          variants={containerVariants}
          initial="hidden"
          animate="show"
          key={activeCategory} // forces re-animation when category changes
          className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                key={product.id}
                variants={itemVariants}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
