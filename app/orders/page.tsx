"use client";

import React from "react";
import { ArrowLeft, Clock, ShoppingBag, Truck } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { useShop } from "@/context/shop-context";

// Drawers & Modals
import { CartDrawer } from "@/components/cart/cart-drawer";
import { WishlistDrawer } from "@/components/product/wishlist-drawer";
import { QuickViewModal } from "@/components/product/quick-view-modal";
import { AuthModal } from "@/components/layout/auth-modal";

export default function OrderHistoryPage() {
  const { orders } = useShop();

  return (
    <div className="relative flex flex-col min-h-screen bg-background font-sans">
      <Navbar />

      <main className="flex-1 mx-auto max-w-4xl w-full px-4 sm:px-6 lg:px-8 py-10">
        {/* Back Link */}
        <div className="mb-6">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-blue-600 uppercase tracking-widest transition-colors"
          >
            <ArrowLeft className="size-4" />
            Back to Shop
          </Link>
        </div>

        {/* Section Header */}
        <div className="border-b border-border/80 pb-6 mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground uppercase">
            Order History
          </h1>
          <p className="text-xs text-muted-foreground mt-1.5 uppercase tracking-wider">
            Review your past purchases and track shipping statuses
          </p>
        </div>

        {/* Orders list */}
        {orders.length === 0 ? (
          <div className="text-center py-20 space-y-6">
            <div className="size-20 rounded-full bg-blue-600/5 text-blue-600 flex items-center justify-center border border-blue-600/10 mx-auto">
              <ShoppingBag className="size-10 stroke-[1.5]" />
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-bold tracking-wider text-foreground">NO ORDERS PLACED YET</h2>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
                You haven&apos;t placed any orders in this session yet. Let&apos;s find something for you.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-full bg-foreground text-background hover:bg-foreground/90 py-3 px-8 font-semibold text-xs tracking-wider uppercase"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-muted/10 border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all"
              >
                {/* Order Top Bar */}
                <div className="bg-muted/30 border-b border-border px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs font-medium">
                  <div className="flex gap-6">
                    <div>
                      <span className="text-muted-foreground uppercase block text-[10px] tracking-wider mb-0.5">Order Placed</span>
                      <span className="text-foreground font-semibold">{order.date}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground uppercase block text-[10px] tracking-wider mb-0.5">Total Amount</span>
                      <span className="text-blue-600 font-bold">₹{order.total}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground uppercase block text-[10px] tracking-wider mb-0.5">Ship To</span>
                      <span className="text-foreground font-semibold truncate max-w-[150px] block">{order.address.fullName}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-muted-foreground uppercase block text-[10px] tracking-wider mb-0.5">Order ID</span>
                    <span className="text-foreground font-bold tracking-wider">{order.id}</span>
                  </div>
                </div>

                {/* Items & Shipping status */}
                <div className="p-6 space-y-6">
                  {/* Status header */}
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="size-4.5 text-blue-600 animate-pulse" />
                    <span className="font-bold text-foreground">Status:</span>
                    <span className="bg-blue-600/5 text-blue-600 border border-blue-600/10 px-3 py-0.5 rounded-full text-xs font-semibold">
                      {order.status}
                    </span>
                    <span className="text-xs text-muted-foreground ml-auto">
                      Estimated delivery: <strong>{order.estimatedDelivery}</strong>
                    </span>
                  </div>

                  {/* Items list */}
                  <div className="divide-y divide-border/60">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex py-4 first:pt-0 last:pb-0 justify-between items-center text-sm">
                        <div className="flex items-center gap-4">
                          <div className="size-16 rounded-lg border border-border overflow-hidden bg-muted shrink-0">
                            <img src={item.image} alt={item.name} className="size-full object-cover" />
                          </div>
                          <div>
                            <h4 className="font-bold text-foreground line-clamp-1">{item.name}</h4>
                            <span className="text-xs text-muted-foreground block mt-0.5">
                              Size: {item.selectedSize || "Standard"} | Color: {item.selectedColor || "Standard"}
                            </span>
                            <span className="text-xs text-muted-foreground">Quantity: {item.quantity}</span>
                          </div>
                        </div>
                        <span className="font-bold text-foreground">₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Shipping specifications block */}
                <div className="bg-muted/15 border-t border-border px-6 py-4 flex flex-col sm:flex-row justify-between gap-4 text-xs text-muted-foreground">
                  <div>
                    <strong className="text-foreground block mb-1">Delivery Address</strong>
                    <span className="leading-relaxed">
                      {order.address.address}, {order.address.city}, {order.address.state} - {order.address.pinCode}
                    </span>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <strong className="text-foreground block mb-1 flex sm:justify-end items-center gap-1">
                      <Truck className="size-3.5 text-blue-600" />
                      Shipping Option
                    </strong>
                    <span className="capitalize">{order.shippingMethod} Delivery</span>
                    {order.giftWrap && <span className="block text-blue-600 font-semibold mt-0.5">🎁 Gift Wrap Included</span>}
                  </div>
                </div>
              </div>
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
