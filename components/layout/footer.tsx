"use client";

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const footerSections = [
    {
      title: "COLLECTIONS",
      links: [
        { name: "Men's Apparel", href: "/products?category=men" },
        { name: "Women's Apparel", href: "/products?category=women" },
        { name: "Footwear & Shoes", href: "/products?category=shoes" },
        { name: "Accessories", href: "/products?category=accessories" },
        { name: "New Arrivals", href: "/products?new=true" },
        { name: "Limited Edition", href: "/products" },
      ],
    },
    {
      title: "CUSTOMER SERVICE",
      links: [
        { name: "Contact Support", href: "#" },
        { name: "Shipping & Delivery", href: "#" },
        { name: "Returns & Exchanges", href: "#" },
        { name: "Order Tracking", href: "#" },
        { name: "Size Guide", href: "#" },
        { name: "FAQs", href: "#" },
      ],
    },
    {
      title: "COMPANY",
      links: [
        { name: "Our Story", href: "#" },
        { name: "Sustainability", href: "#" },
        { name: "Press & Media", href: "#" },
        { name: "Careers", href: "#" },
        { name: "Store Locator", href: "#" },
        { name: "Affiliates", href: "#" },
      ],
    },
  ];

  return (
    <footer className="bg-zinc-950 text-zinc-300 border-t border-zinc-900 pt-20 pb-10 font-sans">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-1.5">
              <span className="text-xl font-bold tracking-wider text-white">
                URBAN THREADS
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
            </Link>
            <p className="text-xs text-zinc-400 max-w-sm leading-relaxed uppercase tracking-wider font-light">
              Curated clothing that blends minimalist aesthetic with modern street functionality. Crafted from premium sustainably-sourced fabrics.
            </p>
            <div className="space-y-2 pt-2 text-xs text-zinc-400">
              <div className="flex items-center gap-2.5">
                <MapPin className="size-4 text-zinc-500" />
                <span>100 Fashion Avenue, New York, NY 10001</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="size-4 text-zinc-500" />
                <span>+1 (800) 555-8722</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="size-4 text-zinc-500" />
                <span>contact@urbanthreads.com</span>
              </div>
            </div>
          </div>

          {/* Links Sections */}
          {footerSections.map((section) => (
            <div key={section.title} className="space-y-4">
              <h4 className="text-[10px] font-bold tracking-widest text-white uppercase">
                {section.title}
              </h4>
              <ul className="space-y-2 text-xs">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-zinc-400 hover:text-white uppercase tracking-wider font-light transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Separator */}
        <div className="mt-16 pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-zinc-500 uppercase tracking-widest">
          <div>
            &copy; {new Date().getFullYear()} Urban Threads Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">Cookie Settings</Link>
            <div className="flex items-center gap-1.5 ml-2 border border-zinc-800 py-1 px-2.5 rounded text-[10px] text-zinc-400 bg-zinc-900/50">
              <span>IN / INR</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
