"use client";

import React from "react";
import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/home/hero";
import { Categories } from "@/components/home/categories";
import { Trending } from "@/components/home/trending";
import { Features } from "@/components/home/features";
import { Newsletter } from "@/components/home/newsletter";
import { Footer } from "@/components/layout/footer";

// Drawers & Modals
import { CartDrawer } from "@/components/cart/cart-drawer";
import { WishlistDrawer } from "@/components/product/wishlist-drawer";
import { QuickViewModal } from "@/components/product/quick-view-modal";
import { AuthModal } from "@/components/layout/auth-modal";

export default function Home() {
  return (
    <div className="relative flex flex-col min-h-screen">
      {/* Sticky Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1">
        {/* Full-width Luxury Hero */}
        <Hero />

        {/* Categories Section */}
        <div id="women" className="scroll-mt-16" />
        <div id="men" className="scroll-mt-16" />
        <div id="shoes" className="scroll-mt-16" />
        <div id="accessories" className="scroll-mt-16" />
        <Categories />

        {/* Trending Products Catalog */}
        <Trending />

        {/* Features Highlights */}
        <Features />

        {/* Newsletter Signup */}
        <Newsletter />
      </main>

      {/* Footer */}
      <Footer />

      {/* Slide-out Drawers & Modal Panels */}
      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <AuthModal />
    </div>
  );
}
