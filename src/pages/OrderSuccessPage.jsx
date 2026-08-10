import { FiCheckCircle, FiShoppingBag } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function OrderSuccessPage() {
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);

useEffect(() => {
  const savedOrder = localStorage.getItem("anib-last-order");

  if (savedOrder) {
    setOrder(JSON.parse(savedOrder));
  }
}, []);

  return (
    <section className="min-h-[80vh] bg-[#F8F5F2] flex items-center justify-center px-6 py-20">

      <div className="bg-white max-w-2xl w-full rounded-[32px] shadow-xl p-10 md:p-14 text-center">

        {/* Success Icon */}

        <div className="flex justify-center mb-8">
          <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center">
            <FiCheckCircle className="text-green-600 text-5xl" />
          </div>
        </div>

        {/* Heading */}

        <p className="uppercase tracking-[5px] text-[#A67C52] text-sm">
          Order Confirmed
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-[#0F172A] mt-4">
          Thank You For Your Order!
        </h1>

        <p className="text-gray-500 leading-7 mt-6 max-w-lg mx-auto">
          Your order has been received successfully. We appreciate you
          choosing Anib Soles and we'll keep you updated about your delivery.
        </p>

        {/* Order Number */}

        <div className="bg-[#F8F5F2] rounded-2xl p-5 mt-8">
          <p className="text-sm text-gray-500">
            Order Number
          </p>

          <p className="font-bold text-xl mt-1">
            {order?.orderNumber || "ANB-000000"}
          </p>
        </div>

        {/* Buttons */}

        <div className="flex flex-col sm:flex-row gap-4 mt-10">

          <button
            onClick={() => navigate("/")}
            className="flex-1 bg-[#0F172A] text-white py-4 rounded-2xl font-semibold hover:bg-[#D2B48C] hover:text-[#0F172A] transition"
          >
            Continue Shopping
          </button>

          <button
            onClick={() => navigate("/")}
            className="flex-1 border border-[#0F172A] py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 hover:bg-[#0F172A] hover:text-white transition"
          >
            <FiShoppingBag />
            Back To Store
          </button>

        </div>

      </div>

    </section>
  );
}