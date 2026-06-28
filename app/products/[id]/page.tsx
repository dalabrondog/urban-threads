"use client";

import React, { useState, useEffect, useMemo, use } from "react";
import { Star, Heart, ShoppingBag, Plus, Minus, ArrowLeft, ShieldCheck, Truck, RotateCcw, MessageSquare, PlusCircle } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ProductCard } from "@/components/product/product-card";
import { useShop, Product } from "@/context/shop-context";
import productsData from "@/data/products.json";

// Import drawer/modal components to ensure state triggers render overlays
import { CartDrawer } from "@/components/cart/cart-drawer";
import { WishlistDrawer } from "@/components/product/wishlist-drawer";
import { QuickViewModal } from "@/components/product/quick-view-modal";
import { AuthModal } from "@/components/layout/auth-modal";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const productId = resolvedParams.id;

  const {
    addToCart,
    wishlist,
    toggleWishlist,
    addRecentlyViewed,
    reviews,
    addReview
  } = useShop();

  // Find product by ID
  const product = (productsData as Product[]).find((p) => p.id === productId);

  // States
  const [selectedImage, setSelectedImage] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);

  // Zoom State
  const [zoomStyle, setZoomStyle] = useState({ transformOrigin: "center" });
  const [isZoomed, setIsZoomed] = useState(false);

  // Review states
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  // Set default values when product loads
  useEffect(() => {
    if (product) {
      addRecentlyViewed(product.id);
      setSelectedImage(product.image);
      if (product.sizes && product.sizes.length > 0) {
        setSelectedSize(product.sizes[0]);
      }
      if (product.colors && product.colors.length > 0) {
        setSelectedColor(product.colors[0].name);
      }
      setQuantity(1);
    }
  }, [product]);

  // Load reviews from context
  const productReviews = useMemo(() => {
    if (!product) return [];
    return reviews[product.id] || [];
  }, [reviews, product]);

  // Calculate average rating dynamically
  const averageRating = useMemo(() => {
    if (!product) return 0;
    if (productReviews.length === 0) return product.rating;
    const totalRating = productReviews.reduce((sum, r) => sum + r.rating, 0);
    return Number((totalRating / productReviews.length).toFixed(1));
  }, [productReviews, product]);

  // Calculate rating breakdown
  const ratingBreakdown = useMemo(() => {
    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    productReviews.forEach((r) => {
      const ratingKey = Math.floor(r.rating) as 5 | 4 | 3 | 2 | 1;
      if (counts[ratingKey] !== undefined) {
        counts[ratingKey]++;
      }
    });
    const total = productReviews.length || 1;
    return {
      5: Math.round((counts[5] / total) * 100),
      4: Math.round((counts[4] / total) * 100),
      3: Math.round((counts[3] / total) * 100),
      2: Math.round((counts[2] / total) * 100),
      1: Math.round((counts[1] / total) * 100),
    };
  }, [productReviews]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col justify-between bg-background font-sans">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center py-20 text-center px-4">
          <h2 className="text-2xl font-bold text-foreground">PRODUCT NOT FOUND</h2>
          <p className="text-sm text-muted-foreground mt-2 max-w-sm">
            We couldn&apos;t find the style you were looking for. It may have been discontinued or moved.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground text-background hover:bg-foreground/90 py-2.5 px-6 font-semibold text-xs tracking-wider"
          >
            <ArrowLeft className="size-4" />
            Back to Products
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  // Price Calculation
  const price = product.price;
  const discountPrice = product.discountPrice;
  const isSale = product.isSale && discountPrice;
  const activePrice = isSale ? discountPrice : price;
  const isFavorited = wishlist.includes(product.id);

  // Filter Related Products (same category, excluding current product, max 4 items)
  const relatedProducts = (productsData as Product[])
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor, selectedSize);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) return;
    addReview(product.id, reviewRating, reviewComment, reviewName);
    setReviewName("");
    setReviewComment("");
    setReviewRating(5);
  };

  // Cursor panning image zoom
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({ transformOrigin: `${x}% ${y}%` });
  };

  const imagesGallery = [
    product.image,
    product.imageAlt || "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=60"
  ];

  return (
    <div className="relative flex flex-col min-h-screen bg-background font-sans">
      {/* Shared Navigation */}
      <Navbar />

      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-10">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-blue-600 uppercase tracking-widest transition-colors"
          >
            <ArrowLeft className="size-4" />
            Back to Shop
          </Link>
        </div>

        {/* Product Details Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Image Gallery with Panning Zoom */}
          <div className="space-y-4">
            <div
              className="aspect-[3/4] w-full overflow-hidden rounded-2xl bg-muted border border-border/50 relative cursor-zoom-in group"
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => {
                setIsZoomed(false);
                setZoomStyle({ transformOrigin: "center" });
              }}
              onMouseMove={handleMouseMove}
            >
              <img
                src={selectedImage || product.image}
                alt={product.name}
                style={isZoomed ? { transform: "scale(2)", ...zoomStyle } : {}}
                className="w-full h-full object-cover object-center transition-transform duration-200"
              />
              {product.tag && (
                <span className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded">
                  {product.tag}
                </span>
              )}
            </div>

            {/* Gallery Thumbnails */}
            <div className="grid grid-cols-4 gap-4">
              {imagesGallery.map((imgUrl, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(imgUrl)}
                  className={`aspect-[3/4] rounded-lg overflow-hidden border-2 bg-muted transition-all ${
                    selectedImage === imgUrl ? "border-blue-600 scale-95" : "border-border/60 hover:border-zinc-400"
                  }`}
                >
                  <img src={imgUrl} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover object-center animate-fade-in" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Information Panel */}
          <div className="space-y-8">
            <div>
              {/* Category */}
              <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">
                {product.category}
              </span>

              {/* Name */}
              <h1 className="text-3xl font-extrabold tracking-tight text-foreground mt-2 leading-tight uppercase">
                {product.name}
              </h1>

              {/* Rating & Review details */}
              <div className="mt-3 flex items-center gap-2">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`size-4 ${
                        i < Math.floor(averageRating)
                          ? "fill-current"
                          : "stroke-current text-zinc-300 dark:text-zinc-700"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-medium text-muted-foreground">
                  {averageRating} ({productReviews.length} customer reviews)
                </span>
              </div>

              {/* Price Details */}
              <div className="mt-5 flex items-baseline gap-3 flex-wrap">
                {isSale ? (
                  <>
                    <span className="text-3xl font-extrabold text-blue-600">
                      ₹{discountPrice}
                    </span>
                    <span className="text-lg line-through text-muted-foreground font-medium">
                      ₹{price}
                    </span>
                    <span className="text-xs font-bold text-green-600 dark:text-green-400 bg-green-500/10 px-2 py-0.5 rounded border border-green-500/15">
                      {Math.round(((price - discountPrice) / price) * 100)}% OFF
                    </span>
                  </>
                ) : (
                  <span className="text-3xl font-extrabold text-foreground">
                    ₹{price}
                  </span>
                )}
              </div>

              {/* Limited Stock Alert */}
              {(product.id === "p1" || product.id === "p8") && (
                <div className="bg-amber-600/5 text-amber-600 text-xs p-3 rounded-lg border border-amber-600/10 font-bold tracking-wide mt-4 flex items-center gap-2 animate-pulse">
                  <span>⚠️ Limited Stock: Only 3 items left of this exclusive style!</span>
                </div>
              )}
            </div>

            {/* Divider */}
            <div className="border-t border-border" />

            {/* Product Description */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold tracking-wider text-foreground uppercase">Description</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Product Options Color */}
            {product.colors && product.colors.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-bold tracking-wider text-foreground uppercase">
                  Selected Color: <span className="font-normal text-muted-foreground">{selectedColor}</span>
                </h3>
                <div className="flex items-center gap-2.5">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`size-8 rounded-full border-2 flex items-center justify-center transition-all ${
                        selectedColor === color.name
                          ? "border-blue-600 scale-105"
                          : "border-border hover:border-zinc-400"
                      }`}
                      style={{ padding: "2px" }}
                    >
                      <span
                        className="w-full h-full rounded-full border border-black/10"
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Product Options Size */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-bold tracking-wider text-foreground uppercase">
                  Selected Size: <span className="font-normal text-muted-foreground">{selectedSize}</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`h-10 px-5 text-xs font-bold border rounded-md transition-all ${
                        selectedSize === size
                          ? "border-blue-600 bg-blue-600/5 text-blue-600"
                          : "border-border hover:border-zinc-400 text-foreground"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity and Actions Hook */}
            <div className="space-y-4 pt-2">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                
                {/* Quantity adjust */}
                <div className="flex items-center border border-border rounded-md bg-muted/20 h-12 px-2 w-full sm:w-auto justify-between sm:justify-start">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:text-blue-600 text-muted-foreground transition-colors"
                  >
                    <Minus className="size-4" />
                  </button>
                  <span className="w-12 text-center font-bold text-sm text-foreground select-none">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:text-blue-600 text-muted-foreground transition-colors"
                  >
                    <Plus className="size-4" />
                  </button>
                </div>

                {/* Add to Cart CTA */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 w-full rounded-md bg-foreground text-background hover:bg-foreground/90 font-bold text-xs h-12 tracking-widest gap-2 cursor-pointer uppercase flex items-center justify-center transition-colors"
                >
                  <ShoppingBag className="size-4" />
                  Add to Shopping Bag
                </button>

                {/* Wishlist CTA */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`h-12 w-12 flex items-center justify-center border border-border rounded-md hover:bg-muted transition-colors shrink-0 ${
                    isFavorited ? "text-blue-600 bg-blue-600/5 border-blue-600" : "text-muted-foreground"
                  }`}
                >
                  <Heart className={`size-5 ${isFavorited ? "fill-current" : ""}`} />
                </button>
              </div>
            </div>

            {/* Assurances list */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-border/80">
              <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
                <Truck className="size-5 text-blue-600" />
                <span>Free shipping above ₹4,999</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
                <RotateCcw className="size-5 text-blue-600" />
                <span>30-Day Easy Returns</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
                <ShieldCheck className="size-5 text-blue-600" />
                <span>Secure SSL Payments</span>
              </div>
            </div>

          </div>
        </div>

        {/* Customer Reviews Section */}
        <section className="mt-20 pt-12 border-t border-border space-y-12">
          <div className="flex flex-col md:flex-row gap-8 items-start justify-between">
            <div className="space-y-4 max-w-sm w-full">
              <h2 className="text-xl font-bold tracking-tight text-foreground uppercase flex items-center gap-2">
                <MessageSquare className="size-5 text-blue-600" />
                Customer Reviews
              </h2>
              
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-foreground">{averageRating}</span>
                <span className="text-sm font-semibold text-muted-foreground">out of 5</span>
              </div>

              {/* Star details */}
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`size-4.5 ${i < Math.floor(averageRating) ? "fill-current" : "stroke-current text-zinc-300"}`}
                  />
                ))}
              </div>
              <p className="text-xs text-muted-foreground">Based on {productReviews.length} reviews</p>

              {/* Rating breakdown progress bars */}
              <div className="space-y-2 pt-2">
                {([5, 4, 3, 2, 1] as const).map((stars) => (
                  <div key={stars} className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="w-3 text-right">{stars}</span>
                    <Star className="size-3 text-amber-400 fill-current" />
                    <div className="flex-1 bg-border h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-blue-600 h-full rounded-full"
                        style={{ width: `${ratingBreakdown[stars] || 0}%` }}
                      />
                    </div>
                    <span className="w-8 text-right font-medium">{ratingBreakdown[stars] || 0}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Review Submission Form */}
            <div className="bg-muted/10 border border-border/80 p-6 rounded-2xl max-w-md w-full space-y-4">
              <h3 className="text-xs font-bold tracking-wider text-foreground uppercase flex items-center gap-1.5">
                <PlusCircle className="size-4 text-blue-600" />
                Write a Review
              </h3>
              
              <form onSubmit={handleReviewSubmit} className="space-y-3.5">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold tracking-wider text-foreground uppercase">Your Name</label>
                  <input
                    type="text"
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="Enter your name"
                    required
                    className="w-full bg-background border border-border focus:border-blue-600 rounded-md py-2 px-3 text-xs outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold tracking-wider text-foreground uppercase block">Rating</label>
                  <div className="flex items-center gap-1 text-amber-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setReviewRating(star)}
                        className="p-0.5 hover:scale-110 transition-transform cursor-pointer"
                      >
                        <Star className={`size-5 ${star <= reviewRating ? "fill-current" : "stroke-current text-zinc-300"}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold tracking-wider text-foreground uppercase">Comment</label>
                  <textarea
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="What did you think of the style, fit, and materials?"
                    rows={3}
                    required
                    className="w-full bg-background border border-border focus:border-blue-600 rounded-md py-2 px-3 text-xs outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-foreground text-background hover:bg-foreground/90 rounded text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  Submit Review
                </button>
              </form>
            </div>
          </div>

          {/* Reviews list */}
          <div className="space-y-6 max-w-3xl">
            {productReviews.length === 0 ? (
              <p className="text-xs text-muted-foreground italic">No customer reviews yet. Be the first to share your thoughts!</p>
            ) : (
              <div className="divide-y divide-border/60">
                {productReviews.map((r) => (
                  <div key={r.id} className="py-4 first:pt-0 last:pb-0 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <strong className="text-foreground text-sm font-semibold">{r.userName}</strong>
                      <span className="text-muted-foreground">{r.date}</span>
                    </div>
                    <div className="flex items-center text-amber-400 gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`size-3.5 ${i < r.rating ? "fill-current" : "stroke-current text-zinc-200"}`} />
                      ))}
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{r.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <section className="mt-20 pt-12 border-t border-border">
            <h2 className="text-xl font-bold tracking-tight text-foreground uppercase mb-8">
              YOU MAY ALSO LIKE
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

      </main>

      {/* Shared Footer */}
      <Footer />

      {/* Slide-out Drawers & Modal Panels */}
      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <AuthModal />
    </div>
  );
}
