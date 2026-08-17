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
    description: "Standard shipping is free for all orders over ₹4,999. Express delivery options available.",
  },
  {
    icon: RotateCcw,
    title: "EFFORTLESS RETURNS",
    description: "Return or exchange unworn items within 30 days. Pre-printed shipping labels included.",
  },
  {
    icon: ShieldCheck,
    title: "SECURE SSL CHECKOUT",
    description: "256-bit SSL encrypted transactions supporting all UPI, card networks, and local payment methods.",
  },
  {
    icon: Sparkles,
    title: "PREMIUM CRAFTSMANSHIP",
    description: "Every item is designed with custom geometry and stitched from ethically-sourced top-grade fabrics.",
  },
];

export function Features() {
  return (
    <section className="bg-zinc-50/50 dark:bg-zinc-950/20 py-24 font-sans border-b border-border/40">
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
                className="group flex flex-col items-center text-center p-6 bg-background dark:bg-background/40 border border-border/60 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-sm rounded-xl transition-all duration-300"
              >
                {/* Icon Circle */}
                <div className="size-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-foreground group-hover:bg-foreground group-hover:text-background transition-all duration-300 mb-5 border border-border/40">
                  <Icon className="size-5 transition-transform duration-300 group-hover:scale-110" />
                </div>

                {/* Title */}
                <h3 className="text-[10px] font-bold tracking-widest text-foreground uppercase mb-2">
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
