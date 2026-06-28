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
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <section id="new-arrivals" className="bg-background py-20 font-sans border-b border-border/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
            Customer Favorites
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            TRENDING PRODUCTS
          </h2>
          <div className="w-12 h-1 bg-blue-600 mx-auto rounded" />
          <p className="text-sm text-muted-foreground mt-3">
            Explore our most popular seasonal fits and accessories, crafted to bring modular versatility to your wardrobe.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4.5 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-200 cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-foreground text-background font-bold shadow-md"
                  : "bg-muted hover:bg-zinc-200 dark:hover:bg-zinc-800 text-foreground"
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
          className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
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
