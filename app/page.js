"use client";

import { useState } from "react";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main>
      <section className="hero text-center py-20 bg-gradient-to-br from-indigo-200 to-purple-200">
        <h1 className="text-4xl font-bold text-indigo-600 mb-4">
          Welcome to Sharma Kirana Store
        </h1>
        <p className="text-gray-600 mb-8">
          Fresh groceries delivered to your doorstep.
        </p>
        <div className="flex justify-center gap-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for products..."
            className="p-3 border rounded-lg w-80"
          />
        </div>
      </section>

      <section className="p-10 bg-gray-50">
        <h2 className="text-2xl font-semibold text-center mb-8">
          Popular Products
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </main>
  );
}
