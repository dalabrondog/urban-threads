"use client";

import React, { useState } from "react";
import { User, Mail, Lock, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { useShop } from "@/context/shop-context";

// Drawers & Modals
import { CartDrawer } from "@/components/cart/cart-drawer";
import { WishlistDrawer } from "@/components/product/wishlist-drawer";
import { QuickViewModal } from "@/components/product/quick-view-modal";
import { AuthModal } from "@/components/layout/auth-modal";

export default function RegisterPage() {
  const { login } = useShop();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Please fill out all required fields.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    // Mock registration processing
    setTimeout(() => {
      setLoading(false);
      login(email, name);
      router.push("/profile");
    }, 1200);
  };

  return (
    <div className="relative flex flex-col min-h-screen bg-background font-sans">
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-16 px-4">
        <div className="w-full max-w-md bg-muted/10 border border-border/80 p-8 rounded-2xl space-y-6 shadow-sm">
          
          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-2xl font-extrabold tracking-wider text-foreground">
              CREATE ACCOUNT
            </h1>
            <p className="text-xs text-muted-foreground uppercase tracking-widest">
              Join Urban Threads for seamless checkout tracking
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-destructive/10 text-destructive text-xs p-3 rounded-md border border-destructive/20 font-medium">
                {error}
              </div>
            )}

            {/* Name Input */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold tracking-wider text-foreground uppercase">Full Name</label>
              <div className="relative flex items-center">
                <User className="absolute left-3 size-4 text-muted-foreground" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full bg-muted/20 border border-border focus:border-blue-600 rounded-md py-2.5 pl-9 pr-4 text-sm outline-none transition-colors"
                  required
                />
              </div>
            </div>

            {/* Email Input */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold tracking-wider text-foreground uppercase">Email Address</label>
              <div className="relative flex items-center">
                <Mail className="absolute left-3 size-4 text-muted-foreground" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-muted/20 border border-border focus:border-blue-600 rounded-md py-2.5 pl-9 pr-4 text-sm outline-none transition-colors"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold tracking-wider text-foreground uppercase">Password</label>
              <div className="relative flex items-center">
                <Lock className="absolute left-3 size-4 text-muted-foreground" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full bg-muted/20 border border-border focus:border-blue-600 rounded-md py-2.5 pl-9 pr-4 text-sm outline-none transition-colors"
                  required
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-md bg-foreground text-background hover:bg-foreground/90 font-bold text-xs h-11 tracking-widest uppercase cursor-pointer flex items-center justify-center transition-colors"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="size-3.5 border-2 border-background border-t-transparent rounded-full animate-spin"></span>
                  Creating Account...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Register
                  <ArrowRight className="size-4" />
                </span>
              )}
            </button>
          </form>

          {/* Switch link */}
          <div className="text-center pt-4 border-t border-border/80">
            <p className="text-xs text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-blue-600 hover:underline">
                Sign in instead
              </Link>
            </p>
          </div>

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
