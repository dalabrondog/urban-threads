"use client";
import { supabase } from "@/lib/supabase";
import productsData from "@/data/products.json";
import React, { createContext, useContext, useState, useEffect } from "react";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  imageAlt?: string;
  category: string;
  tag?: string;
  isNew?: boolean;
  isSale?: boolean;
  discountPrice?: number;
  description: string;
  sizes?: string[];
  colors?: ProductColor[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
  image: string;
}

export interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  couponCode?: string;
  total: number;
  address: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pinCode: string;
  };
  shippingMethod: string;
  giftWrap: boolean;
  notes?: string;
  status: 'Processing' | 'Shipped' | 'Delivered';
  estimatedDelivery: string;
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface User {
  email: string;
  name: string;
}

interface ShopContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  searchOpen: boolean;
  cartOpen: boolean;
  wishlistOpen: boolean;
  quickViewOpen: boolean;
  quickViewProduct: Product | null;
  authOpen: boolean;
  user: User | null;
  toasts: Toast[];
  recentlyViewed: string[];
  reviews: Record<string, Review[]>;
  orders: Order[];
  savedAddresses: string[];
  couponCode: string;
  couponDiscount: number; // percentage or flat
  couponType: 'percent' | 'flat' | 'freeship' | null;
  addToCart: (product: Product, quantity?: number, color?: string, size?: string) => void;
  removeFromCart: (productId: string, color?: string, size?: string) => void;
  updateCartQuantity: (productId: string, quantity: number, color?: string, size?: string) => void;
  toggleWishlist: (productId: string) => void;
  setSearchOpen: (open: boolean) => void;
  setCartOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setQuickViewOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  setAuthOpen: (open: boolean) => void;
  login: (email: string, name: string) => void;
  logout: () => void;
  clearCart: () => void;
  addToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  removeToast: (id: string) => void;
  addRecentlyViewed: (productId: string) => void;
  addReview: (productId: string, rating: number, comment: string, userName: string) => void;
  addOrder: (order: Order) => void;
  applyCoupon: (code: string, cartSubtotal: number) => string | null; // returns error message or null if successful
  removeCoupon: () => void;
  addAddress: (address: string) => void;
  removeAddress: (index: number) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

// Initial Demo Reviews
const initialReviews: Record<string, Review[]> = {
  p1: [
    { id: "r1", userName: "Aarav Sharma", rating: 5, comment: "Absolutely worth the price. The trench coat fits perfectly and is highly water-repellent.", date: "June 12, 2026" },
    { id: "r2", userName: "Priya Patel", rating: 4, comment: "Very luxury feel. Spacing on the shoulders is comfortable, but it's slightly heavy.", date: "June 18, 2026" }
  ],
  p2: [
    { id: "r3", userName: "Rohan Das", rating: 5, comment: "Softest cashmere mockneck I've ever owned. Very premium materials, works great in heavy cold.", date: "May 25, 2026" }
  ],
  p3: [
    { id: "r4", userName: "Aditi Rao", rating: 5, comment: "Beautiful linen material. The tailored look is perfect for casual workspace layering.", date: "June 20, 2026" },
    { id: "r5", userName: "Ananya Sen", rating: 4, comment: "Clean lines and nice color. Needs steam ironing after washing, but otherwise perfect.", date: "June 22, 2026" }
  ],
  p5: [
    { id: "r6", userName: "Kabir Mehta", rating: 5, comment: "Incredibly light trainers. Breathable knit upper makes it perfect for daily commuting.", date: "June 05, 2026" }
  ]
};

