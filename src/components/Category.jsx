import { FiArrowUpRight } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import products from "../data/products";

import mensShoes from "../assets/categories/mens-shoes.jpeg";
import womensShoes from "../assets/categories/womens-shoes.jpeg";
import mensBags from "../assets/categories/mens-bags.jpeg";
import womensBags from "../assets/categories/womens-bags.png";

export default function Category() {
  const navigate = useNavigate();

  const categories = [
    {
      title: "Men's Shoes",
      category: "mens-shoes",
      image: mensShoes,
    },
    {
      title: "Women's Shoes",
      category: "womens-shoes",
      image: womensShoes,
    },
    {
      title: "Men's Bags",
      category: "mens-bags",
      image: mensBags,
    },
    {
      title: "Women's Bags",
      category: "womens-bags",
      image: womensBags,
    },
  ];

  return (
    <section className="bg-[#F8F5F2] py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">

        {/* Heading */}

        <div className="text-center mb-10 sm:mb-14 lg:mb-16">

          <p className="uppercase tracking-[4px] sm:tracking-[6px] text-[#A67C52] text-sm sm:text-base">
            Categories
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mt-3">
            Shop By Category
          </h2>

          <p className="text-gray-500 mt-4 max-w-xl mx-auto text-sm sm:text-base">
            Explore our carefully crafted collection of premium shoes and
            luxury leather bags.
          </p>

        </div>


        {/* Categories */}

        <div className="grid sm:grid-cols-2 gap-5 sm:gap-7 lg:gap-8">

          {categories.map((item) => {

            const productCount = products.filter(
              (product) => product.category === item.category
            ).length;

            return (
              <div
                key={item.category}
                onClick={() =>
                  navigate(`/category/${item.category}`)
                }
                className="relative h-[300px] sm:h-[360px] lg:h-[380px] overflow-hidden rounded-[24px] sm:rounded-[30px] cursor-pointer group shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >

                {/* Image */}

                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                />


                {/* Overlay */}

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent group-hover:bg-black/55 transition duration-500" />


                {/* Content */}

                <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-7 lg:p-8">

                  <div className="flex items-end justify-between gap-4">

                    <div className="min-w-0">

                      <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs sm:text-sm mb-3 sm:mb-4">
                        {productCount}{" "}
                        {productCount === 1
                          ? "Style Available"
                          : "Styles Available"}
                      </span>

                      <h3 className="text-white text-2xl sm:text-3xl font-bold">
                        {item.title}
                      </h3>

                    </div>


                    {/* Arrow */}

                    <div className="flex-shrink-0 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-[#D2B48C] flex items-center justify-center group-hover:translate-x-2 group-hover:rotate-6 transition duration-300">

                      <FiArrowUpRight className="text-xl sm:text-2xl text-[#0F172A]" />

                    </div>

                  </div>

                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}