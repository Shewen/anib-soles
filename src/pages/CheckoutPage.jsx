import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { supabase } from "../services/supabase";
export default function CheckoutPage() {
  const { cartItems,clearCart, } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
  });
const [paymentMethod, setPaymentMethod] = useState("card");
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryFee = subtotal > 100000 ? 0 : 5000;

  const total = subtotal + deliveryFee;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  const orderNumber = `ANB-${Math.floor(
  100000 + Math.random() * 900000
)}`;

const order = {
  customer: formData,
  paymentMethod,
  items: cartItems,
  total,
  orderNumber,
};
  // Save for the order success page
  localStorage.setItem(
    "anib-last-order",
    JSON.stringify(order)
  );

  // Save to Supabase
  const { error } = await supabase
  .from("Orders")
  .insert([
    {
      order_number: orderNumber,
      customer_name: `${formData.firstName} ${formData.lastName}`,
      customer_email: formData.email,
      customer_phone: formData.phone,
      delivery_address: `${formData.address}, ${formData.city}, ${formData.state}`,
      item: cartItems,
      total_amount: total,
      status: "Pending",
      payment_status: "Pending",
    },
  ]);

  if (error) {
    if (error) {
  console.log("SUPABASE ORDER ERROR");
  console.log("Code:", error.code);
  console.log("Message:", error.message);
  console.log("Details:", error.details);
  console.log("Hint:", error.hint);

  alert(error.message || "Unable to place order.");
  return;
}
    alert("Unable to place order. Please try again.");
    return;
  }

  console.log("Order saved successfully");

  clearCart();

  navigate("/order-success");
};

  if (cartItems.length === 0) {
    return (
      <section className="min-h-[70vh] flex flex-col items-center justify-center px-6">
        <h1 className="text-4xl font-bold">
          Your cart is empty
        </h1>

        <button
          onClick={() => navigate("/")}
          className="mt-6 bg-[#0F172A] text-white px-8 py-4 rounded-xl"
        >
          Continue Shopping
        </button>
      </section>
    );
  }

  return (
    <section className="bg-[#F8F5F2] min-h-screen py-20">

      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-5xl font-bold mb-12">
          Checkout
        </h1>

        <div className="grid lg:grid-cols-3 gap-12">

          {/* CUSTOMER INFORMATION */}

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-lg"
          >

            <h2 className="text-2xl font-bold mb-8">
              Customer Information
            </h2>

            <div className="grid md:grid-cols-2 gap-5">

              <input
                required
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
                className="border rounded-xl px-4 py-4 outline-none focus:border-[#D2B48C]"
              />

              <input
                required
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
                className="border rounded-xl px-4 py-4 outline-none focus:border-[#D2B48C]"
              />

              <input
                required
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="border rounded-xl px-4 py-4 outline-none focus:border-[#D2B48C]"
              />

              <input
                required
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="border rounded-xl px-4 py-4 outline-none focus:border-[#D2B48C]"
              />

              <input
                required
                name="address"
                placeholder="Delivery Address"
                value={formData.address}
                onChange={handleChange}
                className="border rounded-xl px-4 py-4 outline-none focus:border-[#D2B48C] md:col-span-2"
              />

              <input
                required
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                className="border rounded-xl px-4 py-4 outline-none focus:border-[#D2B48C]"
              />

              <input
                required
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={handleChange}
                className="border rounded-xl px-4 py-4 outline-none focus:border-[#D2B48C]"
              />

            </div>


<div className="mt-10">

  <h2 className="text-2xl font-bold mb-6">
    Payment Method
  </h2>

  <div className="space-y-4">

    {/* Card */}

    <label
      className={`flex items-center gap-4 p-5 border rounded-2xl cursor-pointer transition ${
        paymentMethod === "card"
          ? "border-[#D2B48C] bg-[#F8F5F2]"
          : "border-gray-200"
      }`}
    >
      <input
        type="radio"
        name="payment"
        value="card"
        checked={paymentMethod === "card"}
        onChange={(e) => setPaymentMethod(e.target.value)}
      />

      <div>
        <h3 className="font-bold">
          Card Payment
        </h3>

        <p className="text-sm text-gray-500">
          Pay securely with your debit or credit card.
        </p>
      </div>
    </label>

    {/* Bank Transfer */}

    <label
      className={`flex items-center gap-4 p-5 border rounded-2xl cursor-pointer transition ${
        paymentMethod === "transfer"
          ? "border-[#D2B48C] bg-[#F8F5F2]"
          : "border-gray-200"
      }`}
    >
      <input
        type="radio"
        name="payment"
        value="transfer"
        checked={paymentMethod === "transfer"}
        onChange={(e) => setPaymentMethod(e.target.value)}
      />

      <div>
        <h3 className="font-bold">
          Bank Transfer
        </h3>

        <p className="text-sm text-gray-500">
          Receive bank details after placing your order.
        </p>
      </div>
    </label>

    {/* Paystack */}

    <label
      className={`flex items-center gap-4 p-5 border rounded-2xl cursor-pointer transition ${
        paymentMethod === "paystack"
          ? "border-[#D2B48C] bg-[#F8F5F2]"
          : "border-gray-200"
      }`}
    >
      <input
        type="radio"
        name="payment"
        value="paystack"
        checked={paymentMethod === "paystack"}
        onChange={(e) => setPaymentMethod(e.target.value)}
      />

      <div>
        <h3 className="font-bold">
          Paystack
        </h3>

        <p className="text-sm text-gray-500">
          Pay securely through Paystack.
        </p>
      </div>
    </label>

  </div>

</div>



            <button
              type="submit"
              className="mt-10 w-full bg-[#0F172A] text-white py-4 rounded-2xl font-semibold text-lg hover:bg-[#D2B48C] hover:text-[#0F172A] transition"
            >
              Continue to Payment
            </button>

          </form>

          {/* ORDER SUMMARY */}

          {/* ORDER SUMMARY */}

<div className="bg-white rounded-3xl p-8 shadow-lg h-fit">

  <h2 className="text-2xl font-bold mb-8">
    Order Summary
  </h2>

  <div className="space-y-6">

    {cartItems.map((item) => {
console.log("CHECKOUT CART ITEM:", item);
      const productImage =
  item.images?.[0] || item.image || "";

      return (
        <div
          key={`${item.id}-${item.size || "no-size"}-${item.color || "no-color"}`}
          className="flex gap-4"
        >

          {/* Product Image */}

          {productImage ? (
            <img
              src={productImage}
              alt={item.name}
              className="w-20 h-20 object-cover rounded-xl"
            />
          ) : (
            <div className="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center text-xs text-gray-400">
              No image
            </div>
          )}

          {/* Product Information */}

          <div className="flex-1">

            <h3 className="font-semibold">
              {item.name}
            </h3>

            {/* Size */}

            {item.selectedSize && (
  <p className="text-sm text-gray-500 mt-1">
    Size:{" "}
    <span className="text-gray-800 font-medium">
      {item.selectedSize}
    </span>
  </p>
)}

            {/* Color */}

            {item.selectedColor && (
  <p className="text-sm text-gray-500">
    Color:{" "}
    <span className="text-gray-800 font-medium">
      {item.selectedColor}
    </span>
  </p>
)}

            {/* Quantity */}

            <p className="text-sm text-gray-500">
              Qty: {item.quantity}
            </p>

            {/* Price */}

            <p className="font-semibold mt-1">
              ₦
              {(
                item.price * item.quantity
              ).toLocaleString()}
            </p>

          </div>

        </div>
      );
    })}

  </div>

  <div className="border-t mt-8 pt-6 space-y-4">

    <div className="flex justify-between">
      <span>Subtotal</span>

      <span>
        ₦{subtotal.toLocaleString()}
      </span>
    </div>

    <div className="flex justify-between">
      <span>Delivery</span>

      <span>
        {deliveryFee === 0
          ? "FREE"
          : `₦${deliveryFee.toLocaleString()}`}
      </span>
    </div>

    <div className="border-t pt-4 flex justify-between text-xl font-bold">

      <span>Total</span>

      <span>
        ₦{total.toLocaleString()}
      </span>

    </div>

  </div>

</div>

        </div>

      </div>

    </section>
  );
}