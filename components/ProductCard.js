"use client";

export default function ProductCard({ product }) {
  function addToCart() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((item) => item.id === product.id);
    if (existing) existing.quantity++;
    else cart.push({ ...product, quantity: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.name} added to cart!`);
  }

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-4 text-center">
      <div className="h-40 w-40 mx-auto flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="object-contain h-full w-full"
        />
      </div>
      <h3 className="text-lg font-semibold mt-2">{product.name}</h3>
      <p className="text-gray-500">{product.weight}</p>
      <p className="text-indigo-600 font-bold text-xl mt-2">₹{product.price}</p>
      <button
        onClick={addToCart}
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md mt-3"
      >
        Add to Cart
      </button>
    </div>
  );
}
