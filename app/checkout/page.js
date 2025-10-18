"use client";

import OrderForm from "@/components/OrderForm";

export default function CheckoutPage() {
  return (
    <section className="p-10 max-w-lg mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-indigo-600">Checkout</h2>
      <OrderForm />
    </section>
  );
}
