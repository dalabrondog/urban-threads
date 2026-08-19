"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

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
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&auto=format&fit=crop&q=80",
    href: "/products?category=men",
    gridClass: "md:col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto md:h-[500px]"
  },
  {
    id: "women",
    name: "WOMEN'S APPAREL",
    count: "186 ITEMS",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop&q=80",
    href: "/products?category=women",
    gridClass: "md:col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto md:h-[500px]"
  },
  {
    id: "shoes",
    name: "FOOTWEAR",
    count: "78 ITEMS",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&auto=format&fit=crop&q=80",
    href: "/products?category=shoes",
    gridClass: "md:col-span-2 md:col-start-1 aspect-[16/9] md:h-[300px]"
  },
  {
    id: "accessories",
    name: "ACCESSORIES",
    count: "95 ITEMS",
    image: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?w=800&auto=format&fit=crop&q=80",
    href: "/products?category=accessories",
    gridClass: "md:col-span-2 md:col-start-3 aspect-[16/9] md:h-[300px]"
  }
];

export function Categories() {
  return (
    <section className="bg-background py-24 font-sans border-b border-border/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <span className="text-[10px] font-bold tracking-[0.25em] text-zinc-400 dark:text-zinc-500 uppercase block">
            Curated Categories
          </span>
          <h2 className="text-2xl sm:text-3xl font-light tracking-widest text-foreground uppercase">
            SHOP BY COLLECTION
          </h2>
          <div className="w-8 h-px bg-zinc-300 dark:bg-zinc-700 mx-auto" />
          <p className="text-xs text-muted-foreground mt-3 uppercase tracking-wider font-light leading-relaxed">
            Explore our thoughtfully curated collections designed to elevate your personal style narrative.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4 md:grid-rows-3">
          {categories.map((category) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className={`group relative overflow-hidden rounded-xl border border-border/40 bg-zinc-100 dark:bg-zinc-900 flex flex-col justify-end ${category.gridClass}`}
            >
              {/* Image & Zoom Effect */}
              <Link href={category.href} className="absolute inset-0 z-0 cursor-pointer">
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/45 transition-colors duration-300 z-10" />
                <img
                  src={category.image}
                  alt={category.name}
                  className="size-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </Link>

              {/* Text Content Overlay */}
              <div className="relative z-20 p-6 sm:p-8 text-white space-y-1 pointer-events-none">
                <span className="text-[9px] font-bold text-zinc-300 tracking-wider">
                  {category.count}
                </span>
                <h3 className="text-base sm:text-lg font-light tracking-widest uppercase">
                  {category.name}
                </h3>
                <Link
                  href={category.href}
                  className="pointer-events-auto inline-flex items-center gap-1.5 text-[10px] font-bold text-zinc-300 hover:text-white uppercase tracking-widest pt-2 transition-colors"
                >
                  Shop Collection
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
