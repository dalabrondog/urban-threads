"use client";

import React, { useState } from "react";
import { Mail, Check, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Email address is required.");
      return;
    }

    if (!email.includes("@") || email.length < 5) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubscribed(true);
      setEmail("");
    }, 1500);
  };

  return (
    <section className="bg-background py-24 font-sans border-b border-border/40 overflow-hidden relative">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-zinc-400/5 dark:bg-zinc-800/5 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-64 h-64 bg-zinc-600/5 dark:bg-zinc-700/5 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <AnimatePresence mode="wait">
          {!subscribed ? (
            <motion.div
              key="subscription-form"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              {/* Header */}
              <div className="space-y-3">
                <span className="text-[10px] font-bold tracking-[0.25em] text-zinc-400 dark:text-zinc-500 uppercase flex items-center justify-center gap-1.5">
                  <Sparkles className="size-3.5" />
                  Join the Club
                </span>
                <h2 className="text-2xl sm:text-3xl font-light tracking-widest text-foreground uppercase">
                  SUBSCRIBE FOR 15% OFF
                </h2>
                <div className="w-8 h-px bg-zinc-300 dark:bg-zinc-700 mx-auto" />
                <p className="text-xs text-muted-foreground max-w-md mx-auto leading-relaxed pt-1.5 font-light uppercase tracking-wider">
                  Sign up for our newsletter to receive first access to limited capsule collections, sales, and a 15% coupon on your first order.
                </p>
              </div>

              {/* Form container */}
              <form onSubmit={handleSubscribe} className="max-w-md mx-auto space-y-3">
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1 flex items-center">
                    <Mail className="absolute left-3.5 size-4 text-muted-foreground" />
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setError("");
                      }}
                      className="w-full bg-muted/40 border border-border focus:border-foreground rounded-full py-2.5 pl-10 pr-4 text-sm text-foreground outline-none transition-colors"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={loading}
                    className="rounded-full bg-foreground text-background hover:bg-foreground/90 font-semibold text-xs h-11 tracking-wider px-6 cursor-pointer"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="size-3 border-2 border-background border-t-transparent rounded-full animate-spin"></span>
                        SUBSCRIBING...
                      </span>
                    ) : (
                      "SUBSCRIBE NOW"
                    )}
                  </Button>
                </div>

                {error && (
                  <p className="text-left text-xs font-medium text-destructive pl-4 pt-1">
                    ⚠️ {error}
                  </p>
                )}
              </form>

              {/* Anti-spam note */}
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
                We value your privacy. Unsubscribe at any time.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="subscription-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 120, damping: 14 }}
              className="max-w-md mx-auto bg-muted/30 border border-border/80 p-8 rounded-2xl space-y-5"
            >
              {/* Check Circle */}
              <div className="size-14 rounded-full bg-zinc-100 dark:bg-zinc-800 text-foreground mx-auto flex items-center justify-center border border-border/50">
                <Check className="size-6 stroke-[3]" />
              </div>

              {/* Success Texts */}
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-foreground tracking-widest">YOU ARE ON THE LIST!</h3>
                <p className="text-xs text-muted-foreground leading-relaxed max-w-sm mx-auto">
                  Thank you for subscribing. We&apos;ve sent a 15% discount code to your email. Check your inbox and promotions folder shortly.
                </p>
              </div>

              {/* Discount Code Display */}
              <div className="bg-background border border-border border-dashed py-3 px-6 rounded-md inline-block">
                <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider block">
                  Your Promo Code
                </span>
                <span className="text-base font-bold text-foreground tracking-widest mt-1 block">
                  URBAN15
                </span>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setSubscribed(false)}
                  className="text-xs font-semibold text-foreground hover:underline cursor-pointer"
                >
                  Subscribe another email
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
