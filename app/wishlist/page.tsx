"use client";

import React from "react";
import { Heart, ArrowLeft, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ProductCard } from "@/components/product/product-card";
import { useShop, Product } from "@/context/shop-context";
import productsData from "@/data/products.json";

// Import drawer/modal components to ensure state triggers render overlays
import { CartDrawer } from "@/components/cart/cart-drawer";
import { WishlistDrawer } from "@/components/product/wishlist-drawer";
import { QuickViewModal } from "@/components/product/quick-view-modal";
import { AuthModal } from "@/components/layout/auth-modal";

export default function WishlistPage() {
  const { wishlist, addToCart, toggleWishlist } = useShop();

  // Resolve full products in wishlist
  const favoritedProducts = (productsData as Product[]).filter((p) =>
    wishlist.includes(p.id)
  );

  const handleMoveAllToCart = () => {
    if (favoritedProducts.length === 0) return;
    favoritedProducts.forEach((product) => {
      const color = product.colors && product.colors.length > 0 ? product.colors[0].name : undefined;
      const size = product.sizes && product.sizes.length > 0 ? product.sizes[0] : undefined;
      addToCart(product, 1, color, size);
      // Remove from wishlist
      toggleWishlist(product.id);
    });
  };

  return (
    <div className="relative flex flex-col min-h-screen bg-background font-sans">
      <Navbar />

      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-10">
        {/* Back Link */}
        <div className="mb-6">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-foreground uppercase tracking-widest transition-colors"
          >
            <ArrowLeft className="size-4" />
            Back to Shop
          </Link>
        </div>

        {/* Section Header */}
        <div className="border-b border-border/80 pb-6 mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-light tracking-widest text-foreground uppercase">
              My Wishlist
            </h1>
            <p className="text-xs text-muted-foreground mt-1.5 uppercase tracking-wider">
              {wishlist.length === 1 ? "1 style saved" : `${wishlist.length} styles saved`}
            </p>
          </div>

          {favoritedProducts.length > 0 && (
            <button
              onClick={handleMoveAllToCart}
              className="self-start sm:self-center inline-flex items-center gap-2 rounded-full bg-foreground text-background hover:bg-foreground/90 py-2.5 px-6 font-bold text-xs tracking-widest uppercase transition-colors"
            >
              <ShoppingBag className="size-4" />
              Move All to Cart
            </button>
          )}
        </div>

        {/* Wishlist Content */}
        {favoritedProducts.length === 0 ? (
          <div className="text-center py-24 space-y-6">
            <div className="size-20 rounded-full bg-zinc-100 dark:bg-zinc-800 text-foreground flex items-center justify-center border border-border mx-auto">
              <Heart className="size-10 stroke-[1.5]" />
            </div>
            <div className="space-y-2">
              <h2 className="text-sm font-bold tracking-widest text-foreground">YOUR WISHLIST IS EMPTY</h2>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto leading-relaxed uppercase tracking-wider">
                Keep track of designs you love by tapping the heart icon on product cards.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-full bg-foreground text-background hover:bg-foreground/90 py-3 px-8 font-semibold text-xs tracking-wider uppercase transition-all"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {favoritedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      <Footer />

      {/* Slide-out Drawers & Modal Panels */}
      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <AuthModal />
    </div>
  );
}
