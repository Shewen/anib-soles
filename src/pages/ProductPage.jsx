import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { FiHeart } from "react-icons/fi";
import { supabase } from "../services/supabase";

export default function ProductPage() {
  const { slug } = useParams();

  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    addToCart,
  } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const [selectedImage, setSelectedImage] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from("Products")
        .select("*")
        .eq("slug", slug)
        .single();

      if (error) {
        console.error("Product error:", error);
        setProduct(null);
      } else {
        setProduct(data);
      }

      setLoading(false);
    };

    fetchProduct();
  }, [slug]);

  useEffect(() => {
    if (product) {
      setSelectedImage(product.images?.[0] || null);
      setQuantity(1);
      setSelectedColor(null);
      setSelectedSize(null);
    }
  }, [product]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">
          Loading product...
        </p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <h1 className="text-3xl font-bold">
          Product Not Found
        </h1>

        <p className="text-gray-500 mt-3">
          This product may have been removed or is unavailable.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-20 overflow-hidden">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 min-w-0">

        {/* LEFT - IMAGES */}

        <div>

          {selectedImage ? (
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full max-w-full h-[360px] sm:h-[500px] lg:h-[600px] object-cover rounded-2xl sm:rounded-3xl shadow-xl"
            />
          ) : (
            <div className="w-full h-[360px] sm:h-[500px] lg:h-[600px] bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400">
              No image available
            </div>
          )}

          {/* THUMBNAILS */}

          {product.images?.length > 0 && (
            <div className="flex gap-3 sm:gap-4 mt-5 sm:mt-6 overflow-x-auto pb-2 max-w-full">

              {product.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  onClick={() => setSelectedImage(image)}
                  className={`w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 object-cover rounded-xl cursor-pointer border-2 ${
                    selectedImage === image
                      ? "border-[#D2B48C]"
                      : "border-transparent hover:border-[#D2B48C]"
                  }`}
                />
              ))}

            </div>
          )}

        </div>

        {/* RIGHT - PRODUCT INFORMATION */}

        <div>

          {(product.badge || product.best_seller || product.featured) && (
            <span className="inline-block bg-[#D2B48C] text-[#0F172A] px-4 py-2 rounded-full font-semibold">
              {product.badge ||
                (product.best_seller
                  ? "Best Seller"
                  : "Featured")}
            </span>
          )}

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-5 sm:mt-6 break-words">
            {product.name}
          </h1>

          {/* WISHLIST */}

          <button
            onClick={() =>
              isInWishlist(product.id)
                ? removeFromWishlist(product.id)
                : addToWishlist(product)
            }
            className={`mt-6 flex items-center gap-2 px-6 py-3 rounded-xl border transition ${
              isInWishlist(product.id)
                ? "bg-red-500 text-white border-red-500"
                : "border-gray-300 hover:border-red-500"
            }`}
          >
            <FiHeart />

            {isInWishlist(product.id)
              ? "Remove from Wishlist"
              : "Add to Wishlist"}
          </button>

          {/* RATING */}

          <div className="flex items-center gap-2 mt-4">

            <FaStar className="text-yellow-500" />

            <span className="font-semibold">
              {product.rating || 0}
            </span>

          </div>

          {/* PRICE */}

          <p className="text-3xl sm:text-4xl font-bold mt-6">
            ₦{Number(product.price).toLocaleString()}
          </p>

          {/* DESCRIPTION */}

          <p className="mt-6 text-gray-600 leading-8">
            {product.description}
          </p>

          {/* COLORS */}

          {product.colors?.length > 0 && (
            <div className="mt-10">

              <h3 className="font-bold mb-4">
                Available Colors
              </h3>

              <div className="flex flex-wrap gap-3">

                {product.colors.map((color) => (

                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`px-5 py-2 rounded-full border transition ${
                      selectedColor === color
                        ? "bg-[#0F172A] text-white border-[#0F172A]"
                        : "border-gray-300 hover:bg-[#0F172A] hover:text-white"
                    }`}
                  >
                    {color}
                  </button>

                ))}

              </div>

            </div>
          )}

          {/* SIZES */}

          {product.sizes?.length > 0 && (

            <div className="mt-10">

              <h3 className="font-bold mb-4">
                Select Size
              </h3>

              <div className="flex flex-wrap gap-3">

                {product.sizes.map((size) => (

                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-full border transition ${
                      selectedSize === size
                        ? "bg-[#D2B48C] border-[#D2B48C] text-[#0F172A] font-bold"
                        : "border-gray-300 hover:bg-[#D2B48C] hover:border-[#D2B48C]"
                    }`}
                  >
                    {size}
                  </button>

                ))}

              </div>

            </div>

          )}

          {/* QUANTITY */}

          <div className="mt-10">

            <h3 className="font-bold mb-4">
              Quantity
            </h3>

            <div className="flex items-center gap-5">

  <button
    onClick={() =>
      quantity > 1 &&
      setQuantity(quantity - 1)
    }
    className="w-12 h-12 rounded-xl border text-2xl hover:bg-gray-100"
  >
    −
  </button>

  <span className="text-2xl font-bold">
    {quantity}
  </span>

  <button
    onClick={() => {
      if (product.stock && quantity >= product.stock) {
        return;
      }

      setQuantity(quantity + 1);
    }}
    className="w-12 h-12 rounded-xl border text-2xl hover:bg-gray-100"
  >
    +
  </button>

</div>

{product.stock !== undefined && (
  <p className="text-sm text-gray-500 mt-3">
    {product.stock > 0
      ? `${product.stock} available`
      : "Out of stock"}
  </p>
)}

          </div>

          {/* ADD TO CART */}

          <button
            onClick={() => {

              if (
                product.colors?.length &&
                !selectedColor
              ) {
                alert("Please select a color.");
                return;
              }

              if (
                product.sizes?.length &&
                !selectedSize
              ) {
                alert("Please select a size.");
                return;
              }

              if (
                product.stock !== undefined &&
                product.stock <= 0
              ) {
                alert("This product is currently out of stock.");
                return;
              }

              addToCart(
                {
                  ...product,
                  selectedColor,
                  selectedSize,
                },
                quantity
              );

              setQuantity(1);
            }}
            className="mt-10 w-full bg-[#0F172A] text-white py-4 rounded-2xl font-semibold text-base sm:text-lg hover:bg-[#D2B48C] hover:text-[#0F172A] transition duration-300"
          >
            Add {quantity} Item{quantity > 1 ? "s" : ""} to Cart
          </button>

          {/* BENEFITS */}

          <div className="mt-8 space-y-3 border-t pt-6 text-gray-600">

            <p>🚚 Fast Nationwide Delivery</p>

            <p>🛡 Premium Leather Guarantee</p>

            <p>💳 Secure Payment</p>

          </div>

        </div>

      </div>

    </div>
  );
}