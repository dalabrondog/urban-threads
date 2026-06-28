"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, ArrowUpDown, RefreshCw, X, Star } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ProductCard } from "@/components/product/product-card";
import { Product } from "@/context/shop-context";
import productsData from "@/data/products.json";

// Import drawer/modal components to ensure state triggers render overlays
import { CartDrawer } from "@/components/cart/cart-drawer";
import { WishlistDrawer } from "@/components/product/wishlist-drawer";
import { QuickViewModal } from "@/components/product/quick-view-modal";
import { AuthModal } from "@/components/layout/auth-modal";

function ProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Read initial states from URL params
  const categoryParam = searchParams.get("category") || "all";
  const newParam = searchParams.get("new") === "true";
  const saleParam = searchParams.get("sale") === "true";
  const searchParam = searchParams.get("search") || "";

  // Component States
  const [searchQuery, setSearchQuery] = useState(searchParam);
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [maxPrice, setMaxPrice] = useState(10000); // Max product price in INR is ₹9,999
  const [sortBy, setSortBy] = useState("featured"); // featured, price-asc, price-desc, rated, newest
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  // Advanced Filter States
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [minRating, setMinRating] = useState<number>(0);

  // Sync state if URL changes (e.g. clicking nav links)
  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);

  useEffect(() => {
    setSearchQuery(searchParam);
  }, [searchParam]);

  useEffect(() => {
    if (newParam) setSortBy("newest");
  }, [newParam]);

  // Categories metadata
  const categoriesList = [
    { id: "all", name: "All Collections" },
    { id: "men", name: "Men" },
    { id: "women", name: "Women" },
    { id: "shoes", name: "Shoes" },
    { id: "accessories", name: "Accessories" },
  ];

  // Sorting metadata
  const sortOptions = [
    { id: "featured", name: "Featured" },
    { id: "newest", name: "Newest Arrivals" },
    { id: "price-asc", name: "Price: Low to High" },
    { id: "price-desc", name: "Price: High to Low" },
    { id: "rated", name: "Best Rated" },
  ];

  // Size Options list
  const sizeOptions = ["XS", "S", "M", "L", "XL", "7", "8", "9", "10", "11", "12"];

  // Color Options list
  const colorOptions = [
    { name: "Beige", hex: "#d7ccc8" },
    { name: "Classic Black", hex: "#09090b" },
    { name: "Heather Gray", hex: "#e4e4e7" },
    { name: "Cobalt Blue", hex: "#2563eb" },
    { name: "Charcoal", hex: "#27272a" },
    { name: "Off-White", hex: "#f4f4f5" },
    { name: "Deep Navy", hex: "#1e3a8a" },
    { name: "Emerald", hex: "#064e3b" },
    { name: "Stealth Black", hex: "#18181b" },
    { name: "Tan Leather", hex: "#78350f" },
    { name: "Saddle Brown", hex: "#92400e" },
    { name: "Taupe", hex: "#a1a1aa" },
    { name: "Glossy Black", hex: "#09090b" },
    { name: "Tortoise Shell", hex: "#451a03" },
  ];

  const handleSizeToggle = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const handleColorToggle = (colorName: string) => {
    setSelectedColors((prev) =>
      prev.includes(colorName) ? prev.filter((c) => c !== colorName) : [...prev, colorName]
    );
  };

  // Filter & Sort Logic
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...(productsData as Product[])];

    // Category Filter
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // New Filter
    if (newParam) {
      result = result.filter((p) => p.isNew);
    }

    // Sale Filter
    if (saleParam) {
      result = result.filter((p) => p.isSale);
    }

    // Search Query
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // Price Filter
    result = result.filter((p) => {
      const activePrice = p.discountPrice || p.price;
      return activePrice <= maxPrice;
    });

    // Rating Filter
    if (minRating > 0) {
      result = result.filter((p) => p.rating >= minRating);
    }

    // Size Filter
    if (selectedSizes.length > 0) {
      result = result.filter((p) =>
        p.sizes?.some((s) => selectedSizes.includes(s))
      );
    }

    // Color Filter
    if (selectedColors.length > 0) {
      result = result.filter((p) =>
        p.colors?.some((c) => selectedColors.includes(c.name))
      );
    }

    // Sorting
    if (sortBy === "price-asc") {
      result.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
    } else if (sortBy === "rated") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "newest") {
      result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (sortBy === "featured") {
      // featured ranks items with tag (Exclusive, Best Seller) higher
      result.sort((a, b) => (b.tag ? 1 : 0) - (a.tag ? 1 : 0));
    }

    return result;
  }, [selectedCategory, newParam, saleParam, searchQuery, maxPrice, minRating, selectedSizes, selectedColors, sortBy]);

  // Reset all filters helper
  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setMaxPrice(10000);
    setSortBy("featured");
    setSelectedSizes([]);
    setSelectedColors([]);
    setMinRating(0);
    router.push("/products");
  };

  const isFiltersActive = selectedCategory !== "all" || searchQuery !== "" || maxPrice < 10000 || newParam || saleParam || selectedSizes.length > 0 || selectedColors.length > 0 || minRating > 0;

  return (
    <div className="relative flex flex-col min-h-screen bg-background font-sans">
      {/* Shared Navigation */}
      <Navbar />

      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-10">
        {/* Page Title & Info */}
        <div className="border-b border-border/80 pb-6 mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground uppercase">
              {selectedCategory === "all" ? "Shop All Collections" : `${selectedCategory} Collection`}
            </h1>
            <p className="text-xs text-muted-foreground mt-1.5 uppercase tracking-wider">
              Showing {filteredAndSortedProducts.length} results
            </p>
          </div>

          {/* Reset Filters Quick Button */}
          {isFiltersActive && (
            <button
              onClick={handleResetFilters}
              className="self-start sm:self-center flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline"
            >
              <RefreshCw className="size-3.5" />
              Reset Filters
            </button>
          )}
        </div>

        {/* Desktop Filter / Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* 1. Sidebar Filters (Desktop) */}
          <aside className="hidden lg:block space-y-8 border-r border-border/50 pr-6">
            
            {/* Search Input */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">Search</h3>
              <div className="relative flex items-center">
                <Search className="absolute left-3 size-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-muted/30 border border-border focus:border-blue-600 rounded-md py-2 pl-9 pr-4 text-sm text-foreground outline-none transition-colors"
                />
              </div>
            </div>

            {/* Category Filter list */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">Categories</h3>
              <div className="space-y-1.5">
                {categoriesList.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      router.push(cat.id === "all" ? "/products" : `/products?category=${cat.id}`);
                    }}
                    className={`w-full text-left py-1 text-sm transition-all hover:text-blue-600 flex items-center justify-between ${
                      selectedCategory === cat.id
                        ? "text-blue-600 font-semibold"
                        : "text-muted-foreground"
                    }`}
                  >
                    <span>{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter range */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">Max Price</h3>
                <span className="text-xs font-semibold text-blue-600 bg-blue-600/5 px-2 py-0.5 rounded border border-blue-600/10">
                  ₹{maxPrice}
                </span>
              </div>
              <input
                type="range"
                min="2000"
                max="10000"
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer h-1 bg-border rounded-lg appearance-none"
              />
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>₹2,000</span>
                <span>₹10,000</span>
              </div>
            </div>

            {/* Sizes checklist */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">Filter by Size</h3>
              <div className="flex flex-wrap gap-1.5">
                {sizeOptions.map((size) => {
                  const active = selectedSizes.includes(size);
                  return (
                    <button
                      key={size}
                      onClick={() => handleSizeToggle(size)}
                      className={`h-8 min-w-8 px-2 text-[10px] font-bold border rounded flex items-center justify-center transition-all ${
                        active
                          ? "border-blue-600 bg-blue-600/5 text-blue-600"
                          : "border-border hover:border-zinc-400 text-foreground"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Colors list */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">Filter by Color</h3>
              <div className="flex flex-wrap gap-2">
                {colorOptions.map((color) => {
                  const active = selectedColors.includes(color.name);
                  return (
                    <button
                      key={color.name}
                      onClick={() => handleColorToggle(color.name)}
                      className={`size-6 rounded-full border flex items-center justify-center transition-all ${
                        active ? "border-blue-600 scale-110 ring-2 ring-blue-600/20" : "border-border hover:border-zinc-400"
                      }`}
                      style={{ padding: "1px" }}
                      title={color.name}
                    >
                      <span className="w-full h-full rounded-full border border-black/5" style={{ backgroundColor: color.hex }} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Ratings Filter */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">Minimum Rating</h3>
              <div className="space-y-1">
                {([4, 3, 0] as const).map((ratingVal) => (
                  <button
                    key={ratingVal}
                    onClick={() => setMinRating(ratingVal)}
                    className={`w-full text-left py-1 text-xs font-medium flex items-center gap-1.5 transition-colors hover:text-blue-600 ${
                      minRating === ratingVal ? "text-blue-600 font-bold" : "text-muted-foreground"
                    }`}
                  >
                    {ratingVal === 0 ? (
                      <span>All Ratings</span>
                    ) : (
                      <span className="flex items-center gap-1">
                        <span className="flex items-center text-amber-400">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`size-3 ${i < ratingVal ? "fill-current" : "stroke-current text-zinc-300"}`} />
                          ))}
                        </span>
                        <span>& Up</span>
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort Options */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">Sort By</h3>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-muted/40 border border-border focus:border-blue-600 rounded-md py-2 px-3 text-sm text-foreground outline-none transition-colors"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.name}
                  </option>
                ))}
              </select>
            </div>
          </aside>

          {/* Mobile Filter Toggle Panel & Sort Trigger */}
          <div className="lg:hidden flex items-center justify-between border border-border p-3 rounded-lg bg-muted/10 mb-2 gap-4">
            <button
              onClick={() => setShowFiltersMobile(true)}
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-foreground"
            >
              <SlidersHorizontal className="size-4 text-blue-600" />
              Filters
            </button>
            <div className="flex items-center gap-1.5">
              <ArrowUpDown className="size-3.5 text-blue-600" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border-none py-1 text-xs font-bold text-foreground outline-none"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 2. Responsive Products Grid */}
          <div className="lg:col-span-3">
            {filteredAndSortedProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <SlidersHorizontal className="size-12 text-muted-foreground stroke-[1.5] mb-4" />
                <h3 className="text-lg font-semibold text-foreground">No Products Found</h3>
                <p className="text-sm text-muted-foreground max-w-sm mt-1.5">
                  Try adjusting your filters, modifying your search query, or resetting search configurations.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="mt-6 rounded-full bg-foreground text-background hover:bg-foreground/90 py-2.5 px-6 font-semibold text-xs tracking-wider"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-10">
                {filteredAndSortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Shared Footer */}
      <Footer />

      {/* Slide-out Drawers & Modal Panels */}
      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <AuthModal />

      {/* Mobile collapsible filter menu overlay */}
      {showFiltersMobile && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            onClick={() => setShowFiltersMobile(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Drawer Body */}
          <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-background p-6 shadow-xl flex flex-col justify-between overflow-y-auto">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-border">
                <span className="text-sm font-bold uppercase tracking-wider">Filters</span>
                <button
                  onClick={() => setShowFiltersMobile(false)}
                  className="p-1.5 hover:bg-muted text-muted-foreground rounded-full"
                >
                  <X className="size-5" />
                </button>
              </div>

              {/* Mobile Search */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider">Search</h4>
                <div className="relative flex items-center">
                  <Search className="absolute left-3 size-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-muted/30 border border-border focus:border-blue-600 rounded-md py-2.5 pl-9 pr-4 text-sm outline-none"
                  />
                </div>
              </div>

              {/* Mobile Categories list */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider">Categories</h4>
                <div className="space-y-1.5">
                  {categoriesList.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        router.push(cat.id === "all" ? "/products" : `/products?category=${cat.id}`);
                      }}
                      className={`w-full text-left py-1 text-sm transition-all hover:text-blue-600 flex items-center justify-between ${
                        selectedCategory === cat.id
                          ? "text-blue-600 font-semibold"
                          : "text-muted-foreground"
                      }`}
                    >
                      <span>{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Price Slider */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider">Max Price</h4>
                  <span className="text-xs font-semibold text-blue-600 bg-blue-600/5 px-2 py-0.5 rounded border border-blue-600/10">
                    ₹{maxPrice}
                  </span>
                </div>
                <input
                  type="range"
                  min="2000"
                  max="10000"
                  step="500"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer h-1 bg-border rounded-lg appearance-none"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>₹2,000</span>
                  <span>₹10,000</span>
                </div>
              </div>

              {/* Mobile Sizes checklist */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider">Sizes</h4>
                <div className="flex flex-wrap gap-1.5">
                  {sizeOptions.map((size) => {
                    const active = selectedSizes.includes(size);
                    return (
                      <button
                        key={size}
                        onClick={() => handleSizeToggle(size)}
                        className={`h-8 min-w-8 px-2 text-[10px] font-bold border rounded flex items-center justify-center transition-all ${
                          active
                            ? "border-blue-600 bg-blue-600/5 text-blue-600"
                            : "border-border text-foreground"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Colors list */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider">Colors</h4>
                <div className="flex flex-wrap gap-2">
                  {colorOptions.map((color) => {
                    const active = selectedColors.includes(color.name);
                    return (
                      <button
                        key={color.name}
                        onClick={() => handleColorToggle(color.name)}
                        className={`size-6 rounded-full border flex items-center justify-center transition-all ${
                          active ? "border-blue-600 scale-110 ring-2 ring-blue-600/20" : "border-border"
                        }`}
                        style={{ padding: "1px" }}
                        title={color.name}
                      >
                        <span className="w-full h-full rounded-full border border-black/5" style={{ backgroundColor: color.hex }} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Rating selection */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider">Minimum Rating</h4>
                <div className="space-y-1">
                  {([4, 3, 0] as const).map((ratingVal) => (
                    <button
                      key={ratingVal}
                      onClick={() => setMinRating(ratingVal)}
                      className={`w-full text-left py-1 text-xs font-medium flex items-center gap-1.5 transition-colors hover:text-blue-600 ${
                        minRating === ratingVal ? "text-blue-600 font-bold" : "text-muted-foreground"
                      }`}
                    >
                      {ratingVal === 0 ? (
                        <span>All Ratings</span>
                      ) : (
                        <span className="flex items-center gap-1">
                          <span className="flex items-center text-amber-400">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`size-3 ${i < ratingVal ? "fill-current" : "stroke-current text-zinc-300"}`} />
                            ))}
                          </span>
                          <span>& Up</span>
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Clear All / Show Results buttons */}
            <div className="pt-6 border-t border-border mt-6 space-y-2">
              <button
                onClick={handleResetFilters}
                className="w-full py-2.5 border border-border hover:bg-muted text-foreground text-xs font-bold uppercase tracking-wider rounded-md transition-colors"
              >
                Clear Filters
              </button>
              <button
                onClick={() => setShowFiltersMobile(false)}
                className="w-full py-2.5 bg-foreground text-background hover:bg-foreground/90 text-xs font-bold uppercase tracking-wider rounded-md"
              >
                Show Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <div className="size-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}
