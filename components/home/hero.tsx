"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Slide {
  id: number;
  image: string;
  subtitle: string;
  title: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  primaryLink: string;
  secondaryLink: string;
}

const slides: Slide[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&auto=format&fit=crop&q=80",
    subtitle: "NEW IN: VOL. II",
    title: "THE ART OF SIMPLICITY",
    description: "Curated apparel blending premium minimalism with functional street design. Engineered for absolute comfort.",
    primaryCta: "Shop New Arrivals",
    secondaryCta: "Explore Lookbook",
    primaryLink: "#new-arrivals",
    secondaryLink: "#"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&auto=format&fit=crop&q=80",
    subtitle: "EXCLUSIVE DROP",
    title: "ELEVATED MODERN UTILITY",
    description: "Discover clean geometric silhouettes, oversized cuts, and technical fabrics tailored for the modern commuter.",
    primaryCta: "Shop Collection",
    secondaryCta: "Watch Campaign",
    primaryLink: "#sale",
    secondaryLink: "#"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=1600&auto=format&fit=crop&q=80",
    subtitle: "SARTORIAL HERITAGE",
    title: "REFINED RAW BASICS",
    description: "Crafted from double-twisted organic cotton and premium recycled cashmere. Clean lines only.",
    primaryCta: "Shop Women",
    secondaryCta: "Shop Men",
    primaryLink: "#women",
    secondaryLink: "#men"
  }
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative w-full h-[85vh] min-h-[500px] max-h-[900px] overflow-hidden bg-zinc-950 font-sans">
      {/* Slide Images */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="relative size-full"
          >
            {/* Dark Mask for Text Contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent z-10" />
            <img
              src={slides[currentSlide].image}
              alt={slides[currentSlide].title}
              className="size-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Content Overlays */}
      <div className="relative z-20 mx-auto max-w-7xl h-full px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-2xl text-left text-white space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ y: 25, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -25, opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4"
            >
              <span className="inline-block text-xs md:text-sm font-bold tracking-widest text-blue-500">
                {slides[currentSlide].subtitle}
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                {slides[currentSlide].title}
              </h1>
              <p className="text-sm md:text-base text-zinc-300 max-w-lg leading-relaxed font-light">
                {slides[currentSlide].description}
              </p>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -15, opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <a
                href={slides[currentSlide].primaryLink}
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs h-11 tracking-wider gap-2 px-6 shadow-lg border border-blue-600 cursor-pointer flex items-center"
                )}
              >
                {slides[currentSlide].primaryCta}
                <ArrowRight className="size-4" />
              </a>
              <a
                href={slides[currentSlide].secondaryLink}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "rounded-full border-white/40 text-white hover:bg-white/10 font-medium text-xs h-11 tracking-wider px-6 cursor-pointer flex items-center"
                )}
              >
                {slides[currentSlide].secondaryCta}
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Manual Control Arrows */}
      <div className="absolute bottom-6 right-6 z-20 hidden sm:flex items-center gap-3">
        <button
          onClick={prevSlide}
          className="size-10 border border-white/20 hover:border-white text-white rounded-full flex items-center justify-center bg-black/10 hover:bg-black/40 transition-colors"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          onClick={nextSlide}
          className="size-10 border border-white/20 hover:border-white text-white rounded-full flex items-center justify-center bg-black/10 hover:bg-black/40 transition-colors"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-6 z-20 flex items-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setCurrentSlide(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              currentSlide === index ? "bg-blue-600 w-8" : "bg-white/40 w-2 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
