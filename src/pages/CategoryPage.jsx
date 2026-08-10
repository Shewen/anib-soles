import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import products from "../data/products";

export default function CategoryPage() {
  const { category } = useParams();
  const navigate = useNavigate();

  const [sortBy, setSortBy] = useState("default");
  const [selectedColor, setSelectedColor] = useState("all");
  const [selectedSize, setSelectedSize] = useState("all");

useEffect(() => {
  setSelectedSize("all");
  setSelectedColor("all");
  setSortBy("default");
}, [category]);

  // Get products for this category
  let filteredProducts = products.filter(
    (product) => product.category === category
  );

  // Filter by color
  if (selectedColor !== "all") {
    filteredProducts = filteredProducts.filter((product) =>
      product.colors?.includes(selectedColor)
    );
  }

if (selectedSize !== "all") {
  filteredProducts = filteredProducts.filter((product) =>
    product.sizes?.includes(Number(selectedSize))
  );
}


  // Sort products
  switch (sortBy) {
    case "low":
      filteredProducts.sort((a, b) => a.price - b.price);
      break;

    case "high":
      filteredProducts.sort((a, b) => b.price - a.price);
      break;

    case "rating":
      filteredProducts.sort((a, b) => b.rating - a.rating);
      break;

    case "az":
      filteredProducts.sort((a, b) =>
        a.name.localeCompare(b.name)
      );
      break;

    default:
      break;
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">

      {/* Page Title */}

      <div className="mb-10">

        <p className="uppercase tracking-[5px] text-[#A67C52] text-sm">
          Collection
        </p>

        <h1 className="text-5xl font-bold capitalize mt-2">
          {category.replaceAll("-", " ")}
        </h1>

        <p className="text-gray-500 mt-3">
          {filteredProducts.length} products available
        </p>

      </div>

      {/* FILTERS */}

      <div className="flex flex-col md:flex-row justify-between gap-4 mb-10">

        {/* Color Filter */}

        <select
          value={selectedColor}
          onChange={(e) => setSelectedColor(e.target.value)}
          className="border border-gray-300 rounded-xl px-4 py-3 bg-white outline-none focus:border-[#D2B48C]"
        >
          <option value="all">All Colors</option>
          <option value="Black">Black</option>
          <option value="Brown">Brown</option>
          <option value="Tan">Tan</option>
          <option value="Cream">Cream</option>
          <option value="Nude">Nude</option>
          <option value="Wine">Wine</option>
        </select>

       {category.includes("shoes") && (
  <select
    value={selectedSize}
    onChange={(e) => setSelectedSize(e.target.value)}
    className="border border-gray-300 rounded-xl px-4 py-3 bg-white outline-none focus:border-[#D2B48C]"
  >
    <option value="all">All Sizes</option>

    {category === "mens-shoes" && (
      <>
        <option value="40">40</option>
        <option value="41">41</option>
        <option value="42">42</option>
        <option value="43">43</option>
        <option value="44">44</option>
        <option value="45">45</option>
      </>
    )}

    {category === "womens-shoes" && (
      <>
        <option value="37">37</option>
        <option value="38">38</option>
        <option value="39">39</option>
        <option value="40">40</option>
        <option value="41">41</option>
      </>
    )}
  </select>
)}

        {/* Sorting */}

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border border-gray-300 rounded-xl px-4 py-3 bg-white outline-none focus:border-[#D2B48C]"
        >
          <option value="default">Sort Products</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
          <option value="az">A - Z</option>
        </select>

      </div>

      {/* PRODUCTS */}

      {filteredProducts.length === 0 ? (

        <div className="text-center py-20">

          <h2 className="text-3xl font-bold">
            No products found
          </h2>

          <p className="text-gray-500 mt-3">
            Try changing your filter.
          </p>

        </div>

      ) : (

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {filteredProducts.map((product) => (

            <div
              key={product.id}
              onClick={() =>
                navigate(`/product/${product.slug}`)
              }
              className="bg-white rounded-3xl overflow-hidden shadow-lg cursor-pointer hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >

              <img
                src={product.image}
                alt={product.name}
                className="w-full h-72 object-cover"
              />

              <div className="p-6">

                <span className="text-xs bg-[#D2B48C] px-3 py-1 rounded-full">
                  {product.badge}
                </span>

                <h3 className="text-2xl font-bold mt-4">
                  {product.name}
                </h3>

                <p className="mt-3 text-xl font-semibold">
                  ₦{product.price.toLocaleString()}
                </p>

                {product.rating && (
                  <p className="text-sm text-gray-500 mt-2">
                    ⭐ {product.rating}
                  </p>
                )}

              </div>

            </div>

          ))}

        </div>

      )}

    </section>
  );
}