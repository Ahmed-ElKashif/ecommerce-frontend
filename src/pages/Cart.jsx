// src/pages/Cart.jsx
import { useState, useEffect } from "react";
import api from "../services/api"; // Your custom Axios instance

const Cart = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Note: Replace this ID with an actual Cart ID from your MongoDB!
  const CartId = "69c7b8bbced7be3c887adfb5";

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await api.get(`/carts/${CartId}`);
        // Make sure response.data.data matches your actual backend JSON structure!
        setCart(response.data.data || response.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to load cart");
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  if (loading) return <h2>Loading your cart...</h2>;
  if (error) return <h2 className="text-red-500">{error}</h2>;
  if (!cart) return <h2>Cart is empty</h2>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items List */}
        <div className="w-full lg:w-2/3 space-y-4">
          {/* Changed cartData to cart, and added optional chaining (?) */}
          {cart.items?.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between border p-4 rounded-lg shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-gray-200 rounded-md"></div>{" "}
                {/* Image placeholder */}
                <div>
                  <h3 className="font-semibold">{item.name || "Product"}</h3>
                  <p className="text-gray-500">
                    ${(item.priceAtTime || 0).toFixed(2)} each
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex items-center border rounded-md">
                  <button className="px-3 py-1 hover:bg-gray-100">-</button>
                  <span className="px-3 border-x">{item.quantity || 1}</span>
                  <button className="px-3 py-1 hover:bg-gray-100">+</button>
                </div>
                <p className="font-bold w-20 text-right">
                  ${(item.subtotal || 0).toFixed(2)}
                </p>
                <button className="text-red-500 hover:text-red-700">
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-1/3">
          <div className="border p-6 rounded-lg shadow-sm bg-gray-50">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${(cart.totalPrice || 0).toFixed(2)}</span>
              </div>

              {/* Only show discount row if a coupon exists */}
              {cart.coupon && (
                <div className="flex justify-between text-green-600">
                  <span>Discount ({cart.coupon})</span>
                  <span>-${(cart.discount || 0).toFixed(2)}</span>
                </div>
              )}
            </div>

            <div className="border-t pt-4 mb-6">
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                {/* Fallback to totalPrice if totalAfterDiscount doesn't exist */}
                <span>
                  $
                  {(cart.totalAfterDiscount || cart.totalPrice || 0).toFixed(2)}
                </span>
              </div>
            </div>

            <button className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 font-semibold">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
