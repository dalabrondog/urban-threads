"use client";

import React from "react";
import { Truck, RotateCcw, ShieldCheck, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

interface Feature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: Truck,
    title: "COMPLIMENTARY SHIPPING",
    description: "Standard shipping is free for all orders over $250. Express options available.",
  },
  {
    icon: RotateCcw,
    title: "EFFORTLESS RETURNS",
    description: "Return or exchange unworn items within 30 days. Pre-printed shipping labels included.",
  },
  {
    icon: ShieldCheck,
    title: "SECURE END-TO-END CHECKOUT",
    description: "256-bit SSL encrypted transactions supporting all major cards and digital wallets.",
  },
  {
    icon: Sparkles,
    title: "PREMIUM CRAFTSMANSHIP",
    description: "Every item is designed in New York and stitched from ethically-sourced top-grade fabrics.",
  },
];

export function Features() {
  return (
    <section className="bg-zinc-50 dark:bg-zinc-950/40 py-20 font-sans border-b border-border/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Grid Layout */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group flex flex-col items-center text-center p-6 bg-background dark:bg-background border border-border/50 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-md rounded-xl transition-all duration-300"
              >
                {/* Icon Circle */}
                <div className="size-12 rounded-full bg-blue-600/5 dark:bg-blue-600/10 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 mb-5">
                  <Icon className="size-5 transition-transform duration-300 group-hover:scale-110" />
                </div>

                {/* Title */}
                <h3 className="text-xs font-bold tracking-widest text-foreground uppercase mb-2">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-muted-foreground leading-relaxed max-w-xs font-light">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
