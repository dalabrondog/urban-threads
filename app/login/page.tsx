"use client";

import React, { useState } from "react";
import { Mail, Lock, ArrowLeft, ArrowRight } from "lucide-react";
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

export default function LoginPage() {
  const { login } = useShop();
  const router = useRouter();
  const [email, setEmail] = useState("demo@urbanthreads.com");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    // Mock login processing
    setTimeout(() => {
      setLoading(false);
      login(email, "Jane Doe");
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
              WELCOME BACK
            </h1>
            <p className="text-xs text-muted-foreground uppercase tracking-widest">
              Enter your credentials to access your account
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-destructive/10 text-destructive text-xs p-3 rounded-md border border-destructive/20 font-medium">
                {error}
              </div>
            )}

            {/* Hint */}
            <div className="bg-blue-600/5 text-blue-600 text-[11px] p-3 rounded-md border border-blue-600/10 leading-normal">
              💡 <strong>Demo Mode</strong>: Feel free to submit with the pre-filled mock credentials.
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
                  placeholder="demo@urbanthreads.com"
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
                  placeholder="••••••••"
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
                  Processing...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Sign In
                  <ArrowRight className="size-4" />
                </span>
              )}
            </button>
          </form>

          {/* Switch link */}
          <div className="text-center pt-4 border-t border-border/80">
            <p className="text-xs text-muted-foreground">
              Don&apos;t have an account?{" "}
              <Link href="/register" className="font-semibold text-blue-600 hover:underline">
                Create one now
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
