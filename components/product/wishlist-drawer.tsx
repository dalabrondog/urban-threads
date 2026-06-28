"use client";

import React from "react";
import { X, Heart, ShoppingCart, Trash2 } from "lucide-react";
import { useShop, Product } from "@/context/shop-context";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import productsData from "@/data/products.json";

export function WishlistDrawer() {
  const {
    wishlist,
    wishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    addToCart
  } = useShop();

  // Resolve full product items from ids in wishlist
  const favoritedProducts = (productsData as Product[]).filter((p) =>
    wishlist.includes(p.id)
  );

  const handleMoveToCart = (product: Product) => {
    addToCart(product, 1);
    // Remove from wishlist after moving to cart
    toggleWishlist(product.id);
  };

  return (
    <AnimatePresence>
      {wishlistOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-sans">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setWishlistOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 pl-10 max-w-full flex">
            {/* Slide Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35, ease: "easeOut" }}
              className="w-screen max-w-md bg-background shadow-2xl flex flex-col"
            >
              {/* Header */}
              <div className="px-4 py-6 sm:px-6 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Heart className="size-5 text-blue-600 fill-blue-600" />
                  <h2 className="text-lg font-semibold tracking-wide text-foreground">
                    Wishlist ({wishlist.length})
                  </h2>
                </div>
                <button
                  onClick={() => setWishlistOpen(false)}
                  className="p-1.5 hover:bg-muted text-muted-foreground rounded-full transition-colors"
                >
                  <X className="size-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto py-6 px-4 sm:px-6">
                {favoritedProducts.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <Heart className="size-16 text-muted/60 stroke-[1.5] mb-4" />
                    <h3 className="text-base font-semibold text-foreground">Your wishlist is empty</h3>
                    <p className="text-xs text-muted-foreground max-w-xs mt-1.5">
                      Tap the heart icon on any product to save it to your wishlist.
                    </p>
                    <Button
                      onClick={() => setWishlistOpen(false)}
                      className="mt-6 rounded-full bg-foreground text-background hover:bg-foreground/90 px-6 font-medium text-xs h-9 tracking-wide"
                    >
                      Explore Products
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {favoritedProducts.map((product) => {
                      const discountPrice = product.discountPrice;
                      const hasDiscount = product.isSale && discountPrice;
                      return (
                        <div key={product.id} className="flex py-2 border-b border-border/40 pb-4">
                          {/* Image */}
                          <div className="size-20 shrink-0 overflow-hidden rounded-md border border-border bg-muted">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="size-full object-cover object-center"
                            />
                          </div>

                          {/* Details */}
                          <div className="ml-4 flex flex-1 flex-col justify-between">
                            <div>
                              <div className="flex justify-between text-sm font-semibold text-foreground">
                                <h3 className="line-clamp-1">{product.name}</h3>
                                <p className="ml-4">
                                  {hasDiscount ? (
                                    <span className="flex items-center gap-1.5">
                                      <span className="text-blue-600">₹{discountPrice}</span>
                                      <span className="text-[11px] line-through text-muted-foreground font-normal">
                                        ₹{product.price}
                                      </span>
                                    </span>
                                  ) : (
                                    <span>₹{product.price}</span>
                                  )}
                                </p>
                              </div>
                              <p className="text-xs text-muted-foreground capitalize mt-0.5">
                                Category: {product.category}
                              </p>
                            </div>

                            <div className="flex flex-1 items-end justify-between pt-2">
                              {/* Remove Button */}
                              <button
                                onClick={() => toggleWishlist(product.id)}
                                className="flex items-center gap-1 text-xs font-medium text-destructive hover:underline"
                              >
                                <Trash2 className="size-3.5" />
                                Remove
                              </button>

                              {/* Add To Cart */}
                              <Button
                                onClick={() => handleMoveToCart(product)}
                                size="sm"
                                className="rounded-full bg-blue-600 text-white hover:bg-blue-700 text-xs px-3 h-8 tracking-wide gap-1 shadow-sm font-medium"
                              >
                                <ShoppingCart className="size-3" />
                                Add to Cart
                              </Button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
