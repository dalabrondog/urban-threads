"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useShop } from "@/context/shop-context";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateCartQuantity,
    removeFromCart,
    clearCart
  } = useShop();

  const router = useRouter();

  const subtotal = cart.reduce(
    (sum, item) => sum + (item.product.discountPrice || item.product.price) * item.quantity,
    0
  );

  const freeShippingThreshold = 4999;
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const progressPercent = Math.min((subtotal / freeShippingThreshold) * 100, 100);

  const handleCheckout = () => {
    router.push("/checkout");
    setCartOpen(false);
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-sans">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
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
                  <ShoppingBag className="size-5 text-blue-600" />
                  <h2 className="text-lg font-semibold tracking-wide text-foreground">
                    Shopping Cart ({cart.reduce((s, i) => s + i.quantity, 0)})
                  </h2>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="p-1.5 hover:bg-muted text-muted-foreground rounded-full transition-colors"
                >
                  <X className="size-5" />
                </button>
              </div>

              {/* Free Shipping Meter */}
              {cart.length > 0 && (
                <div className="bg-muted/50 p-4 border-b border-border text-xs">
                  {isFreeShipping ? (
                    <p className="font-medium text-blue-600 flex items-center gap-1.5">
                      🎉 Congratulations! You qualify for <strong>Free Shipping</strong>.
                    </p>
                  ) : (
                    <p className="text-muted-foreground">
                      Add <strong className="text-foreground">₹{(freeShippingThreshold - subtotal).toFixed(0)}</strong> more to get <strong>Free Standard Shipping</strong>!
                    </p>
                  )}
                  <div className="w-full bg-border h-1.5 rounded-full mt-2.5 overflow-hidden">
                    <div
                      className="bg-blue-600 h-full rounded-full transition-all duration-500"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Items List */}
              <div className="flex-1 overflow-y-auto py-6 px-4 sm:px-6">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <ShoppingBag className="size-16 text-muted/60 stroke-[1.5] mb-4" />
                    <h3 className="text-base font-semibold text-foreground">Your cart is empty</h3>
                    <p className="text-xs text-muted-foreground max-w-xs mt-1.5">
                      Looks like you haven&apos;t added any products to your cart yet. Let&apos;s find some style fits.
                    </p>
                    <Button
                      onClick={() => setCartOpen(false)}
                      className="mt-6 rounded-full bg-foreground text-background hover:bg-foreground/90 px-6 font-medium text-xs h-9 tracking-wide"
                    >
                      Browse Best Sellers
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {cart.map((item, idx) => {
                      const itemPrice = item.product.discountPrice || item.product.price;
                      return (
                        <div key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}-${idx}`} className="flex py-2 border-b border-border/40 pb-4">
                          {/* Image */}
                          <div className="size-20 shrink-0 overflow-hidden rounded-md border border-border bg-muted">
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              className="size-full object-cover object-center"
                            />
                          </div>

                          {/* Details */}
                          <div className="ml-4 flex flex-1 flex-col">
                            <div>
                              <div className="flex justify-between text-sm font-semibold text-foreground">
                                <h3 className="line-clamp-1">{item.product.name}</h3>
                                <p className="ml-4">₹{(itemPrice * item.quantity).toFixed(0)}</p>
                              </div>
                              <div className="mt-1 flex flex-wrap gap-2 text-xs text-muted-foreground">
                                {item.selectedColor && (
                                  <span className="bg-muted px-2 py-0.5 rounded border border-border">
                                    Color: {item.selectedColor}
                                  </span>
                                )}
                                {item.selectedSize && (
                                  <span className="bg-muted px-2 py-0.5 rounded border border-border">
                                    Size: {item.selectedSize}
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="flex flex-1 items-end justify-between text-xs">
                              {/* Quantity Controls */}
                              <div className="flex items-center border border-border rounded bg-muted/30">
                                <button
                                  onClick={() =>
                                    updateCartQuantity(
                                      item.product.id,
                                      item.quantity - 1,
                                      item.selectedColor,
                                      item.selectedSize
                                    )
                                  }
                                  className="p-1 hover:text-blue-600 transition-colors"
                                >
                                  <Minus className="size-3" />
                                </button>
                                <span className="px-2.5 font-medium text-foreground select-none">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() =>
                                    updateCartQuantity(
                                      item.product.id,
                                      item.quantity + 1,
                                      item.selectedColor,
                                      item.selectedSize
                                    )
                                  }
                                  className="p-1 hover:text-blue-600 transition-colors"
                                >
                                  <Plus className="size-3" />
                                </button>
                              </div>

                              {/* Remove Button */}
                              <button
                                onClick={() =>
                                  removeFromCart(
                                    item.product.id,
                                    item.selectedColor,
                                    item.selectedSize
                                  )
                                }
                                className="flex items-center gap-1 font-medium text-destructive hover:underline hover:opacity-85 transition-opacity"
                              >
                                <Trash2 className="size-3.5" />
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Checkout Panel Footer */}
              {cart.length > 0 && (
                <div className="border-t border-border py-6 px-4 sm:px-6 bg-muted/20">
                  <div className="flex justify-between text-base font-semibold text-foreground">
                    <p>Subtotal</p>
                    <p>₹{subtotal.toFixed(0)}</p>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Shipping and taxes calculated at checkout.
                  </p>
                  <div className="mt-6">
                    <Button
                      onClick={handleCheckout}
                      className="w-full justify-center rounded-full bg-foreground text-background hover:bg-foreground/90 font-medium text-sm h-11 tracking-wider gap-2 shadow-lg cursor-pointer"
                    >
                      Checkout Now
                      <ArrowRight className="size-4" />
                    </Button>
                  </div>
                  <div className="mt-4 flex justify-center text-center text-xs text-muted-foreground">
                    <p>
                      or{" "}
                      <button
                        type="button"
                        className="font-semibold text-blue-600 hover:underline"
                        onClick={() => setCartOpen(false)}
                      >
                        Continue Shopping
                      </button>
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
