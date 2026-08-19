import { useEffect, useState } from "react";
import { FiHeart, FiEye } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { supabase } from "../services/supabase";

export default function FeaturedProducts() {
  const {
    addToCart,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useCart();

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFeaturedProducts() {
      const { data, error } = await supabase
        .from("Products")
        .select("*")
        .eq("featured", true)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching featured products:", error);
      } else {
        setProducts(data || []);
      }

      setLoading(false);
    }

    fetchFeaturedProducts();
  }, []);

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">

      <div className="max-w-7xl mx-auto px-5 sm:px-6">

        {/* Heading */}

        <div className="text-center mb-10 sm:mb-14 lg:mb-16 animate-fadeInUp">

          <p className="uppercase tracking-[4px] sm:tracking-[6px] text-[#A67C52] text-sm sm:text-base">
            Featured Collection
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mt-3">
            Best Sellers
          </h2>

          <p className="text-gray-500 mt-4 max-w-xl mx-auto text-sm sm:text-base leading-6">
            Crafted by hand for style, comfort and confidence.
          </p>

        </div>

        {/* Loading */}

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7 lg:gap-8">

            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="bg-gray-100 rounded-2xl sm:rounded-3xl h-[420px] animate-pulse"
              />
            ))}

          </div>
        )}

        {/* Products */}

        {!loading && products.length > 0 && (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7 lg:gap-8">

            {products.map((product, index) => (
              
              <div
              
                key={product.id}
                onClick={() =>
                  navigate(`/product/${product.slug}`)
                }
                className="group bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer animate-productCard"
                style={{
                  animationDelay: `${index * 150}ms`,
                }}
                
              >
                {/* Image */}

                <div className="relative overflow-hidden">

                  <img
  src={
    product.images && product.images.length > 0
      ? product.images[0]
      : "/placeholder.jpg"
  }
  alt={product.name}
  className="w-full h-64 sm:h-72 lg:h-72 object-cover group-hover:scale-110 group-hover:rotate-1 transition-all duration-700"
/>

                  {/* Badge */}

                  {product.badge && (
                    <span className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-[#D2B48C] text-[#0F172A] px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold">
                      {product.badge}
                    </span>
                  )}

                  {/* Icons */}

                  <div className="absolute top-3 right-3 sm:top-4 sm:right-4 flex flex-col gap-2 sm:gap-3">

                    {/* Wishlist */}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();

                        if (isInWishlist(product.id)) {
                          removeFromWishlist(product.id);
                        } else {
                          addToWishlist(product);
                        }
                      }}
                      className={`w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full shadow transition-all duration-300 hover:scale-110 ${
                        isInWishlist(product.id)
                          ? "bg-red-500 text-white"
                          : "bg-white hover:bg-[#D2B48C]"
                      }`}
                      aria-label="Add to wishlist"
                    >
                      <FiHeart />
                    </button>

                    {/* View */}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/product/${product.slug}`);
                      }}
                      className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center bg-white rounded-full shadow hover:bg-[#D2B48C] hover:scale-110 transition-all duration-300"
                      aria-label="View product"
                    >
                      <FiEye />
                    </button>

                  </div>

                </div>

                {/* Details */}

                <div className="p-5 sm:p-6">

                  <h3 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                    {product.name}
                  </h3>

                  {/* Rating */}

                  <div className="flex items-center gap-1 mt-3 text-yellow-500">

                    <FaStar />

                    <span className="text-gray-700 text-sm">
                      {product.rating}
                    </span>

                  </div>

                  {/* Price */}

                  <p className="text-xl sm:text-2xl font-bold mt-4 text-[#0F172A]">
                    ₦{Number(product.price).toLocaleString()}
                  </p>

                  {/* Stock */}

                  <p
                    className={`mt-2 text-sm font-medium ${
                      product.stock > 5
                        ? "text-green-600"
                        : "text-red-500"
                    }`}
                  >
                    {product.stock > 5
                      ? "In Stock"
                      : `Only ${product.stock} left`}
                  </p>

                  {/* Add to Cart */}

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(
                {
                    ...product,
                         image: product.images?.[0],
                       },
                       1
                        );
                    }}
                    className="mt-5 sm:mt-6 w-full bg-[#0F172A] text-white py-3.5 rounded-xl font-medium hover:bg-[#D2B48C] hover:text-[#0F172A] active:scale-[0.98] transition"
                  >
                    Add to Cart
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

        {/* Empty State */}

        {!loading && products.length === 0 && (

          <div className="text-center py-16">

            <h3 className="text-2xl font-bold text-[#0F172A]">
              No featured products yet
            </h3>

            <p className="text-gray-500 mt-2">
              Featured products will appear here.
            </p>

          </div>

        )}

      </div>

    </section>
  );
}