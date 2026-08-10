import { Link } from "react-router-dom";
import mensShoe from "../assets/categories/mens-shoes.jpeg";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-[#F8F6F2] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* IMAGE */}

          <div className="relative animate-fadeInUp">

            <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#D2B48C]/20 rounded-full blur-2xl" />

            <img
              src={mensShoe}
              alt="Anib Soles handcrafted footwear"
              className="relative z-10 w-full h-[500px] object-cover rounded-[2rem] shadow-2xl"
            />

            {/* Experience Badge */}

            <div className="absolute z-20 -bottom-6 -right-4 sm:right-6 bg-[#0F172A] text-white px-7 py-5 rounded-2xl shadow-xl">
              <p className="text-3xl font-black text-[#D2B48C]">
                100%
              </p>

              <p className="text-sm text-slate-300">
                Handmade Quality
              </p>
            </div>

          </div>


          {/* CONTENT */}

          <div className="animate-fadeInRight">

            <h2 className="text-4xl sm:text-5xl font-black text-[#0F172A] mt-4 leading-tight">
  Where craftsmanship
  <span className="block text-[#A67C52]">
    meets confidence.
  </span>
</h2>

            <h2 className="text-4xl sm:text-5xl font-black text-[#0F172A] mt-4 leading-tight">
              Crafted with passion.
              <span className="block text-[#A67C52]">
                Designed for you.
              </span>
            </h2>

            <p className="mt-7 text-gray-600 text-lg leading-8">
              At Anib Soles, we believe footwear should be more than
              something you wear. It should be an expression of your
              personality, confidence and style.
            </p>

            <p className="mt-5 text-gray-600 leading-8">
              Every pair of shoes and leather bag is carefully crafted
              with attention to detail, premium materials and a passion
              for timeless design.
            </p>


            {/* VALUES */}

            <div className="grid sm:grid-cols-3 gap-5 mt-10">
            
            

              <div className="p-5 bg-white rounded-2xl shadow-sm">
                <h3 className="font-bold text-[#0F172A]">
                  Quality
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  Premium materials and careful craftsmanship.
                </p>
              </div>

              <div className="p-5 bg-white rounded-2xl shadow-sm">
                <h3 className="font-bold text-[#0F172A]">
                  Comfort
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  Designed to look good and feel great.
                </p>
              </div>

              <div className="p-5 bg-white rounded-2xl shadow-sm">
                <h3 className="font-bold text-[#0F172A]">
                  Style
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  Timeless designs made for modern life.
                </p>
              </div>

            </div>
            <div className="grid grid-cols-3 gap-5 mt-10 pt-8 border-t border-gray-200">

  <div>
    <p className="text-3xl font-black text-[#0F172A]">
      500+
    </p>
    <p className="text-sm text-gray-500 mt-1">
      Happy Customers
    </p>
  </div>

  <div>
    <p className="text-3xl font-black text-[#0F172A]">
      1K+
    </p>
    <p className="text-sm text-gray-500 mt-1">
      Products Sold
    </p>
  </div>

  <div>
    <p className="text-3xl font-black text-[#0F172A]">
      5★
    </p>
    <p className="text-sm text-gray-500 mt-1">
      Customer Rating
    </p>
  </div>

</div>

            <Link
              to="/shop"
              className="inline-block mt-10 bg-[#0F172A] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#D2B48C] hover:text-[#0F172A] transition duration-300"
            >
              Explore Our Collection
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}