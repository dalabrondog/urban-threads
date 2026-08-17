"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, ShoppingBag, Eye, Star } from "lucide-react";
import { useShop, Product } from "@/context/shop-context";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, wishlist, toggleWishlist, setQuickViewProduct, setQuickViewOpen } = useShop();
  const [hovered, setHovered] = useState(false);
  const router = useRouter();

  const isFavorited = wishlist.includes(product.id);
  const discountPrice = product.discountPrice;
  const hasDiscount = product.isSale && discountPrice;

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuickViewProduct(product);
    setQuickViewOpen(true);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Default to first size and color if available
    const color = product.colors && product.colors.length > 0 ? product.colors[0].name : undefined;
    const size = product.sizes && product.sizes.length > 0 ? product.sizes[0] : undefined;
    addToCart(product, 1, color, size);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleCardClick = () => {
    router.push(`/products/${product.id}`);
  };

  return (
    <div
      id={product.id}
      onClick={handleCardClick}
      className="group relative flex flex-col overflow-hidden bg-background border border-border/60 hover:border-zinc-400 dark:hover:border-zinc-600 rounded-xl transition-all duration-300 shadow-sm hover:shadow-md font-sans cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Product Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
        <img
          src={hovered && product.imageAlt ? product.imageAlt : product.image}
          alt={product.name}
          className="size-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Product Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.tag && (
            <span className="bg-zinc-900 text-white dark:bg-white dark:text-black text-[9px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded shadow-sm">
              {product.tag}
            </span>
          )}
          {hasDiscount && (
            <span className="bg-destructive text-white text-[9px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded shadow-sm">
              Sale
            </span>
          )}
          {(product.id === "p1" || product.id === "p8") && (
            <span className="bg-amber-700 text-white text-[9px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded shadow-sm animate-pulse">
              Limited Stock
            </span>
          )}
        </div>

        {/* Wishlist Button Overlay */}
        <button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 z-10 p-2 rounded-full border shadow-sm backdrop-blur-md transition-all duration-200 cursor-pointer ${
            isFavorited
              ? "bg-zinc-900 border-zinc-900 text-white dark:bg-white dark:border-white dark:text-black"
              : "bg-background/80 border-border text-foreground hover:bg-background"
          }`}
        >
          <Heart className={`size-4 ${isFavorited ? "fill-current" : ""}`} />
          <span className="sr-only">Add to wishlist</span>
        </button>

        {/* Hover Action Overlay */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
          {/* Quick View Button */}
          <button
            onClick={handleQuickView}
            className="p-2.5 bg-background text-foreground hover:text-zinc-600 rounded-full border border-border shadow-md hover:scale-110 transition-all duration-250 cursor-pointer"
            title="Quick View"
          >
            <Eye className="size-4" />
          </button>

          {/* Quick Add To Cart Button */}
          <button
            onClick={handleAddToCart}
            className="p-2.5 bg-background text-foreground hover:text-zinc-600 rounded-full border border-border shadow-md hover:scale-110 transition-all duration-250 cursor-pointer"
            title="Quick Add to Cart"
          >
            <ShoppingBag className="size-4" />
          </button>
        </div>
      </div>

      {/* Details Container */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex-1">
          {/* Category */}
          <span className="text-[9px] font-bold text-zinc-400 dark:text-zinc-500 tracking-[0.15em] uppercase block">
            {product.category}
          </span>

          {/* Name */}
          <h3 className="mt-1 text-xs font-semibold uppercase tracking-wider text-foreground line-clamp-1 group-hover:text-zinc-600 transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="mt-1.5 flex items-center gap-1">
            <div className="flex items-center text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`size-3 ${
                    i < Math.floor(product.rating)
                      ? "fill-current"
                      : "stroke-current text-zinc-300 dark:text-zinc-700"
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] text-muted-foreground">({product.reviewsCount})</span>
          </div>
        </div>

        {/* Price & Primary CTA */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            {hasDiscount ? (
              <>
                <span className="text-sm font-bold text-foreground">
                  ₹{discountPrice}
                </span>
                <span className="text-xs line-through text-muted-foreground">
                  ₹{product.price}
                </span>
                <span className="text-[9px] font-bold text-green-600 dark:text-green-400 bg-green-500/10 px-1.5 py-0.5 rounded border border-green-500/10">
                  {Math.round(((product.price - discountPrice) / product.price) * 100)}% OFF
                </span>
              </>
            ) : (
              <span className="text-sm font-bold text-foreground">
                ₹{product.price}
              </span>
            )}
          </div>

          <Button
            onClick={handleAddToCart}
            variant="ghost"
            size="icon-sm"
            className="rounded-full border border-border hover:border-foreground hover:bg-foreground hover:text-background text-foreground cursor-pointer"
          >
            <ShoppingBag className="size-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
