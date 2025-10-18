"use client";

import { useState, useEffect } from "react";
import CartSummary from "@/components/CartSummary";

export default function CartPage() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(stored);
  }, []);

  return (
    <section className="p-10">
      <h2 className="text-3xl font-bold mb-6 text-indigo-600">Your Cart</h2>
      <CartSummary cart={cart} />
    </section>
  );
}
