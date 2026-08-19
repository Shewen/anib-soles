import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import AdminCategories from "./admin/pages/AdminCategories";
import AddCategory from "./admin/pages/AddCategory";
import AdminLogin from "./admin/pages/AdminLogin";
import AdminDashboard from "./admin/pages/AdminDashboard";
import ProtectedRoute from "./admin/components/ProtectedRoute";
import AdminLayout from "./admin/layout/AdminLayout";
import AdminProducts from "./admin/pages/AdminProducts";
import AddProduct from "./admin/pages/AddProduct";
import EditProduct from "./admin/pages/EditProduct";
import AdminOrders from "./admin/pages/AdminOrders";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Category from "./components/Category";
import FeaturedProducts from "./components/FeaturedProducts";
import CartDrawer from "./components/CartDrawer";
import WishlistDrawer from "./components/WishlistDrawer";
import SearchModal from "./components/SearchModal";
import LoadingScreen from "./components/LoadingScreen";
import Footer from "./components/Footer";
import SEO from "./components/SEO";

import ProductPage from "./pages/ProductPage";
import CategoryPage from "./pages/CategoryPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";
import ShopPage from "./pages/ShopPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import EditCategory from "./admin/pages/EditCategory";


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


function CustomerLayout() {
  return (
    <div className="w-full min-h-screen">

      <Navbar />

      <CartDrawer />

      <WishlistDrawer />

      <SearchModal />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/category/:category" element={<CategoryPage />} />
        <Route path="/order-success" element={<OrderSuccessPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/product/:slug" element={<ProductPage />} />
      </Routes>

      <Footer />

    </div>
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
    <Routes>

      {/* ADMIN LOGIN */}

      <Route
        path="/admin/login"
        element={<AdminLogin />}
      />


      {/* ADMIN */}

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >

        <Route
          path="dashboard"
          element={<AdminDashboard />}
        />

<Route
  path="/admin/orders"
  element={<AdminOrders />}
/>

        <Route
          path="products"
          element={<AdminProducts />}
        />

        <Route
  path="categories"
  element={<AdminCategories />}
/>



<Route
  path="categories/add"
  element={<AddCategory />}
/>

<Route
  path="categories/edit/:id"
  element={<EditCategory />}
/>

        <Route
          path="products/add"
          element={<AddProduct />}
        />

        <Route
          path="products/edit/:id"
          element={<EditProduct />}
        />

      </Route>


      {/* CUSTOMER WEBSITE */}

      <Route
        path="/*"
        element={<CustomerLayout />}
      />

    </Routes>
  );
}