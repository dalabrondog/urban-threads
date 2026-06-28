"use client";

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const footerSections = [
    {
      title: "COLLECTIONS",
      links: [
        { name: "Men's Apparel", href: "#men" },
        { name: "Women's Apparel", href: "#women" },
        { name: "Footwear & Shoes", href: "#shoes" },
        { name: "Accessories", href: "#accessories" },
        { name: "New Arrivals", href: "#new-arrivals" },
        { name: "Limited Edition", href: "#" },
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
    <footer className="bg-zinc-950 text-zinc-300 border-t border-zinc-900 pt-16 pb-8 font-sans">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-1.5">
              <span className="text-xl font-bold tracking-wider text-white">
                URBAN THREADS
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600"></span>
            </Link>
            <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
              Curated clothing that blends minimalist aesthetic with modern street functionality. Crafted from premium sustainably-sourced fabrics.
            </p>
            <div className="space-y-2 pt-2 text-sm text-zinc-400">
              <div className="flex items-center gap-2">
                <MapPin className="size-4 text-blue-600" />
                <span>100 Fashion Avenue, New York, NY 10001</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="size-4 text-blue-600" />
                <span>+1 (800) 555-8722</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="size-4 text-blue-600" />
                <span>contact@urbanthreads.com</span>
              </div>
            </div>
          </div>

          {/* Links Sections */}
          {footerSections.map((section) => (
            <div key={section.title} className="space-y-4">
              <h4 className="text-xs font-semibold tracking-widest text-white uppercase">
                {section.title}
              </h4>
              <ul className="space-y-2.5 text-sm">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-zinc-400 hover:text-blue-600 transition-colors"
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
        <div className="mt-12 pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div>
            &copy; {new Date().getFullYear()} Urban Threads Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-blue-600 transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-blue-600 transition-colors">Cookie Settings</Link>
            <div className="flex items-center gap-1.5 ml-2 border border-zinc-800 py-1 px-2.5 rounded text-[11px] text-zinc-400 bg-zinc-900/50">
              <span>IN / INR</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
