import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {

  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("anib-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const [wishlistItems, setWishlistItems] = useState(() => {
    const savedWishlist = localStorage.getItem("anib-wishlist");
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "anib-cart",
      JSON.stringify(cartItems)
    );
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem(
      "anib-wishlist",
      JSON.stringify(wishlistItems)
    );
  }, [wishlistItems]);


  // =========================
  // CART
  // =========================

  function addToCart(product, quantity) {

    const existing = cartItems.find(
      item =>
        item.id === product.id &&
        item.selectedColor === product.selectedColor &&
        item.selectedSize === product.selectedSize
    );

    if (existing) {

      setCartItems(
        cartItems.map(item =>
          item.id === product.id &&
          item.selectedColor === product.selectedColor &&
          item.selectedSize === product.selectedSize
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item
        )
      );

    } else {

      setCartItems([
        ...cartItems,
        {
          ...product,
          quantity,
        },
      ]);

    }

    setIsCartOpen(true);
  }


  function removeFromCart(id, selectedColor, selectedSize) {

    setCartItems(
      cartItems.filter(
        item =>
          !(
            item.id === id &&
            item.selectedColor === selectedColor &&
            item.selectedSize === selectedSize
          )
      )
    );
  }


  function increaseQuantity(id, selectedColor, selectedSize) {

    setCartItems(
      cartItems.map(item =>
        item.id === id &&
        item.selectedColor === selectedColor &&
        item.selectedSize === selectedSize
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  }


  function decreaseQuantity(id, selectedColor, selectedSize) {

    setCartItems(
      cartItems
        .map(item =>
          item.id === id &&
          item.selectedColor === selectedColor &&
          item.selectedSize === selectedSize
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  }


  function clearCart() {
    setCartItems([]);
  }


  // =========================
  // WISHLIST
  // =========================

  function addToWishlist(product) {

    const exists = wishlistItems.find(
      item => item.id === product.id
    );

    if (!exists) {
      setWishlistItems([
        ...wishlistItems,
        product,
      ]);
    }
  }


  function removeFromWishlist(id) {

    setWishlistItems(
      wishlistItems.filter(
        item => item.id !== id
      )
    );
  }


  function isInWishlist(id) {

    return wishlistItems.some(
      item => item.id === id
    );
  }


  return (
    <CartContext.Provider
      value={{

        // CART
        cartItems,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,

        // CART DRAWER
        isCartOpen,
        setIsCartOpen,

        // WISHLIST
        wishlistItems,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,

        // WISHLIST DRAWER
        isWishlistOpen,
        setIsWishlistOpen,

        // SEARCH
        searchOpen,
        setSearchOpen,

      }}
    >
      {children}
    </CartContext.Provider>
  );
}


export function useCart() {
  return useContext(CartContext);
}