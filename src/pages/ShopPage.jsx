import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import SEO from "../components/SEO";
import { supabase } from "../services/supabase";

export default function ShopPage() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from("Products")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Products error:", error);
      }

      setProducts(data || []);
      setLoading(false);
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    if (selectedCategory === "all") return true;

    return product.category === selectedCategory;
  });

 const sortedProducts = [...filteredProducts].sort((a, b) => {
  if (sortBy === "price-low") {
    return Number(a.price) - Number(b.price);
  }

  if (sortBy === "price-high") {
    return Number(b.price) - Number(a.price);
  }

  if (sortBy === "rating") {
    return Number(b.rating) - Number(a.rating);
  }

  // Featured
  if (sortBy === "default") {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;

    return new Date(b.created_at) - new Date(a.created_at);
  }

  return 0;
});

  return (
    <>
      <SEO
        title="Shop Premium Shoes & Bags"
        description="Shop premium handcrafted shoes and luxury leather bags from Anib Soles."
        path="/shop"
      />

      <section className="min-h-screen bg-slate-50 px-4 sm:px-6 py-12 sm:py-20">

        <div className="max-w-7xl mx-auto">

          {/* HEADER */}

          <div className="text-center mb-12">

            <p className="uppercase tracking-[6px] text-[#A67C52] text-sm font-semibold">
              Anib Soles Collection
            </p>

            <h1 className="text-4xl sm:text-5xl font-black text-[#0F172A] mt-4">
              Shop Our Collection
            </h1>

            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Discover premium handcrafted shoes and luxury leather bags
              designed for style, comfort and confidence.
            </p>

          </div>

          {/* FILTER BAR */}

          <div className="flex flex-col lg:flex-row gap-4 justify-between mb-10">

            {/* CATEGORY */}

            <div className="flex gap-2 overflow-x-auto pb-2">

              {[
                ["all", "All"],
                ["mens-shoes", "Men's Shoes"],
                ["womens-shoes", "Women's Shoes"],
                ["mens-bags", "Men's Bags"],
                ["womens-bags", "Women's Bags"],
              ].map(([value, label]) => (

                <button
                  key={value}
                  onClick={() => setSelectedCategory(value)}
                  className={`whitespace-nowrap px-5 py-3 rounded-full font-medium transition ${
                    selectedCategory === value
                      ? "bg-[#0F172A] text-white"
                      : "bg-white text-[#0F172A] border hover:border-[#D2B48C]"
                  }`}
                >
                  {label}
                </button>

              ))}

            </div>

            {/* SORT */}

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-5 py-3 rounded-full border bg-white outline-none"
            >
              <option value="default">
                Sort: Featured
              </option>

              <option value="price-low">
                Price: Low to High
              </option>

              <option value="price-high">
                Price: High to Low
              </option>

              <option value="rating">
                Highest Rated
              </option>
            </select>

          </div>

          {/* LOADING */}

          {loading ? (
            <div className="text-center py-20">
              <p className="text-gray-500">
                Loading products...
              </p>
            </div>
          ) : (
            <>
              {/* PRODUCT COUNT */}

              <p className="text-gray-500 mb-6">
                Showing {sortedProducts.length} products
              </p>

              {/* PRODUCTS */}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                {sortedProducts.map((product) => (

                  <div
                    key={product.id}
                    onClick={() =>
                      navigate(`/product/${product.slug}`)
                    }
                    className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 cursor-pointer group"
                  >

                    {/* IMAGE */}

                    <div className="relative overflow-hidden">

                      {product.images?.[0] ? (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-72 object-cover group-hover:scale-105 transition duration-500"
                        />
                      ) : (
                        <div className="w-full h-72 bg-gray-100 flex items-center justify-center text-gray-400">
                          No image
                        </div>
                      )}

                      {product.best_seller && (
                        <span className="absolute top-4 left-4 bg-[#D2B48C] text-[#0F172A] px-3 py-1 rounded-full text-xs font-semibold">
                          Best Seller
                        </span>
                      )}

                      {product.featured && !product.best_seller && (
                        <span className="absolute top-4 left-4 bg-[#D2B48C] text-[#0F172A] px-3 py-1 rounded-full text-xs font-semibold">
                          Featured
                        </span>
                      )}

                    </div>

                    {/* INFO */}

                    <div className="p-5">

                      <div className="flex items-center gap-1 text-yellow-500 text-sm">

                        <FaStar />

                        <span className="text-gray-600">
                          {product.rating}
                        </span>

                      </div>

                      <h3 className="text-xl font-bold text-[#0F172A] mt-2">
                        {product.name}
                      </h3>

                      <p className="text-lg font-semibold text-[#A67C52] mt-2">
                        ₦{Number(product.price).toLocaleString()}
                      </p>

                    </div>

                  </div>

                ))}

              </div>

              {/* EMPTY STATE */}

              {sortedProducts.length === 0 && (
                <div className="text-center py-20">

                  <h2 className="text-2xl font-bold">
                    No products found
                  </h2>

                  <p className="text-gray-500 mt-2">
                    Try selecting another category.
                  </p>

                </div>
              )}
            </>
          )}

        </div>

      </section>
    </>
  );
}