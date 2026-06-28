"use client";

import React, { useState, useMemo, useEffect } from "react";
import { ArrowLeft, CheckCircle, CreditCard, Landmark, Truck, Wallet, ShieldCheck, ShoppingBag, Gift } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { useShop, Order } from "@/context/shop-context";

// Drawers & Modals
import { CartDrawer } from "@/components/cart/cart-drawer";
import { WishlistDrawer } from "@/components/product/wishlist-drawer";
import { QuickViewModal } from "@/components/product/quick-view-modal";
import { AuthModal } from "@/components/layout/auth-modal";

export default function CheckoutPage() {
  const {
    cart,
    clearCart,
    couponCode,
    couponDiscount,
    couponType,
    applyCoupon,
    removeCoupon,
    addOrder,
    user
  } = useShop();
  
  const router = useRouter();

  // Form States
  const [fullName, setFullName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod"); // cod, upi, card

  // Additional options
  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard");
  const [giftWrap, setGiftWrap] = useState(false);
  const [orderNotes, setOrderNotes] = useState("");
  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState("");

  // Payment mock fields
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  // System States
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [estimatedDeliveryDate, setEstimatedDeliveryDate] = useState("");
  const [loading, setLoading] = useState(false);

  // Sync user info if logged in
  useEffect(() => {
    if (user) {
      setFullName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  // Pricing calculations
  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const price = item.product.discountPrice || item.product.price;
      return sum + price * item.quantity;
    }, 0);
  }, [cart]);

  // Discount calculation
  const discountAmount = useMemo(() => {
    if (!couponCode) return 0;
    if (couponType === "percent") {
      return Math.round(subtotal * (couponDiscount / 100));
    }
    if (couponType === "flat") {
      return Math.min(couponDiscount, subtotal);
    }
    return 0;
  }, [subtotal, couponCode, couponDiscount, couponType]);

  // Shipping cost calculation
  const shippingCost = useMemo(() => {
    if (shippingMethod === "express") return 250;
    // Standard shipping is free on orders >= 4999 or when FREESHIP is active
    if (couponCode === "FREESHIP" || subtotal - discountAmount >= 4999 || subtotal === 0) return 0;
    return 150;
  }, [subtotal, discountAmount, shippingMethod, couponCode]);

  // Gift wrap cost
  const giftWrapCost = giftWrap ? 50 : 0;

  // Final Total
  const totalAmount = Math.max(0, subtotal - discountAmount + shippingCost + giftWrapCost);

  // Apply Promo Code
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError("");
    if (!couponInput.trim()) return;
    const errorMsg = applyCoupon(couponInput, subtotal);
    if (errorMsg) {
      setCouponError(errorMsg);
    } else {
      setCouponInput("");
    }
  };

  // Generate random order ID & estimated delivery date
  const generateOrderDetails = () => {
    const randomId = "UT-" + Math.floor(100000 + Math.random() * 900000);
    setOrderId(randomId);

    const deliveryMin = new Date();
    const deliveryMax = new Date();

    if (shippingMethod === "express") {
      deliveryMin.setDate(deliveryMin.getDate() + 1);
      deliveryMax.setDate(deliveryMax.getDate() + 2);
    } else {
      deliveryMin.setDate(deliveryMin.getDate() + 3);
      deliveryMax.setDate(deliveryMax.getDate() + 5);
    }

    const options: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'short', day: 'numeric' };
    const dateStr = `${deliveryMin.toLocaleDateString('en-US', options)} - ${deliveryMax.toLocaleDateString('en-US', options)}`;
    setEstimatedDeliveryDate(dateStr);
    return { randomId, dateStr };
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    // Validations
    if (!fullName.trim()) errors.fullName = "Full name is required.";
    if (!email.trim() || !email.includes("@")) errors.email = "Valid email address is required.";
    if (!phone.trim() || phone.length < 10) errors.phone = "Valid 10-digit phone number is required.";
    if (!address.trim()) errors.address = "Address is required.";
    if (!city.trim()) errors.city = "City is required.";
    if (!state.trim()) errors.state = "State is required.";
    if (!pinCode.trim() || pinCode.length !== 6) errors.pinCode = "Valid 6-digit PIN code is required.";

    if (paymentMethod === "upi" && !upiId.trim()) {
      errors.upiId = "UPI ID is required.";
    }
    if (paymentMethod === "card") {
      if (!cardNumber.trim() || cardNumber.length < 16) errors.cardNumber = "Card number must be 16 digits.";
      if (!cardExpiry.trim()) errors.cardExpiry = "Expiry date is required.";
      if (!cardCvv.trim() || cardCvv.length < 3) errors.cardCvv = "CVV must be 3 or 4 digits.";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      window.scrollTo({ top: 120, behavior: "smooth" });
      return;
    }

    setFormErrors({});
    setLoading(true);

    // Place Order process
    setTimeout(() => {
      setLoading(false);
      const details = generateOrderDetails();
      
      // Save order locally
      const orderPayload: Order = {
        id: details.randomId,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        items: cart.map(i => ({
          productId: i.product.id,
          name: i.product.name,
          price: i.product.discountPrice || i.product.price,
          quantity: i.quantity,
          selectedColor: i.selectedColor,
          selectedSize: i.selectedSize,
          image: i.product.image
        })),
        subtotal,
        shipping: shippingCost,
        discount: discountAmount,
        couponCode: couponCode || undefined,
        total: totalAmount,
        address: {
          fullName,
          email,
          phone,
          address,
          city,
          state,
          pinCode
        },
        shippingMethod,
        giftWrap,
        notes: orderNotes || undefined,
        status: 'Processing',
        estimatedDelivery: details.dateStr
      };

      addOrder(orderPayload);
      setIsSuccess(true);
      clearCart();
      removeCoupon();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex flex-col justify-between bg-background font-sans">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center py-20 text-center px-4 max-w-xl mx-auto space-y-6">
          <div className="size-16 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center border border-green-500/25 animate-bounce">
            <CheckCircle className="size-10 stroke-[2.5]" />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-extrabold text-foreground tracking-tight">ORDER SUCCESSFUL!</h2>
            <p className="text-sm text-muted-foreground">
              Thank you for shopping with Urban Threads. Your order has been placed.
            </p>
          </div>

          <div className="w-full bg-muted/30 border border-border/80 rounded-2xl p-6 text-left space-y-4">
            <div className="flex justify-between border-b border-border/60 pb-3 text-sm">
              <span className="text-muted-foreground">Order ID</span>
              <span className="font-bold text-foreground tracking-wider">{orderId}</span>
            </div>
            <div className="flex justify-between border-b border-border/60 pb-3 text-sm">
              <span className="text-muted-foreground">Estimated Delivery</span>
              <span className="font-semibold text-foreground">{estimatedDeliveryDate}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Delivery Method</span>
              <span className="font-medium text-foreground capitalize">{shippingMethod} Delivery</span>
            </div>
            {giftWrap && (
              <div className="flex justify-between text-sm text-blue-600 font-medium pt-1 border-t border-border/40">
                <span>🎁 Gift Wrapped</span>
                <span>Yes</span>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row w-full gap-3 pt-4">
            <Link
              href="/orders"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-border hover:bg-muted text-foreground py-3 px-8 font-semibold text-xs tracking-wider uppercase transition-colors"
            >
              View Order History
            </Link>
            <Link
              href="/products"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-foreground text-background hover:bg-foreground/90 py-3 px-8 font-semibold text-xs tracking-wider uppercase transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="relative flex flex-col min-h-screen bg-background font-sans">
      <Navbar />

      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-10">
        {/* Back Link */}
        <div className="mb-6">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-blue-600 uppercase tracking-widest transition-colors"
          >
            <ArrowLeft className="size-4" />
            Back to Shop
          </Link>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-foreground uppercase border-b border-border/80 pb-4 mb-8">
          Checkout
        </h1>

        {cart.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag className="size-16 text-muted/60 stroke-[1.5] mx-auto mb-4" />
            <h2 className="text-xl font-bold text-foreground">Your Cart is Empty</h2>
            <p className="text-sm text-muted-foreground mt-2 max-w-sm mx-auto">
              Please add items to your cart before proceeding to checkout.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground text-background hover:bg-foreground/90 py-2.5 px-6 font-semibold text-xs tracking-wider uppercase"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            
            {/* Form Column */}
            <form onSubmit={handlePlaceOrder} className="lg:col-span-3 space-y-8">
              
              {/* Shipping Information Section */}
              <div className="space-y-4">
                <h2 className="text-lg font-bold uppercase tracking-wider text-foreground">
                  Shipping Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-[10px] font-bold tracking-wider text-foreground uppercase">Full Name</label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className={`w-full bg-muted/20 border ${formErrors.fullName ? 'border-destructive' : 'border-border'} focus:border-blue-600 rounded-md py-2.5 px-3.5 text-sm outline-none transition-colors`}
                    />
                    {formErrors.fullName && <p className="text-xs text-destructive font-medium">{formErrors.fullName}</p>}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold tracking-wider text-foreground uppercase">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. name@example.com"
                      className={`w-full bg-muted/20 border ${formErrors.email ? 'border-destructive' : 'border-border'} focus:border-blue-600 rounded-md py-2.5 px-3.5 text-sm outline-none transition-colors`}
                    />
                    {formErrors.email && <p className="text-xs text-destructive font-medium">{formErrors.email}</p>}
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold tracking-wider text-foreground uppercase">Phone Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit number"
                      maxLength={10}
                      className={`w-full bg-muted/20 border ${formErrors.phone ? 'border-destructive' : 'border-border'} focus:border-blue-600 rounded-md py-2.5 px-3.5 text-sm outline-none transition-colors`}
                    />
                    {formErrors.phone && <p className="text-xs text-destructive font-medium">{formErrors.phone}</p>}
                  </div>

                  {/* Address */}
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-[10px] font-bold tracking-wider text-foreground uppercase">Delivery Address</label>
                    <textarea
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Flat, House no., Building, Street, Area"
                      rows={3}
                      className={`w-full bg-muted/20 border ${formErrors.address ? 'border-destructive' : 'border-border'} focus:border-blue-600 rounded-md py-2.5 px-3.5 text-sm outline-none transition-colors`}
                    />
                    {formErrors.address && <p className="text-xs text-destructive font-medium">{formErrors.address}</p>}
                  </div>

                  {/* City */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold tracking-wider text-foreground uppercase">City</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City"
                      className={`w-full bg-muted/20 border ${formErrors.city ? 'border-destructive' : 'border-border'} focus:border-blue-600 rounded-md py-2.5 px-3.5 text-sm outline-none transition-colors`}
                    />
                    {formErrors.city && <p className="text-xs text-destructive font-medium">{formErrors.city}</p>}
                  </div>

                  {/* State */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold tracking-wider text-foreground uppercase">State</label>
                    <input
                      type="text"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="State"
                      className={`w-full bg-muted/20 border ${formErrors.state ? 'border-destructive' : 'border-border'} focus:border-blue-600 rounded-md py-2.5 px-3.5 text-sm outline-none transition-colors`}
                    />
                    {formErrors.state && <p className="text-xs text-destructive font-medium">{formErrors.state}</p>}
                  </div>

                  {/* PIN Code */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold tracking-wider text-foreground uppercase">PIN Code</label>
                    <input
                      type="text"
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value)}
                      placeholder="6-digit PIN"
                      maxLength={6}
                      className={`w-full bg-muted/20 border ${formErrors.pinCode ? 'border-destructive' : 'border-border'} focus:border-blue-600 rounded-md py-2.5 px-3.5 text-sm outline-none transition-colors`}
                    />
                    {formErrors.pinCode && <p className="text-xs text-destructive font-medium">{formErrors.pinCode}</p>}
                  </div>
                </div>
              </div>

              {/* Shipping Method Section */}
              <div className="space-y-4 pt-4 border-t border-border">
                <h2 className="text-lg font-bold uppercase tracking-wider text-foreground">
                  Shipping Method
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Standard */}
                  <label className={`flex items-center justify-between border p-4 rounded-xl cursor-pointer transition-all ${
                    shippingMethod === "standard" ? "border-blue-600 bg-blue-600/5" : "border-border hover:bg-muted/10"
                  }`}>
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        checked={shippingMethod === "standard"}
                        onChange={() => setShippingMethod("standard")}
                        className="accent-blue-600"
                      />
                      <div>
                        <span className="text-sm font-bold text-foreground block">Standard Delivery</span>
                        <span className="text-xs text-muted-foreground">Arrives in 3–5 business days.</span>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-foreground">
                      {subtotal - discountAmount >= 4999 ? "FREE" : "₹150"}
                    </span>
                  </label>

                  {/* Express */}
                  <label className={`flex items-center justify-between border p-4 rounded-xl cursor-pointer transition-all ${
                    shippingMethod === "express" ? "border-blue-600 bg-blue-600/5" : "border-border hover:bg-muted/10"
                  }`}>
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        checked={shippingMethod === "express"}
                        onChange={() => setShippingMethod("express")}
                        className="accent-blue-600"
                      />
                      <div>
                        <span className="text-sm font-bold text-foreground block">Express Courier</span>
                        <span className="text-xs text-muted-foreground">Arrives in 1–2 business days.</span>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-foreground">₹250</span>
                  </label>
                </div>
              </div>

              {/* Additional Options */}
              <div className="space-y-4 pt-4 border-t border-border">
                <h2 className="text-lg font-bold uppercase tracking-wider text-foreground">
                  Order Options
                </h2>
                
                {/* Gift Wrap */}
                <label className="flex items-center gap-3 p-4 border border-border rounded-xl cursor-pointer hover:bg-muted/10 transition-colors">
                  <input
                    type="checkbox"
                    checked={giftWrap}
                    onChange={(e) => setGiftWrap(e.target.checked)}
                    className="accent-blue-600 size-4"
                  />
                  <Gift className="size-5 text-blue-600" />
                  <div>
                    <span className="text-sm font-bold text-foreground block">🎁 Add Premium Gift Wrap (+₹50)</span>
                    <span className="text-xs text-muted-foreground">Includes a sleek textured box and a personalized handwritten message card.</span>
                  </div>
                </label>

                {/* Order Notes */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold tracking-wider text-foreground uppercase">Order Notes (Optional)</label>
                  <textarea
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    placeholder="Notes about your delivery, e.g. code for gate access or specific location instructions."
                    rows={2}
                    className="w-full bg-muted/20 border border-border focus:border-blue-600 rounded-md py-2.5 px-3.5 text-sm outline-none"
                  />
                </div>
              </div>

              {/* Payment Section */}
              <div className="space-y-4 pt-4 border-t border-border">
                <h2 className="text-lg font-bold uppercase tracking-wider text-foreground">
                  Payment Option
                </h2>
                
                <div className="space-y-3">
                  {/* COD */}
                  <label className={`flex items-center justify-between border p-4 rounded-xl cursor-pointer transition-all ${
                    paymentMethod === "cod" ? "border-blue-600 bg-blue-600/5" : "border-border hover:bg-muted/10"
                  }`}>
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        value="cod"
                        checked={paymentMethod === "cod"}
                        onChange={() => setPaymentMethod("cod")}
                        className="accent-blue-600"
                      />
                      <div>
                        <span className="text-sm font-bold text-foreground block">Cash on Delivery (COD)</span>
                        <span className="text-xs text-muted-foreground">Pay cash when your order is delivered.</span>
                      </div>
                    </div>
                    <Wallet className="size-5 text-muted-foreground" />
                  </label>

                  {/* UPI */}
                  <label className={`flex items-center justify-between border p-4 rounded-xl cursor-pointer transition-all ${
                    paymentMethod === "upi" ? "border-blue-600 bg-blue-600/5" : "border-border hover:bg-muted/10"
                  }`}>
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        value="upi"
                        checked={paymentMethod === "upi"}
                        onChange={() => setPaymentMethod("upi")}
                        className="accent-blue-600"
                      />
                      <div>
                        <span className="text-sm font-bold text-foreground block">UPI / Instant Pay</span>
                        <span className="text-xs text-muted-foreground">Pay using Google Pay, PhonePe, or Paytm.</span>
                      </div>
                    </div>
                    <Landmark className="size-5 text-muted-foreground" />
                  </label>

                  {/* UPI input block */}
                  {paymentMethod === "upi" && (
                    <div className="pl-8 space-y-1.5">
                      <label className="text-[10px] font-bold tracking-wider text-foreground uppercase">UPI ID</label>
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="e.g. name@upi"
                        className={`w-full max-w-sm bg-muted/20 border ${formErrors.upiId ? 'border-destructive' : 'border-border'} focus:border-blue-600 rounded-md py-2 px-3 text-sm outline-none`}
                      />
                      {formErrors.upiId && <p className="text-xs text-destructive font-medium">{formErrors.upiId}</p>}
                    </div>
                  )}

                  {/* Card */}
                  <label className={`flex items-center justify-between border p-4 rounded-xl cursor-pointer transition-all ${
                    paymentMethod === "card" ? "border-blue-600 bg-blue-600/5" : "border-border hover:bg-muted/10"
                  }`}>
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        value="card"
                        checked={paymentMethod === "card"}
                        onChange={() => setPaymentMethod("card")}
                        className="accent-blue-600"
                      />
                      <div>
                        <span className="text-sm font-bold text-foreground block">Credit / Debit Card</span>
                        <span className="text-xs text-muted-foreground">All secure networks supported.</span>
                      </div>
                    </div>
                    <CreditCard className="size-5 text-muted-foreground" />
                  </label>

                  {/* Card details input block */}
                  {paymentMethod === "card" && (
                    <div className="pl-8 grid grid-cols-2 gap-4 max-w-md">
                      {/* Number */}
                      <div className="col-span-2 space-y-1.5">
                        <label className="text-[10px] font-bold tracking-wider text-foreground uppercase">Card Number</label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="4111 2222 3333 4444"
                          maxLength={16}
                          className={`w-full bg-muted/20 border ${formErrors.cardNumber ? 'border-destructive' : 'border-border'} focus:border-blue-600 rounded-md py-2 px-3 text-sm outline-none`}
                        />
                        {formErrors.cardNumber && <p className="text-xs text-destructive font-medium">{formErrors.cardNumber}</p>}
                      </div>

                      {/* Expiry */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold tracking-wider text-foreground uppercase">Expiry Date</label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="MM/YY"
                          maxLength={5}
                          className={`w-full bg-muted/20 border ${formErrors.cardExpiry ? 'border-destructive' : 'border-border'} focus:border-blue-600 rounded-md py-2 px-3 text-sm outline-none`}
                        />
                        {formErrors.cardExpiry && <p className="text-xs text-destructive font-medium">{formErrors.cardExpiry}</p>}
                      </div>

                      {/* CVV */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold tracking-wider text-foreground uppercase">CVV</label>
                        <input
                          type="password"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          placeholder="123"
                          maxLength={4}
                          className={`w-full bg-muted/20 border ${formErrors.cardCvv ? 'border-destructive' : 'border-border'} focus:border-blue-600 rounded-md py-2 px-3 text-sm outline-none`}
                        />
                        {formErrors.cardCvv && <p className="text-xs text-destructive font-medium">{formErrors.cardCvv}</p>}
                      </div>
                    </div>
                  )}

                </div>
              </div>
            </form>

            {/* Summary Column */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-muted/10 border border-border rounded-2xl p-6 sticky top-24 space-y-6">
                <h2 className="text-base font-bold uppercase tracking-wider text-foreground">
                  Order Summary
                </h2>

                {/* Product List */}
                <div className="divide-y divide-border/60 max-h-60 overflow-y-auto pr-1">
                  {cart.map((item, idx) => {
                    const price = item.product.discountPrice || item.product.price;
                    return (
                      <div key={idx} className="flex py-3 first:pt-0 last:pb-0 items-center justify-between text-sm">
                        <div className="flex items-center gap-3">
                          <div className="size-12 rounded border border-border overflow-hidden bg-muted">
                            <img src={item.product.image} alt={item.product.name} className="size-full object-cover" />
                          </div>
                          <div>
                            <span className="font-semibold text-foreground line-clamp-1 max-w-[150px]">{item.product.name}</span>
                            <span className="text-[10px] text-muted-foreground block">
                              Size: {item.selectedSize || "N/A"} | Color: {item.selectedColor || "N/A"}
                            </span>
                            <span className="text-xs font-medium text-muted-foreground">Qty: {item.quantity}</span>
                          </div>
                        </div>
                        <span className="font-bold text-foreground">₹{price * item.quantity}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Promo Code Input Block */}
                <div className="border-t border-border/80 pt-4 space-y-2">
                  <span className="text-[10px] font-bold tracking-wider text-foreground uppercase">Promo Code</span>
                  {couponCode ? (
                    <div className="flex items-center justify-between bg-green-500/5 border border-green-500/25 px-3 py-2 rounded-md">
                      <div className="text-xs">
                        <span className="font-bold text-green-600">{couponCode}</span>
                        <span className="text-[10px] text-muted-foreground block">
                          {couponType === "percent" ? `${couponDiscount}% Discount Applied` : (couponType === "flat" ? `₹${couponDiscount} Off Applied` : "Free Shipping Applied")}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={removeCoupon}
                        className="text-xs font-bold text-destructive hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="e.g. WELCOME10"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        className="flex-1 bg-background border border-border focus:border-blue-600 rounded-md py-1.5 px-3 text-xs outline-none uppercase"
                      />
                      <button
                        type="submit"
                        className="bg-foreground text-background hover:bg-foreground/90 font-bold text-[10px] px-4 py-1.5 rounded-md uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        Apply
                      </button>
                    </form>
                  )}
                  {couponError && <p className="text-[11px] text-destructive font-medium">{couponError}</p>}
                  <div className="text-[9px] text-muted-foreground uppercase tracking-wider flex gap-3 pt-1">
                    <span>WELCOME10 (10% Off)</span>
                    <span>SAVE500 (₹500 Off)</span>
                    <span>FREESHIP</span>
                  </div>
                </div>

                {/* Cost Computations */}
                <div className="space-y-2 text-xs border-t border-border/80 pt-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-semibold text-foreground">₹{subtotal}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Promo Discount ({couponCode})</span>
                      <span>-₹{discountAmount}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping Cost ({shippingMethod})</span>
                    <span className="font-semibold text-foreground">
                      {shippingCost === 0 ? <span className="text-green-600 font-bold uppercase">Free</span> : `₹${shippingCost}`}
                    </span>
                  </div>
                  {giftWrap && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Premium Gift Wrap</span>
                      <span className="font-semibold text-foreground">₹50</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-extrabold border-t border-border/80 pt-3 text-foreground">
                    <span>Total Amount</span>
                    <span className="text-blue-600">₹{totalAmount}</span>
                  </div>
                </div>

                {/* Place Order CTA */}
                <button
                  onClick={handlePlaceOrder}
                  disabled={loading}
                  className="w-full rounded-md bg-foreground text-background hover:bg-foreground/90 font-bold text-xs h-11 tracking-widest cursor-pointer uppercase flex items-center justify-center transition-colors animate-fade-in"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="size-3.5 border-2 border-background border-t-transparent rounded-full animate-spin"></span>
                      PLACING ORDER...
                    </span>
                  ) : (
                    "Place Order"
                  )}
                </button>

                {/* Assurances */}
                <div className="flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground pt-2 border-t border-border/40">
                  <ShieldCheck className="size-4 text-blue-600" />
                  <span>256-Bit SSL Secured Encryption</span>
                </div>

              </div>
            </div>

          </div>
        )}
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
