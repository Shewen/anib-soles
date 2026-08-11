import { useParams } from "react-router-dom";
import { useEffect,useState } from "react";
import products from "../data/products";
import { FaStar } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { FiHeart } from "react-icons/fi";


export default function ProductPage() {
  const { slug } = useParams();

const {
  addToWishlist,
  removeFromWishlist,
  isInWishlist,
   
} = useCart();

  const product = products.find(item => item.slug === slug);

const [selectedImage, setSelectedImage] = useState(null);
const [quantity, setQuantity] = useState(1);
const [selectedColor, setSelectedColor] = useState(null);
const [selectedSize, setSelectedSize] = useState(null);

const { addToCart } = useCart();

useEffect(() => {
  if (product) {
    setSelectedImage(product.images[0]);
    setQuantity(1);
    setSelectedColor(null);
    setSelectedSize(null);
  }
}, [slug, product]);

if (!product) {
  return <h1>Product Not Found</h1>;
}

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-20 overflow-hidden">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 min-w-0">

        {/* Left */}

        <div>

          <img
  src={selectedImage}
  alt={product.name}
  className="w-full max-w-full h-[360px] sm:h-[500px] lg:h-[600px] object-cover rounded-2xl sm:rounded-3xl shadow-xl"
/>

          <div className="flex gap-3 sm:gap-4 mt-5 sm:mt-6 overflow-x-auto pb-2 max-w-full">

            {product.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt=""
                onClick={() => setSelectedImage(image)}
                className="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 object-cover rounded-xl cursor-pointer border-2 hover:border-[#D2B48C]"
              />
            ))}

          </div>

        </div>

        {/* Right */}

        <div>

  <span className="inline-block bg-[#D2B48C] text-[#0F172A] px-4 py-2 rounded-full font-semibold">
    {product.badge}
  </span>

  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-5 sm:mt-6 break-words">
    {product.name}
  </h1>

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

  <div className="flex items-center gap-2 mt-4">
    <FaStar className="text-yellow-500" />
    <span className="font-semibold">{product.rating}</span>
  </div>

  <p className="text-3xl sm:text-4xl font-bold mt-6">
    ₦{product.price.toLocaleString()}
  </p>

  <p className="mt-6 text-gray-600 leading-8">
    {product.description}
  </p>

  {/* Colors */}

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

  {/* Sizes */}

  {product.sizes && (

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

  {/* Quantity */}

<div className="mt-10">

  <h3 className="font-bold mb-4">
    Quantity
  </h3>

  <div className="flex items-center gap-5">

    <button
      onClick={() => quantity > 1 && setQuantity(quantity - 1)}
      className="w-12 h-12 rounded-xl border text-2xl hover:bg-gray-100"
    >
      −
    </button>

    <span className="text-2xl font-bold">
      {quantity}
    </span>

    <button
      onClick={() => setQuantity(quantity + 1)}
      className="w-12 h-12 rounded-xl border text-2xl hover:bg-gray-100"
    >
      +
    </button>

  </div>

</div>
<button
  onClick={() => {

  if (product.colors?.length && !selectedColor) {
    alert("Please select a color.");
    return;
  }

  if (product.sizes?.length && !selectedSize) {
    alert("Please select a size.");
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