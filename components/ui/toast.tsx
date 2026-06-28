"use client";

import React from "react";
import { CheckCircle, Info, AlertCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useShop, Toast } from "@/context/shop-context";

export function ToastNotifications() {
  const { toasts, removeToast } = useShop();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 w-full max-w-sm pointer-events-none font-sans">
      <AnimatePresence>
        {toasts.map((toast) => {
          let Icon = Info;
          let iconColor = "text-blue-500";
          const bgColor = "bg-background border-border";

          if (toast.type === "success") {
            Icon = CheckCircle;
            iconColor = "text-green-500";
          } else if (toast.type === "error") {
            Icon = AlertCircle;
            iconColor = "text-destructive";
          }

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              layout
              className={`pointer-events-auto flex items-center justify-between border shadow-lg rounded-xl p-4 gap-3 ${bgColor} max-w-full backdrop-blur-sm`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`size-5 shrink-0 ${iconColor}`} />
                <p className="text-xs font-semibold text-foreground tracking-wide leading-relaxed">
                  {toast.message}
                </p>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="text-muted-foreground hover:text-foreground shrink-0 p-1 rounded-full hover:bg-muted/50 transition-all cursor-pointer"
              >
                <X className="size-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
