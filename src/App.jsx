import { useEffect, useState } from "react";

import { Routes, Route } from "react-router-dom";
import FeaturedProducts from "./components/FeaturedProducts";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Category from "./components/Category";
import ProductPage from "./pages/ProductPage";
import CategoryPage from "./pages/CategoryPage";
import CartDrawer from "./components/CartDrawer";
import WishlistDrawer from "./components/WishlistDrawer";
import SearchModal from "./components/SearchModal";
import CheckoutPage from "./pages/CheckoutPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";
import ShopPage from "./pages/ShopPage";
import LoadingScreen from "./components/LoadingScreen";
import Footer from "./components/Footer";
import About from "./components/About";
import Contact from "./components/Contact";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import SEO from "./components/SEO";
function HomePage() {
  return (
    <>
      <SEO
        title="Premium Handcrafted Shoes & Luxury Bags"
        description="Discover premium handcrafted shoes and luxury leather bags from Anib Soles, designed for style, comfort and confidence."
        path="/"
      />

      <Hero />
      <Category />
      <FeaturedProducts />
    </>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

useEffect(() => {
  const timer = setTimeout(() => {
    setIsLoading(false);
  }, 2000);

  return () => clearTimeout(timer);
}, []);

if (isLoading) {
  return <LoadingScreen />;
}

  return (
        <div className="w-full min-h-screen overflow-x-hidden">

      <Navbar />
      <CartDrawer />
      <WishlistDrawer />
      <SearchModal />
      <Routes>
        <Route path="/" element={<HomePage />} />

<Route path="/about" element={<AboutPage />} />

<Route path="/contact" element={<ContactPage />} />

        <Route
          path="/category/:category"
          element={<CategoryPage />}
        />



<Route
  path="/order-success"
  element={<OrderSuccessPage />}
/>

<Route
  path="/checkout"
  element={<CheckoutPage />}
/>


<Route path="/shop" element={<ShopPage />} />

        <Route
path="/product/:slug"
element={<ProductPage />}
/>
      </Routes>

      <Footer />
    </div>
  );
}