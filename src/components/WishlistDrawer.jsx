import { FiX, FiTrash2, FiShoppingBag } from "react-icons/fi";
import { useCart } from "../context/CartContext";

export default function WishlistDrawer() {
  const {
    wishlistItems,
    removeFromWishlist,
    addToCart,
    isWishlistOpen,
    setIsWishlistOpen,
  } = useCart();

  return (
    <>
      {/* Overlay */}

      <div
        onClick={() => setIsWishlistOpen(false)}
        className={`fixed inset-0 bg-black/50 z-[190] transition duration-300 ${
          isWishlistOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
      />

      {/* Drawer */}

      <div
        className={`fixed top-0 right-0 h-screen w-full sm:w-[430px] bg-white z-[200] shadow-2xl transition-transform duration-300 ${
          isWishlistOpen
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >

        {/* HEADER */}

        <div className="flex justify-between items-center p-6 border-b">

          <h2 className="text-2xl font-bold">
            My Wishlist
          </h2>

          <button
            onClick={() => setIsWishlistOpen(false)}
          >
            <FiX size={28} />
          </button>

        </div>


        {/* ITEMS */}

        <div className="p-6 space-y-6 overflow-y-auto h-[calc(100vh-100px)]">

          {wishlistItems.length === 0 ? (

            <div className="text-center mt-20">

              <h3 className="text-2xl font-bold">
                Your wishlist is empty
              </h3>

              <p className="text-gray-500 mt-2">
                Save your favorite products here.
              </p>

            </div>

          ) : (

            wishlistItems.map((item) => (

              <div
                key={item.id}
                className="flex gap-4 border-b pb-5"
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 rounded-xl object-cover"
                />

                <div className="flex-1">

                  <h3 className="font-bold">
                    {item.name}
                  </h3>

                  <p className="text-[#A67C52] font-semibold mt-1">
                    ₦{item.price.toLocaleString()}
                  </p>

                  <button
                    onClick={() => {
                      addToCart(item, 1);
                      removeFromWishlist(item.id);
                    }}
                    className="mt-3 flex items-center gap-2 bg-[#0F172A] text-white px-4 py-2 rounded-lg text-sm"
                  >
                    <FiShoppingBag />
                    Add to Cart
                  </button>

                </div>

                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="text-red-500"
                >
                  <FiTrash2 />
                </button>

              </div>

            ))

          )}

        </div>

      </div>
    </>
  );
}