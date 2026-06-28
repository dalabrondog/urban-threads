"use client";

import React, { useState, useEffect } from "react";
import { X, Star, Plus, Minus, ShoppingBag, Heart } from "lucide-react";
import { useShop } from "@/context/shop-context";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function QuickViewModal() {
  const {
    quickViewOpen,
    quickViewProduct,
    setQuickViewOpen,
    addToCart,
    wishlist,
    toggleWishlist
  } = useShop();

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);

  // Set default configurations on product change
  useEffect(() => {
    if (quickViewProduct) {
      if (quickViewProduct.sizes && quickViewProduct.sizes.length > 0) {
        setSelectedSize(quickViewProduct.sizes[0]);
      } else {
        setSelectedSize("");
      }
      if (quickViewProduct.colors && quickViewProduct.colors.length > 0) {
        setSelectedColor(quickViewProduct.colors[0].name);
      } else {
        setSelectedColor("");
      }
      setQuantity(1);
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const price = quickViewProduct.price;
  const discountPrice = quickViewProduct.discountPrice;
  const isSale = quickViewProduct.isSale && discountPrice;
  const isFavorited = wishlist.includes(quickViewProduct.id);

  const handleAddToCart = () => {
    addToCart(quickViewProduct, quantity, selectedColor, selectedSize);
    setQuickViewOpen(false);
  };

  return (
    <AnimatePresence>
      {quickViewOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto font-sans flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, y: 15, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 15, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative bg-background border border-border shadow-2xl rounded-2xl w-full max-w-4xl overflow-hidden grid grid-cols-1 md:grid-cols-2 z-10"
          >
            {/* Close Button */}
            <button
              onClick={() => setQuickViewOpen(false)}
              className="absolute top-4 right-4 z-20 p-2 hover:bg-muted text-muted-foreground rounded-full transition-colors"
            >
              <X className="size-5" />
            </button>

            {/* Product Image Section */}
            <div className="relative aspect-square md:aspect-auto md:h-full bg-muted min-h-[350px]">
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
                className="w-full h-full object-cover object-center"
              />
              {quickViewProduct.tag && (
                <span className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded">
                  {quickViewProduct.tag}
                </span>
              )}
            </div>

            {/* Product Details Section */}
            <div className="p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[90vh] md:max-h-[600px]">
              <div>
                {/* Category & Rating */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest">
                    {quickViewProduct.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <div className="flex items-center text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`size-3.5 ${
                            i < Math.floor(quickViewProduct.rating)
                              ? "fill-current"
                              : "stroke-current text-zinc-300 dark:text-zinc-700"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">
                      ({quickViewProduct.reviewsCount})
                    </span>
                  </div>
                </div>

                {/* Name */}
                <h2 className="text-xl md:text-2xl font-bold text-foreground mt-2 leading-snug">
                  {quickViewProduct.name}
                </h2>

                {/* Price */}
                <div className="mt-3 flex items-baseline gap-2 flex-wrap">
                  {isSale ? (
                    <>
                      <span className="text-2xl font-bold text-blue-600">
                        ₹{discountPrice}
                      </span>
                      <span className="text-sm line-through text-muted-foreground">
                        ₹{price}
                      </span>
                      <span className="text-xs font-bold text-green-600 dark:text-green-400 bg-green-500/10 px-2 py-0.5 rounded border border-green-500/15">
                        {Math.round(((price - discountPrice) / price) * 100)}% OFF
                      </span>
                    </>
                  ) : (
                    <span className="text-2xl font-bold text-foreground">
                      ₹{price}
                    </span>
                  )}
                </div>

                {(quickViewProduct.id === "p1" || quickViewProduct.id === "p8") && (
                  <p className="text-[10px] font-bold text-amber-600 uppercase tracking-widest mt-2 animate-pulse">
                    ⚠️ Limited stock: Only 3 items remaining in this size/color
                  </p>
                )}

                {/* Divider */}
                <div className="border-t border-border/80 my-4" />

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {quickViewProduct.description}
                </p>

                {/* Color Selector */}
                {quickViewProduct.colors && quickViewProduct.colors.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-xs font-semibold tracking-wider text-foreground uppercase">
                      Color: <span className="font-normal text-muted-foreground">{selectedColor}</span>
                    </h3>
                    <div className="mt-2.5 flex items-center gap-2">
                      {quickViewProduct.colors.map((color) => (
                        <button
                          key={color.name}
                          onClick={() => setSelectedColor(color.name)}
                          className={`size-8 rounded-full border-2 flex items-center justify-center transition-all ${
                            selectedColor === color.name
                              ? "border-blue-600 scale-105"
                              : "border-border hover:border-zinc-400"
                          }`}
                          style={{ padding: "2px" }}
                        >
                          <span
                            className="w-full h-full rounded-full border border-black/10"
                            style={{ backgroundColor: color.hex }}
                            title={color.name}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Size Selector */}
                {quickViewProduct.sizes && quickViewProduct.sizes.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-xs font-semibold tracking-wider text-foreground uppercase">
                      Size: <span className="font-normal text-muted-foreground">{selectedSize}</span>
                    </h3>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {quickViewProduct.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`h-9 px-4 text-xs font-medium border rounded-md transition-all ${
                            selectedSize === size
                              ? "border-blue-600 bg-blue-600/5 text-blue-600"
                              : "border-border hover:border-zinc-400 text-foreground"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Controls */}
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-4">
                  {/* Quantity adjustment */}
                  <div className="flex items-center border border-border rounded-md bg-muted/20 h-11 px-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 hover:text-blue-600 text-muted-foreground transition-colors"
                    >
                      <Minus className="size-4" />
                    </button>
                    <span className="w-10 text-center font-semibold text-sm text-foreground select-none">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2 hover:text-blue-600 text-muted-foreground transition-colors"
                    >
                      <Plus className="size-4" />
                    </button>
                  </div>

                  {/* Add To Cart */}
                  <Button
                    onClick={handleAddToCart}
                    className="flex-1 rounded-md bg-foreground text-background hover:bg-foreground/90 font-medium text-sm h-11 tracking-wider gap-2 cursor-pointer"
                  >
                    <ShoppingBag className="size-4" />
                    Add to Cart
                  </Button>

                  {/* Wishlist Button */}
                  <button
                    onClick={() => toggleWishlist(quickViewProduct.id)}
                    className={`h-11 w-11 flex items-center justify-center border border-border rounded-md hover:bg-muted transition-colors ${
                      isFavorited ? "text-blue-600 bg-blue-600/5 border-blue-600" : "text-muted-foreground"
                    }`}
                  >
                    <Heart className={`size-5 ${isFavorited ? "fill-current" : ""}`} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
