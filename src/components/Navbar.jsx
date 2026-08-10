import { useState } from "react";
import logo from "../assets/images/logo.png";
import { Link, useNavigate } from "react-router-dom";
import products from "../data/products";
import {
  FaBars,
  FaHeart,
  FaShoppingBag,
  FaSearch,
  FaTimes,
} from "react-icons/fa";

import { useCart } from "../context/CartContext";

export default function Navbar() {

  const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
const navigate = useNavigate();  
const searchResults = products.filter((product) =>
  product.name
    .toLowerCase()
    .includes(searchQuery.toLowerCase())
);

  const { cartItems, wishlistItems, setIsCartOpen,setIsWishlistOpen,  } = useCart();

  const wishlistCount = wishlistItems.length;
  

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );


  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
<header className="sticky top-0 z-[100] w-full bg-[#0F172A]/95 backdrop-blur-xl border-b border-slate-700">
      {/* ================= DESKTOP / MAIN NAVBAR ================= */}

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">

        {/* LOGO */}

        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center h-20 overflow-hidden"
        >
          <img
            src={logo}
            alt="Anib Soles"
            className="h-16 sm:h-20 w-auto object-contain"
          />
        </Link>


        {/* DESKTOP NAVIGATION */}

        <nav className="hidden lg:flex items-center gap-10 text-white">

  <Link
    to="/"
    className="hover:text-[#D2B48C] transition"
  >
    Home
  </Link>

  <Link
    to="/shop"
    className="hover:text-[#D2B48C] transition"
  >
    Shop
  </Link>

  <Link
  to="/about"
  onClick={closeMenu}
  className="hover:text-[#D2B48C] transition"
>
  About
</Link>

  <Link
  to="/contact"
  onClick={closeMenu}
  className="hover:text-[#D2B48C] transition"
>
  Contact
</Link>

</nav>


        {/* RIGHT SIDE */}

        <div className="flex items-center gap-4 sm:gap-6">

          {/* SEARCH */}

          <button
  type="button"
  onClick={() => setIsSearchOpen(true)}
  className="text-xl text-white hover:text-[#D2B48C] transition"
  aria-label="Search"
>
  <FaSearch />
</button>


          {/* WISHLIST */}

          <button
  type="button"
  onClick={() => setIsWishlistOpen(true)}
  className="relative text-xl text-white hover:text-[#D2B48C] transition"
  aria-label="Wishlist"
>
  <FaHeart />

  {wishlistCount > 0 && (
    <span className="absolute -top-2 -right-2 bg-[#D2B48C] text-black text-xs rounded-full w-5 h-5 flex items-center justify-center">
      {wishlistCount}
    </span>
  )}
</button>


          {/* CART */}

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative text-xl text-white hover:text-[#D2B48C] transition"
            aria-label="Shopping Cart"
          >

            <FaShoppingBag />

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#D2B48C] text-black text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}

          </button>


          {/* SHOP NOW */}

          <Link
  to="/shop"
  className="hidden md:block bg-[#D2B48C] px-6 py-3 rounded-full font-semibold text-[#0F172A] hover:bg-[#C19A6B] transition duration-300"
>
  Shop Now
</Link>


          {/* HAMBURGER */}
<button
  type="button"
  onClick={() => {
    setIsMenuOpen(!isMenuOpen);
    setIsSearchOpen(false);
  }}
  className="relative z-[110] lg:hidden text-2xl text-white cursor-pointer"
  aria-label="Toggle menu"
>
  {isMenuOpen ? <FaTimes /> : <FaBars />}
</button>

        </div>

      </div>





      {/* ================= MOBILE MENU ================= */}

      <div
  className={`lg:hidden transition-all duration-300 ${
    isMenuOpen
      ? "max-h-[500px] opacity-100 visible"
      : "max-h-0 opacity-0 invisible"
  }`}
>

        <nav className="px-6 pb-6 pt-3 space-y-2 border-t border-slate-700">

          <Link
            to="/"
            onClick={closeMenu}
            className="block text-white text-lg font-medium py-3 hover:text-[#D2B48C] transition"
          >
            Home
          </Link>

          <Link
             to="/shop"
             onClick={closeMenu}
              className="block text-white text-lg font-medium py-3hover:text-[#D2B48C] transition"
          >
            Shop
          </Link>

          <Link
  to="/about"
  onClick={closeMenu}
  className="block text-white text-lg font-medium py-3 hover:text-[#D2B48C] transition"
>
  About
</Link>

          <Link
  to="/contact"
  onClick={closeMenu}
  className="block text-white text-lg font-medium py-3 hover:text-[#D2B48C] transition"
>
  Contact
</Link>


          {/* MOBILE SHOP BUTTON */}

          <Link
  to="/shop"
  onClick={closeMenu}
  className="block text-center bg-[#D2B48C] text-[#0F172A] py-4 rounded-xl font-semibold mt-3"
>
  Shop Collection
</Link>

        </nav>

      </div>

    </header>
{isSearchOpen && (
  <div className="fixed top-20 left-0 right-0 bottom-0 z-[90] bg-[#0F172A] overflow-y-auto">

    <div className="max-w-4xl mx-auto px-6 py-8">

      {/* Search Header */}

      <div className="flex items-center gap-4">

        <div className="relative flex-1">

          <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            autoFocus
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search shoes, bags..."
            className="w-full bg-white text-[#0F172A] rounded-2xl pl-14 pr-6 py-5 text-lg outline-none"
          />

        </div>

        <button
          type="button"
          onClick={() => {
            setIsSearchOpen(false);
            setSearchQuery("");
          }}
          className="text-white hover:text-[#D2B48C] transition"
        >
          <FaTimes size={28} />
        </button>

      </div>


      {/* Search Results */}

      {searchQuery.trim() !== "" && (

        <div className="mt-8">

          <h3 className="text-white text-xl font-semibold mb-5">
            Search Results
          </h3>

          {searchResults.length === 0 ? (

            <div className="text-gray-400 py-10 text-center">
              No products found for "{searchQuery}"
            </div>

          ) : (

            <div className="grid sm:grid-cols-2 gap-5">

              {searchResults.map(product => (

                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery("");
                    navigate(`/product/${product.slug}`);
                  }}
                  className="flex items-center gap-4 bg-white rounded-2xl p-4 text-left hover:scale-[1.02] transition"
                >

                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-20 object-cover rounded-xl"
                  />

                  <div>

                    <h4 className="font-bold text-[#0F172A]">
                      {product.name}
                    </h4>

                    <p className="text-[#A67C52] font-semibold mt-1">
                      ₦{product.price.toLocaleString()}
                    </p>

                    <p className="text-gray-500 text-sm mt-1 capitalize">
                      {product.category.replaceAll("-", " ")}
                    </p>

                  </div>

                </button>

              ))}

            </div>

          )}

        </div>

      )}

    </div>

  </div>
)}
    </>
  );
}