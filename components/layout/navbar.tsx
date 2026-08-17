"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Search, Heart, ShoppingBag, User, Menu, X, ArrowRight } from "lucide-react";
import { useShop, Product } from "@/context/shop-context";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import productsData from "@/data/products.json";

export function Navbar() {
  const {
    cart,
    wishlist,
    setCartOpen,
    setWishlistOpen,
    setAuthOpen,
    user,
    logout
  } = useShop();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Monitor scroll for header background styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle focus on search open
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  // Handle search query filtering
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults([]);
      return;
    }
    const filtered = (productsData as Product[]).filter((p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setSearchResults(filtered);
  }, [searchQuery]);

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Men", href: "/products?category=men" },
    { name: "Women", href: "/products?category=women" },
    { name: "New Arrivals", href: "/products?new=true" },
    { name: "Sale", href: "/products?sale=true" },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-border bg-background/80 backdrop-blur-md"
            : "bg-background"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden">
            <button
              type="button"
              className="text-foreground -m-2.5 inline-flex items-center justify-center rounded-md p-2.5 outline-none"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="size-6" />
              <span className="sr-only">Open main menu</span>
            </button>
          </div>

          {/* Logo */}
          <div className="flex lg:flex-1">
            <Link href="/" className="flex items-center gap-1.5">
              <span className="text-xl font-bold tracking-wider text-foreground">
                URBAN THREADS
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-foreground"></span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex lg:gap-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-xs font-semibold tracking-widest uppercase text-foreground/80 transition-colors hover:text-zinc-500"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Action Icons */}
          <div className="flex flex-1 items-center justify-end gap-x-1.5 sm:gap-x-3">
            {/* Search Trigger */}
            <button
              onClick={() => setSearchOpen(true)}
              className="text-foreground/80 hover:text-foreground p-1.5 sm:p-2 transition-colors rounded-full hover:bg-muted"
            >
              <Search className="size-5" />
              <span className="sr-only">Search</span>
            </button>

            {/* Dark Mode Toggle */}
            <ThemeToggle />

            {/* Wishlist Link */}
            <Link
              href="/wishlist"
              className="relative text-foreground/80 hover:text-foreground p-1.5 sm:p-2 transition-colors rounded-full hover:bg-muted"
            >
              <Heart className="size-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-foreground text-[10px] font-bold text-background">
                  {wishlist.length}
                </span>
              )}
              <span className="sr-only">Favorites</span>
            </Link>

            {/* Cart Trigger */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative text-foreground/80 hover:text-foreground p-1.5 sm:p-2 transition-colors rounded-full hover:bg-muted"
            >
              <ShoppingBag className="size-5" />
              {totalCartItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-foreground text-[10px] font-bold text-background">
                  {totalCartItems}
                </span>
              )}
              <span className="sr-only">Shopping Cart</span>
            </button>

            {/* Auth Indicator */}
            {user ? (
              <div className="relative group">
                <Link href="/profile" className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-foreground border border-border py-1 px-3.5 rounded-full hover:bg-muted transition-colors">
                  <span className="size-2 rounded-full bg-green-500 animate-pulse"></span>
                  {user.name.split(" ")[0].toUpperCase()}
                </Link>
                <div className="absolute right-0 top-full mt-1.5 w-44 origin-top-right rounded-md bg-background border border-border shadow-lg ring-1 ring-black/5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="py-1">
                    <div className="px-4 py-2 text-xs text-muted-foreground border-b border-border">
                      Signed in as <br />
                      <span className="font-semibold text-foreground truncate block">{user.email}</span>
                    </div>
                    <Link
                      href="/profile"
                      className="block w-full text-left px-4 py-2 text-xs font-bold uppercase tracking-wider text-foreground hover:bg-muted"
                    >
                      My Profile
                    </Link>
                    <Link
                      href="/orders"
                      className="block w-full text-left px-4 py-2 text-xs font-bold uppercase tracking-wider text-foreground hover:bg-muted"
                    >
                      Order History
                    </Link>
                    <button
                      onClick={logout}
                      className="block w-full text-left px-4 py-2 text-xs font-bold uppercase tracking-wider text-destructive hover:bg-muted border-t border-border mt-1"
                    >
                      Sign out
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <Link href="/profile">
                <Button
                  variant="default"
                  size="sm"
                  className="rounded-full bg-foreground text-background hover:bg-foreground/90 font-bold px-4 tracking-wider text-[10px] h-9 uppercase gap-1.5"
                >
                  <User className="size-4" />
                  Account
                </Button>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed inset-y-0 left-0 z-50 w-full max-w-xs bg-background p-6 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-border">
                  <span className="text-lg font-bold tracking-wider">URBAN THREADS</span>
                  <button
                    type="button"
                    className="text-foreground -m-2.5 p-2.5 rounded-full hover:bg-muted"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <X className="size-6" />
                  </button>
                </div>

                <div className="mt-8 space-y-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block text-sm font-bold uppercase tracking-widest text-foreground/80 hover:text-zinc-500 transition-colors py-2"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Mobile Auth Button */}
              <div className="pt-6 border-t border-border">
                {user ? (
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      Logged in as <strong className="text-foreground">{user.name}</strong>
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                      className="w-full text-destructive hover:bg-destructive/10"
                    >
                      Log Out
                    </Button>
                  </div>
                ) : (
                  <Button
                    onClick={() => {
                      setAuthOpen(true);
                      setMobileMenuOpen(false);
                    }}
                    className="w-full bg-foreground text-background hover:bg-foreground/90 py-2.5"
                  >
                    <User className="size-4 mr-2" />
                    Sign In
                  </Button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Global Interactive Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setSearchOpen(false);
                setSearchQuery("");
              }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative mx-auto mt-20 max-w-2xl overflow-hidden rounded-xl bg-background border border-border shadow-2xl p-6"
            >
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex flex-1 items-center gap-3">
                  <Search className="size-5 text-muted-foreground" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Search collections, apparel, accessories..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full border-none bg-transparent py-1 text-base text-foreground outline-none placeholder:text-muted-foreground"
                  />
                </div>
                <button
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery("");
                  }}
                  className="rounded-full p-1.5 hover:bg-muted text-muted-foreground"
                >
                  <X className="size-5" />
                </button>
              </div>

              {/* Search Results Display */}
              <div className="mt-4 max-h-96 overflow-y-auto">
                {searchQuery.trim() === "" ? (
                  <div className="py-8 text-center text-sm text-muted-foreground">
                    Type a query to search for products. Try <span className="font-semibold text-foreground">coat</span> or <span className="font-semibold text-foreground">accessories</span>.
                  </div>
                ) : searchResults.length === 0 ? (
                  <div className="py-8 text-center text-sm text-muted-foreground">
                    No results found for &quot;{searchQuery}&quot;.
                  </div>
                ) : (
                  <div className="divide-y divide-border">
                    {searchResults.map((product) => (
                      <Link
                        key={product.id}
                        href={`#p-${product.id}`}
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchQuery("");
                          // Smooth scroll to product if visible on page
                          const elem = document.getElementById(product.id);
                          if (elem) elem.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="flex items-center justify-between py-3 hover:bg-muted/50 px-2 rounded-md transition-colors group"
                      >
                        <div className="flex items-center gap-4">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="size-12 rounded object-cover"
                          />
                          <div>
                            <h4 className="text-sm font-semibold text-foreground">{product.name}</h4>
                            <p className="text-xs text-muted-foreground capitalize">{product.category}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-foreground">
                            ₹{product.discountPrice || product.price}
                          </span>
                          <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
