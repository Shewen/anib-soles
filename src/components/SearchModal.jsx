import { useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import products from "../data/products";

export default function SearchModal() {
  const { searchOpen, setSearchOpen } = useCart();
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      {/* Overlay */}
      <div
        onClick={() => setSearchOpen(false)}
        className={`fixed inset-0 bg-black/60 z-40 transition duration-300 ${
          searchOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* Modal */}
      <div
        className={`fixed top-20 left-1/2 -translate-x-1/2 w-[95%] max-w-2xl bg-white rounded-3xl shadow-2xl z-50 transition-all duration-300 ${
          searchOpen
            ? "opacity-100 scale-100"
            : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="flex items-center gap-3 border-b p-5">
          <FiSearch className="text-2xl text-gray-500" />

          <input
            autoFocus
            type="text"
            placeholder="Search shoes, bags..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 outline-none text-lg"
          />

          <button onClick={() => setSearchOpen(false)}>
            <FiX size={24} />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[450px] overflow-y-auto">

          {query === "" ? (
            <p className="p-8 text-gray-500 text-center">
              Start typing to search products...
            </p>
          ) : filteredProducts.length === 0 ? (
            <p className="p-8 text-center">
              No products found.
            </p>
          ) : (
            filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => {
                  navigate(`/product/${product.slug}`);
                  setSearchOpen(false);
                  setQuery("");
                }}
                className="flex items-center gap-4 p-5 hover:bg-gray-100 cursor-pointer transition"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-20 h-20 rounded-xl object-cover"
                />

                <div>
                  <h3 className="font-bold text-lg">
                    {product.name}
                  </h3>

                  <p className="text-[#A67C52] font-semibold">
                    ₦{product.price.toLocaleString()}
                  </p>

                  <p className="text-gray-500 text-sm capitalize">
                    {product.category.replace("-", " ")}
                  </p>
                </div>
              </div>
            ))
          )}

        </div>
      </div>
    </>
  );
}