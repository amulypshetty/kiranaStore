"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cart")) || [];
    const total = stored.reduce((sum, item) => sum + item.quantity, 0);
    setCount(total);
  }, []);

  return (
    <header className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-4 sticky top-0 z-50 shadow">
      <nav className="flex justify-between items-center max-w-6xl mx-auto">
        <div className="font-bold text-xl flex items-center gap-2">
          🏪 Sharma Kirana
        </div>
        <div className="flex gap-6 items-center">
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Link href="/cart">
            🛒 Cart{" "}
            <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs ml-1">
              {count}
            </span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
