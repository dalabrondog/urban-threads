"use client";

import React, { useState } from "react";
import { User, Mail, MapPin, ShoppingBag, Heart, Eye, LogOut, Plus, Trash2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ProductCard } from "@/components/product/product-card";
import { useShop, Product } from "@/context/shop-context";
import productsData from "@/data/products.json";

// Drawers & Modals
import { CartDrawer } from "@/components/cart/cart-drawer";
import { WishlistDrawer } from "@/components/product/wishlist-drawer";
import { QuickViewModal } from "@/components/product/quick-view-modal";
import { AuthModal } from "@/components/layout/auth-modal";

export default function ProfilePage() {
  const {
    user,
    logout,
    savedAddresses,
    addAddress,
    removeAddress,
    orders,
    wishlist,
    recentlyViewed
  } = useShop();

  const router = useRouter();
  
  // Tab control
  const [activeTab, setActiveTab] = useState("dashboard"); // dashboard, orders, wishlist, addresses
  const [newAddressText, setNewAddressText] = useState("");
  const [showAddressForm, setShowAddressForm] = useState(false);

  // Resolve recently viewed products (maintaining search/recently viewed order)
  const recentlyViewedProducts = recentlyViewed
    .map((id) => (productsData as Product[]).find((p) => p.id === id))
    .filter((p): p is Product => p !== undefined)
    .slice(0, 4);

  // Resolve wishlist products
  const wishlistProducts = (productsData as Product[])
    .filter((p) => wishlist.includes(p.id))
    .slice(0, 4);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const handleAddAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddressText.trim()) return;
    addAddress(newAddressText);
    setNewAddressText("");
    setShowAddressForm(false);
  };

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col justify-between bg-background font-sans">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center py-20 text-center px-4 max-w-sm mx-auto space-y-6">
          <div className="size-16 rounded-full bg-zinc-100 dark:bg-zinc-800 text-foreground flex items-center justify-center border border-border">
            <User className="size-8 stroke-[1.5]" />
          </div>
          <div className="space-y-2">
            <h2 className="text-sm font-bold tracking-widest text-foreground uppercase">SIGN IN REQUIRED</h2>
            <p className="text-xs text-muted-foreground leading-relaxed uppercase tracking-wider font-light">
              Please sign in or create an account to view your dashboard, order history, and saved addresses.
            </p>
          </div>
          <div className="flex flex-col w-full gap-2.5">
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground text-background hover:bg-foreground/90 py-3 px-8 font-semibold text-xs tracking-wider uppercase transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border hover:bg-muted text-foreground py-3 px-8 font-semibold text-xs tracking-wider uppercase transition-colors"
            >
              Create Account
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="relative flex flex-col min-h-screen bg-background font-sans">
      <Navbar />

      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 items-start">
          
          {/* 1. Account Nav Sidebar */}
          <aside className="space-y-6 bg-muted/10 border border-border/85 p-6 rounded-2xl">
            <div className="flex items-center gap-3">
              <div className="size-12 rounded-full bg-foreground text-background font-bold flex items-center justify-center uppercase shadow-md text-sm tracking-wider">
                {user.name.split(" ").map(n => n[0]).join("")}
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-extrabold text-foreground truncate uppercase">{user.name}</h2>
                <span className="text-[10px] text-muted-foreground truncate block mt-0.5">{user.email}</span>
              </div>
            </div>

            <div className="border-t border-border" />

            <nav className="flex flex-col gap-1">
              {[
                { id: "dashboard", name: "Dashboard", icon: User },
                { id: "orders", name: `Order History (${orders.length})`, icon: ShoppingBag },
                { id: "wishlist", name: `Wishlist (${wishlist.length})`, icon: Heart },
                { id: "addresses", name: "Saved Addresses", icon: MapPin },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-left py-2.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-widest flex items-center gap-2.5 transition-colors cursor-pointer ${
                      activeTab === tab.id
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                    }`}
                  >
                    <Icon className="size-4 shrink-0" />
                    {tab.name}
                  </button>
                );
              })}
              <button
                onClick={handleLogout}
                className="w-full text-left py-2.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-widest flex items-center gap-2.5 text-destructive hover:bg-destructive/5 transition-colors mt-4 cursor-pointer border border-transparent hover:border-destructive/10"
              >
                <LogOut className="size-4 shrink-0" />
                Sign Out
              </button>
            </nav>
          </aside>

          {/* 2. Main Tab Content Panels */}
          <section className="lg:col-span-3 space-y-8">
            
            {/* TAB: DASHBOARD */}
            {activeTab === "dashboard" && (
              <div className="space-y-8">
                <div className="border-b border-border/80 pb-4">
                  <h1 className="text-2xl font-light tracking-widest text-foreground uppercase">
                    My Dashboard
                  </h1>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">
                    Welcome back to Urban Threads. Manage your profile parameters and review recent activities.
                  </p>
                </div>

                {/* Dashboard Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="bg-muted/10 border border-border p-6 rounded-2xl flex items-center gap-4">
                    <div className="size-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-foreground border border-border/40 flex items-center justify-center">
                      <ShoppingBag className="size-5" />
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider block">Orders</span>
                      <strong className="text-sm font-semibold text-foreground uppercase tracking-wider mt-0.5 block">{orders.length} Placed</strong>
                    </div>
                  </div>
                  <div className="bg-muted/10 border border-border p-6 rounded-2xl flex items-center gap-4">
                    <div className="size-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-foreground border border-border/40 flex items-center justify-center">
                      <Heart className="size-5" />
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider block">Wishlist</span>
                      <strong className="text-sm font-semibold text-foreground uppercase tracking-wider mt-0.5 block">{wishlist.length} Saved</strong>
                    </div>
                  </div>
                  <div className="bg-muted/10 border border-border p-6 rounded-2xl flex items-center gap-4">
                    <div className="size-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-foreground border border-border/40 flex items-center justify-center">
                      <MapPin className="size-5" />
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider block">Addresses</span>
                      <strong className="text-sm font-semibold text-foreground uppercase tracking-wider mt-0.5 block">{savedAddresses.length} Saved</strong>
                    </div>
                  </div>
                </div>

                {/* Dashboard: Recently Viewed Products */}
                {recentlyViewedProducts.length > 0 && (
                  <div className="space-y-4 pt-4">
                    <div className="flex items-center justify-between border-b border-border/60 pb-2">
                      <h2 className="text-xs font-bold uppercase tracking-widest text-foreground flex items-center gap-1.5">
                        <Eye className="size-4 text-foreground" />
                        Recently Viewed
                      </h2>
                      <Link href="/products" className="text-[9px] font-bold text-zinc-500 hover:text-foreground uppercase tracking-wider hover:underline">
                        Shop Collections
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                      {recentlyViewedProducts.map((p) => (
                        <ProductCard key={p.id} product={p} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB: ORDERS */}
            {activeTab === "orders" && (
              <div className="space-y-6">
                <div className="border-b border-border/80 pb-4">
                  <h1 className="text-2xl font-light tracking-widest text-foreground uppercase">
                    Order History
                  </h1>
                </div>

                {orders.length === 0 ? (
                  <div className="text-center py-12 border border-border/60 border-dashed rounded-2xl p-6 bg-muted/5">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">You haven&apos;t placed any orders yet.</p>
                    <Link href="/products" className="text-[10px] font-bold text-zinc-500 hover:text-foreground uppercase tracking-widest mt-2 inline-block">
                      Start Shopping
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {orders.map((order) => (
                      <div key={order.id} className="border border-border rounded-xl overflow-hidden p-5 space-y-4 bg-muted/5">
                        <div className="flex flex-wrap justify-between items-center text-xs border-b border-border/60 pb-3 gap-2 uppercase tracking-wider font-light">
                          <div>
                            <span className="text-muted-foreground block text-[9px] tracking-wider mb-0.5">Order ID</span>
                            <strong className="text-foreground font-semibold">{order.id}</strong>
                          </div>
                          <div>
                            <span className="text-muted-foreground block text-[9px] tracking-wider mb-0.5">Date</span>
                            <span className="font-semibold text-foreground">{order.date}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground block text-[9px] tracking-wider mb-0.5">Delivery Status</span>
                            <span className="bg-zinc-100 dark:bg-zinc-800 text-foreground border border-border/50 px-2 py-0.5 rounded text-[10px] font-bold">
                              {order.status}
                            </span>
                          </div>
                          <div>
                            <span className="text-muted-foreground block text-[9px] tracking-wider mb-0.5">Total Paid</span>
                            <strong className="text-foreground font-extrabold">₹{order.total}</strong>
                          </div>
                        </div>

                        <div className="space-y-3">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center text-xs">
                              <div className="flex items-center gap-3">
                                <img src={item.image} alt={item.name} className="size-10 rounded object-cover border border-border/50 shrink-0" />
                                <div>
                                  <span className="font-bold text-foreground block truncate max-w-[200px] uppercase tracking-wider">{item.name}</span>
                                  <span className="text-[10px] text-muted-foreground">Size: {item.selectedSize} | Color: {item.selectedColor} | Qty: {item.quantity}</span>
                                </div>
                              </div>
                              <span className="font-semibold text-foreground">₹{item.price * item.quantity}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB: WISHLIST */}
            {activeTab === "wishlist" && (
              <div className="space-y-6">
                <div className="border-b border-border/80 pb-4">
                  <h1 className="text-2xl font-light tracking-widest text-foreground uppercase">
                    My Wishlist
                  </h1>
                </div>

                {wishlistProducts.length === 0 ? (
                  <div className="text-center py-12 border border-border/60 border-dashed rounded-2xl p-6 bg-muted/5">
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">Your wishlist is empty.</p>
                    <Link href="/products" className="text-[10px] font-bold text-zinc-500 hover:text-foreground uppercase tracking-widest mt-2 inline-block">
                      Browse Styles
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {wishlistProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB: ADDRESSES */}
            {activeTab === "addresses" && (
              <div className="space-y-6">
                <div className="border-b border-border/80 pb-4 flex justify-between items-center">
                  <h1 className="text-2xl font-light tracking-widest text-foreground uppercase">
                    Saved Addresses
                  </h1>
                  <button
                    onClick={() => setShowAddressForm(!showAddressForm)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-foreground uppercase tracking-widest"
                  >
                    <Plus className="size-4" />
                    Add Address
                  </button>
                </div>

                {/* Add Address Form overlay/panel */}
                {showAddressForm && (
                  <form onSubmit={handleAddAddressSubmit} className="bg-muted/15 border border-border/80 rounded-2xl p-5 space-y-3 animate-fade-in">
                    <label className="text-[9px] font-bold tracking-widest text-foreground uppercase">Enter New Address Details</label>
                    <textarea
                      value={newAddressText}
                      onChange={(e) => setNewAddressText(e.target.value)}
                      placeholder="e.g. 101 Fashion Residency, MG Road, Bangalore, KA - 560001"
                      rows={3}
                      required
                      className="w-full bg-background border border-border focus:border-foreground rounded-md py-2.5 px-3.5 text-xs outline-none"
                    />
                    <div className="flex gap-2 justify-end">
                      <button
                        type="button"
                        onClick={() => setShowAddressForm(false)}
                        className="py-2 px-4 border border-border text-[9px] font-bold uppercase tracking-widest hover:bg-muted"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="py-2 px-5 bg-foreground text-background hover:bg-foreground/90 rounded text-[9px] font-bold uppercase tracking-widest"
                      >
                        Save Address
                      </button>
                    </div>
                  </form>
                )}

                {/* Address List */}
                {savedAddresses.length === 0 ? (
                  <div className="text-center py-12 border border-border/60 border-dashed rounded-2xl p-6 bg-muted/5">
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">You haven&apos;t saved any addresses yet.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {savedAddresses.map((addr, idx) => (
                      <div
                        key={idx}
                        className="border border-border rounded-xl p-4 flex justify-between items-start bg-muted/5 hover:bg-muted/10 transition-colors"
                      >
                        <div className="flex items-start gap-2.5">
                          <MapPin className="size-4 text-zinc-500 shrink-0 mt-0.5" />
                          <p className="text-xs text-foreground leading-relaxed font-light">{addr}</p>
                        </div>
                        <button
                          onClick={() => removeAddress(idx)}
                          className="text-muted-foreground hover:text-destructive shrink-0 p-1 rounded-full cursor-pointer"
                          title="Delete address"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </section>
        </div>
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
