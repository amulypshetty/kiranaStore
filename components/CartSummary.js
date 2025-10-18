export default function CartSummary({ cart }) {
  if (cart.length === 0) {
    return <p className="text-gray-500">Your cart is empty</p>;
  }

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <div>
      {cart.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center border-b py-3"
        >
          <div>
            <strong>{item.name}</strong>
            <p className="text-sm text-gray-500">
              {item.weight} × {item.quantity}
            </p>
          </div>
          <div>₹{item.price * item.quantity}</div>
        </div>
      ))}
      <div className="text-right font-bold text-indigo-600 mt-4 text-xl">
        Total: ₹{total}
      </div>
      <button
        onClick={() => (window.location.href = "/checkout")}
        className="bg-green-600 hover:bg-green-700 text-white w-full py-3 rounded-lg mt-4"
      >
        Proceed to Checkout
      </button>
    </div>
  );
}
