"use client";

import React, { useState } from "react";
import { X, Lock, Mail, User } from "lucide-react";
import { useShop } from "@/context/shop-context";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function AuthModal() {
  const { authOpen, setAuthOpen, login } = useShop();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("demo@urbanthreads.com");
  const [name, setName] = useState("Jane Doe");
  const [password, setPassword] = useState("password123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!authOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password || (!isLogin && !name)) {
      setError("Please fill out all required fields.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    // Simulate API delay
    setTimeout(() => {
      setLoading(false);
      login(email, isLogin ? "Jane Doe" : name);
      setAuthOpen(false);
    }, 1200);
  };

  return (
    <AnimatePresence>
      {authOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto font-sans flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAuthOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, y: 15, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 15, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="relative bg-background border border-border shadow-2xl rounded-2xl w-full max-w-md overflow-hidden z-10 p-6 sm:p-8"
          >
            {/* Close Button */}
            <button
              onClick={() => setAuthOpen(false)}
              className="absolute top-4 right-4 p-2 hover:bg-muted text-muted-foreground rounded-full transition-colors"
            >
              <X className="size-5" />
            </button>

            {/* Title & Toggle tabs */}
            <div className="text-center mt-2">
              <h2 className="text-xl font-bold tracking-wider text-foreground">
                URBAN THREADS
              </h2>
              <p className="text-xs text-muted-foreground mt-1">
                Enter your details to sign in or create an account
              </p>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-border mt-6">
              <button
                type="button"
                onClick={() => {
                  setIsLogin(true);
                  setError("");
                }}
                className={`flex-1 pb-2.5 text-sm font-semibold tracking-wide border-b-2 transition-all ${
                  isLogin
                    ? "border-blue-600 text-blue-600 font-bold"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsLogin(false);
                  setError("");
                }}
                className={`flex-1 pb-2.5 text-sm font-semibold tracking-wide border-b-2 transition-all ${
                  !isLogin
                    ? "border-blue-600 text-blue-600 font-bold"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Register
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 mt-6">
              {error && (
                <div className="bg-destructive/10 text-destructive text-xs p-3 rounded-md border border-destructive/20 font-medium">
                  {error}
                </div>
              )}

              {/* Demo Hint */}
              {isLogin && (
                <div className="bg-blue-600/5 text-blue-600 text-[11px] p-2.5 rounded-md border border-blue-600/10 leading-normal">
                  💡 <strong>Demo Mode</strong>: Click &quot;Sign In&quot; to log in with pre-filled mock credentials.
                </div>
              )}

              {/* Name (for Register) */}
              {!isLogin && (
                <div className="space-y-1.5">
                  <label htmlFor="name-input" className="text-xs font-semibold text-foreground tracking-wide uppercase">
                    Full Name
                  </label>
                  <div className="relative flex items-center">
                    <User className="absolute left-3 size-4 text-muted-foreground" />
                    <input
                      id="name-input"
                      type="text"
                      placeholder="Jane Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-muted/30 border border-border focus:border-blue-600 rounded-md py-2.5 pl-9 pr-4 text-sm text-foreground outline-none transition-colors"
                      required
                    />
                  </div>
                </div>
              )}

              {/* Email */}
              <div className="space-y-1.5">
                <label htmlFor="email-input" className="text-xs font-semibold text-foreground tracking-wide uppercase">
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <Mail className="absolute left-3 size-4 text-muted-foreground" />
                  <input
                    id="email-input"
                    type="email"
                    placeholder="demo@urbanthreads.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-muted/30 border border-border focus:border-blue-600 rounded-md py-2.5 pl-9 pr-4 text-sm text-foreground outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label htmlFor="password-input" className="text-xs font-semibold text-foreground tracking-wide uppercase">
                  Password
                </label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-3 size-4 text-muted-foreground" />
                  <input
                    id="password-input"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-muted/30 border border-border focus:border-blue-600 rounded-md py-2.5 pl-9 pr-4 text-sm text-foreground outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full justify-center rounded-md bg-foreground text-background hover:bg-foreground/90 font-medium text-sm h-11 tracking-wider mt-4 cursor-pointer"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="size-3.5 border-2 border-background border-t-transparent rounded-full animate-spin"></span>
                    Processing...
                  </span>
                ) : isLogin ? (
                  "Sign In"
                ) : (
                  "Create Account"
                )}
              </Button>
            </form>

            {/* Social Disclaimer */}
            <div className="mt-6 pt-4 border-t border-border/80 text-center">
              <span className="text-[10px] text-muted-foreground leading-normal block">
                Secured mock environment. No real data or payment cards are requested or saved.
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
