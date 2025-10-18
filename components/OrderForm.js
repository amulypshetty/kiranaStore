"use client";

export default function OrderForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your order will be confirmed shortly.");
    localStorage.removeItem("cart");
    window.location.href = "/";
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-lg p-6 rounded-xl flex flex-col gap-4"
    >
      <input
        type="text"
        placeholder="Full Name"
        required
        className="border p-3 rounded-md"
      />
      <input
        type="text"
        placeholder="Delivery Address"
        required
        className="border p-3 rounded-md"
      />
      <input
        type="tel"
        placeholder="Phone Number"
        required
        className="border p-3 rounded-md"
      />
      <button
        type="submit"
        className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-md font-semibold"
      >
        Place Order
      </button>
    </form>
  );
}
