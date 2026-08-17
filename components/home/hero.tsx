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
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1600&auto=format&fit=crop&q=80",
    subtitle: "NEW COLLECTION / VOL. II",
    title: "THE ART OF SIMPLICITY",
    description: "Curated apparel blending premium minimalism with functional street design. Engineered for absolute comfort.",
    primaryCta: "Shop New Arrivals",
    secondaryCta: "Explore Lookbook",
    primaryLink: "/products?new=true",
    secondaryLink: "/products"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1600&auto=format&fit=crop&q=80",
    subtitle: "EXCLUSIVE LOOKBOOK",
    title: "ELEVATED MODERN UTILITY",
    description: "Discover clean geometric silhouettes, oversized cuts, and technical fabrics tailored for the modern commuter.",
    primaryCta: "Shop Collections",
    secondaryCta: "View Products",
    primaryLink: "/products",
    secondaryLink: "/products"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&auto=format&fit=crop&q=80",
    subtitle: "SARTORIAL HERITAGE",
    title: "REFINED RAW BASICS",
    description: "Crafted from double-twisted organic cotton and premium recycled cashmere. Clean lines only.",
    primaryCta: "Shop Women",
    secondaryCta: "Shop Men",
    primaryLink: "/products?category=women",
    secondaryLink: "/products?category=men"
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
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent z-10" />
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
              <span className="inline-block text-xs md:text-sm font-bold tracking-[0.3em] text-zinc-300">
                {slides[currentSlide].subtitle}
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-tight uppercase font-sans">
                {slides[currentSlide].title}
              </h1>
              <p className="text-xs md:text-sm text-zinc-300 max-w-md leading-relaxed font-light tracking-wider">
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
                  "rounded-full bg-white hover:bg-zinc-200 text-black font-bold text-[10px] h-11 tracking-widest gap-2 px-8 border border-white cursor-pointer flex items-center uppercase transition-all"
                )}
              >
                {slides[currentSlide].primaryCta}
                <ArrowRight className="size-3.5" />
              </a>
              <a
                href={slides[currentSlide].secondaryLink}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "rounded-full border-white/50 text-white hover:bg-white hover:text-black font-bold text-[10px] h-11 tracking-widest px-8 cursor-pointer flex items-center uppercase transition-all"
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
          className="size-10 border border-white/20 hover:border-white text-white rounded-full flex items-center justify-center bg-black/10 hover:bg-white/10 transition-all cursor-pointer"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          onClick={nextSlide}
          className="size-10 border border-white/20 hover:border-white text-white rounded-full flex items-center justify-center bg-black/10 hover:bg-white/10 transition-all cursor-pointer"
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
            className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
              currentSlide === index ? "bg-white w-8" : "bg-white/30 w-2 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
