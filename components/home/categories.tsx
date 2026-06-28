"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface Category {
  id: string;
  name: string;
  count: string;
  image: string;
  href: string;
  gridClass: string;
}

const categories: Category[] = [
  {
    id: "men",
    name: "MEN'S APPAREL",
    count: "124 ITEMS",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80",
    href: "#men",
    gridClass: "md:col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto md:h-[500px]"
  },
  {
    id: "women",
    name: "WOMEN'S APPAREL",
    count: "186 ITEMS",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80",
    href: "#women",
    gridClass: "md:col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto md:h-[500px]"
  },
  {
    id: "shoes",
    name: "FOOTWEAR",
    count: "78 ITEMS",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&auto=format&fit=crop&q=80",
    href: "#shoes",
    gridClass: "md:col-span-2 md:col-start-1 aspect-[16/9] md:h-[300px]"
  },
  {
    id: "accessories",
    name: "ACCESSORIES",
    count: "95 ITEMS",
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800&auto=format&fit=crop&q=80",
    href: "#accessories",
    gridClass: "md:col-span-2 md:col-start-3 aspect-[16/9] md:h-[300px]"
  }
];

export function Categories() {
  return (
    <section className="bg-background py-20 font-sans border-b border-border/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-semibold tracking-widest text-blue-600 uppercase">
            Curated Categories
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            SHOP BY COLLECTION
          </h2>
          <div className="w-12 h-1 bg-blue-600 mx-auto rounded" />
          <p className="text-sm text-muted-foreground mt-3">
            Explore our thoughtfully curated collections designed to elevate your personal style narrative.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4 md:grid-rows-3">
          {categories.map((category) => (
            <motion.a
              key={category.id}
              href={category.href}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className={`group relative overflow-hidden rounded-xl border border-border/40 bg-zinc-100 flex flex-col justify-end ${category.gridClass}`}
            >
              {/* Image & Zoom Effect */}
              <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/35 group-hover:bg-black/45 transition-colors duration-300 z-10" />
                <img
                  src={category.image}
                  alt={category.name}
                  className="size-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Text Content Overlay */}
              <div className="relative z-20 p-6 sm:p-8 text-white space-y-1">
                <span className="text-[10px] font-bold text-zinc-300 tracking-wider">
                  {category.count}
                </span>
                <h3 className="text-lg sm:text-xl font-bold tracking-wider">
                  {category.name}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 group-hover:text-blue-300 pt-2 transition-colors">
                  Shop Collection
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
