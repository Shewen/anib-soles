import { FiX, FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function CartDrawer() {
    const navigate = useNavigate();
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <>
      {/* Overlay */}

      <div
        onClick={() => setIsCartOpen(false)}
        className={`fixed inset-0 bg-black/50 z-[190] transition duration-300 ${
          isCartOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
      />

      {/* Drawer */}

      <div
        className={`fixed top-0 right-0 h-screen w-full sm:w-[430px] bg-white z-[200] shadow-2xl transition-transform duration-300 ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}

        <div className="flex justify-between items-center p-5 sm:p-6 border-b">

          <h2 className="text-2xl font-bold">
            Shopping Cart
          </h2>

          <button onClick={() => setIsCartOpen(false)}>
            <FiX size={28} />
          </button>

        </div>

        {/* Cart Items */}

        <div className="p-5 sm:p-6 space-y-6 overflow-y-auto h-[calc(100vh-270px)]">

          {cartItems.length === 0 ? (
            <div className="text-center mt-20">

              <h3 className="text-2xl font-bold">
                Your cart is empty
              </h3>

              <p className="text-gray-500 mt-2">
                Add some premium products.
              </p>

            </div>
          ) : (
            cartItems.map((item, index) => (
  <div
    key={`${item.id}-${item.selectedColor}-${item.selectedSize}-${index}`}
                className="flex gap-4 border-b pb-5"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover flex-shrink-0"
                />

                <div className="flex-1">

                  <h3 className="font-bold">
  {item.name}
</h3>

{item.selectedColor && (
  <p className="text-sm text-gray-500 mt-1">
    Color: {item.selectedColor}
  </p>
)}

{item.selectedSize && (
  <p className="text-sm text-gray-500">
    Size: {item.selectedSize}
  </p>
)}

<p className="text-[#A67C52] font-semibold mt-1">
  ₦{item.price.toLocaleString()}
</p>

                  <div className="flex items-center gap-3 mt-3">

                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="border rounded-lg p-2"
                    >
                      <FiMinus />
                    </button>

                    <span className="font-bold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
  increaseQuantity(
    item.id,
    item.selectedColor,
    item.selectedSize
  )
}
                      className="border rounded-lg p-2"
                    >
                      <FiPlus />
                    </button>

                  </div>

                </div>

                <button
  type="button"
  onClick={() =>
    removeFromCart(
      item.id,
      item.selectedColor,
      item.selectedSize
    )
  }
  className="text-red-500 hover:text-red-700 transition"
>
  <FiTrash2 />
</button>

              </div>
            ))
          )}

        </div>

        {/* Footer */}

        <div className="absolute bottom-0 left-0 w-full border-t bg-white p-5 sm:p-6">

          <div className="flex justify-between text-xl font-bold mb-5">

            <span>Subtotal</span>

            <span>
              ₦{subtotal.toLocaleString()}
            </span>

          </div>
          <div className="flex justify-between text-gray-500 mb-3">
  <span>Delivery</span>
  <span>Free</span>
</div>

          <div className="flex justify-between text-2xl font-bold mb-6">
  <span>Total</span>
  <span>₦{subtotal.toLocaleString()}</span>
</div>

          <button
  onClick={() => {
    setIsCartOpen(false);
    navigate("/checkout");
  }}
  className="w-full bg-[#0F172A] text-white py-4 rounded-2xl font-semibold hover:bg-[#D2B48C] hover:text-[#0F172A] transition"
>
  Proceed to Checkout
</button>

        </div>

      </div>
    </>
  );
}