// Mapper function to translate Postgres snake_case fields to frontend camelCase fields
function mapSupabaseToProduct(dbProduct: any): Product {
  return {
    id: dbProduct.id,
    name: dbProduct.name,
    price: dbProduct.price,
    rating: Number(dbProduct.rating),
    reviewsCount: dbProduct.reviews_count ?? 0,
    image: dbProduct.image,
    imageAlt: dbProduct.image_alt || undefined,
    category: dbProduct.category,
    tag: dbProduct.tag || undefined,
    isNew: dbProduct.is_new ?? false,
    isSale: dbProduct.is_sale ?? false,
    discountPrice: dbProduct.discount_price || undefined,
    description: dbProduct.description,
    sizes: dbProduct.sizes || [],
    colors: dbProduct.colors || []
  };
}

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(productsData as Product[]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [reviews, setReviews] = useState<Record<string, Review[]>>({});
  const [orders, setOrders] = useState<Order[]>([]);
  const [savedAddresses, setSavedAddresses] = useState<string[]>([]);

  // Coupon states
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponType, setCouponType] = useState<'percent' | 'flat' | 'freeship' | null>(null);

  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Helper: Trigger Toast
  const addToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto remove after 3.5 seconds
    setTimeout(() => {
      removeToast(id);
    }, 3500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Load state from localStorage on mount
  useEffect(() => {
    setMounted(true);
    try {
      const storedCart = localStorage.getItem("urban_threads_cart");
      const storedWishlist = localStorage.getItem("urban_threads_wishlist");
      const storedUser = localStorage.getItem("urban_threads_user");
      const storedViewed = localStorage.getItem("urban_threads_viewed");
      const storedReviews = localStorage.getItem("urban_threads_reviews");
      const storedOrders = localStorage.getItem("urban_threads_orders");
      const storedAddresses = localStorage.getItem("urban_threads_addresses");

      if (storedCart) setCart(JSON.parse(storedCart));
      if (storedWishlist) setWishlist(JSON.parse(storedWishlist));
      if (storedUser) setUser(JSON.parse(storedUser));
      if (storedViewed) setRecentlyViewed(JSON.parse(storedViewed));
      if (storedOrders) setOrders(JSON.parse(storedOrders));
      if (storedAddresses) setSavedAddresses(JSON.parse(storedAddresses));

      if (storedReviews) {
        setReviews(JSON.parse(storedReviews));
      } else {
        setReviews(initialReviews);
        localStorage.setItem("urban_threads_reviews", JSON.stringify(initialReviews));
      }
    } catch (e) {
      console.error("Error loading state from localStorage", e);
    }
  }, []);

  // Fetch products from Supabase on mount
  useEffect(() => {
    async function fetchProducts() {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*');

        if (error) {
          console.warn("Supabase fetch products error, using local fallback:", error);
          return;
        }

        if (data && data.length > 0) {
          const mapped = data.map(mapSupabaseToProduct);
          setProducts(mapped);
        } else {
          console.warn("Supabase fetch returned empty products list, using local fallback.");
        }
      } catch (e) {
        console.warn("Exception during fetching products from Supabase, using local fallback:", e);
      }
    }
    fetchProducts();
  }, []);

  // Sync state to localStorage on changes
  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("urban_threads_cart", JSON.stringify(cart));
  }, [cart, mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("urban_threads_wishlist", JSON.stringify(wishlist));
  }, [wishlist, mounted]);

  useEffect(() => {
    if (!mounted) return;
    if (user) {
      localStorage.setItem("urban_threads_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("urban_threads_user");
    }
  }, [user, mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("urban_threads_viewed", JSON.stringify(recentlyViewed));
  }, [recentlyViewed, mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("urban_threads_reviews", JSON.stringify(reviews));
  }, [reviews, mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("urban_threads_orders", JSON.stringify(orders));
  }, [orders, mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("urban_threads_addresses", JSON.stringify(savedAddresses));
  }, [savedAddresses, mounted]);

  const addToCart = (product: Product, quantity = 1, color?: string, size?: string) => {
    const itemColor = color || (product.colors && product.colors[0]?.name) || "Standard";
    const itemSize = size || (product.sizes && product.sizes[0]) || "Standard";

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedColor === itemColor &&
          item.selectedSize === itemSize
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }

      return [
        ...prev,
        {
          product,
          quantity,
          selectedColor: itemColor,
          selectedSize: itemSize,
        },
      ];
    });

    addToast(`Added ${quantity}x ${product.name} to Shopping Bag`, 'success');
  };

  const removeFromCart = (productId: string, color?: string, size?: string) => {
    const item = cart.find(
      (i) => i.product.id === productId && i.selectedColor === color && i.selectedSize === size
    );

    setCart((prev) =>
      prev.filter(
        (i) =>
          !(
            i.product.id === productId &&
            i.selectedColor === color &&
            i.selectedSize === size
          )
      )
    );

    if (item) {
      addToast(`Removed ${item.product.name} from Shopping Bag`, 'info');
    }
  };

  const updateCartQuantity = (
    productId: string,
    quantity: number,
    color?: string,
    size?: string
  ) => {
    if (quantity <= 0) {
      removeFromCart(productId, color, size);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId &&
          item.selectedColor === color &&
          item.selectedSize === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  const toggleWishlist = (productId: string) => {
    const isFav = wishlist.includes(productId);
    const prod = (productsData as Product[]).find(p => p.id === productId);

    setWishlist((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      return [...prev, productId];
    });

    if (prod) {
      addToast(
        isFav ? `Removed ${prod.name} from Wishlist` : `Added ${prod.name} to Wishlist`,
        isFav ? 'info' : 'success'
      );
    }
  };

  const login = (email: string, name: string) => {
    setUser({ email, name });
    setAuthOpen(false);
    addToast(`Welcome back, ${name}!`, 'success');
  };

  const logout = () => {
    setUser(null);
    addToast("Logged out successfully.", 'info');
  };

  const clearCart = () => {
    setCart([]);
  };

  // Add Recently Viewed
  const addRecentlyViewed = (productId: string) => {
    setRecentlyViewed((prev) => {
      // Remove duplicate if it exists, push to front
      const filtered = prev.filter((id) => id !== productId);
      const updated = [productId, ...filtered];
      return updated.slice(0, 8); // Keep max 8 items
    });
  };

  // Add Product Review
  const addReview = (productId: string, rating: number, comment: string, userName: string) => {
    const newReview: Review = {
      id: "r-" + Math.random().toString(36).substring(2, 9),
      userName,
      rating,
      comment,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    setReviews((prev) => {
      const prodReviews = prev[productId] || [];
      return {
        ...prev,
        [productId]: [newReview, ...prodReviews]
      };
    });

    addToast("Review submitted successfully! Thank you.", 'success');
  };

  // Add Completed Order
  const addOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
    addToast("Order placed successfully!", 'success');
  };

  // Apply Coupon Code
  const applyCoupon = (code: string, cartSubtotal: number) => {
    const normalizedCode = code.trim().toUpperCase();

    if (normalizedCode === "WELCOME10") {
      setCouponCode("WELCOME10");
      setCouponDiscount(10);
      setCouponType("percent");
      addToast("Promo code 'WELCOME10' applied: 10% Off!", 'success');
      return null;
    }

    if (normalizedCode === "SAVE500") {
      if (cartSubtotal < 1500) {
        addToast("SAVE500 requires minimum subtotal of ₹1,500.", 'error');
        return "SAVE500 requires minimum order value of ₹1,500.";
      }
      setCouponCode("SAVE500");
      setCouponDiscount(500);
      setCouponType("flat");
      addToast("Promo code 'SAVE500' applied: ₹500 Off!", 'success');
      return null;
    }

    if (normalizedCode === "FREESHIP") {
      setCouponCode("FREESHIP");
      setCouponDiscount(0);
      setCouponType("freeship");
      addToast("Promo code 'FREESHIP' applied: Free Shipping!", 'success');
      return null;
    }

    addToast("Invalid Promo Code.", 'error');
    return "The promo code entered is invalid or expired.";
  };

  const removeCoupon = () => {
    setCouponCode("");
    setCouponDiscount(0);
    setCouponType(null);
    addToast("Coupon code removed.", 'info');
  };

  // Address book controls
  const addAddress = (address: string) => {
    setSavedAddresses((prev) => [...prev, address]);
    addToast("Address added successfully.", 'success');
  };

  const removeAddress = (index: number) => {
    setSavedAddresses((prev) => prev.filter((_, idx) => idx !== index));
    addToast("Address deleted.", 'info');
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        cart,
        wishlist,
        searchOpen,
        cartOpen,
        wishlistOpen,
        quickViewOpen,
        quickViewProduct,
        authOpen,
        user,
        toasts,
        recentlyViewed,
        reviews,
        orders,
        savedAddresses,
        couponCode,
        couponDiscount,
        couponType,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        toggleWishlist,
        setSearchOpen,
        setCartOpen,
        setWishlistOpen,
        setQuickViewOpen,
        setQuickViewProduct,
        setAuthOpen,
        login,
        logout,
        clearCart,
        addToast,
        removeToast,
        addRecentlyViewed,
        addReview,
        addOrder,
        applyCoupon,
        removeCoupon,
        addAddress,
        removeAddress,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error("useShop must be used within a ShopProvider");
  }
  return context;
}
