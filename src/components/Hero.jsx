import heroShoe from "../assets/images/hero.png";
import { Link } from "react-router-dom";
export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0F172A]">

      {/* Background Decorations */}

      <div className="absolute top-0 left-0 w-64 h-64 sm:w-96 sm:h-96 bg-[#D2B48C]/10 rounded-full blur-[100px] sm:blur-[120px]" />

      <div className="absolute bottom-0 right-0 w-72 h-72 sm:w-[500px] sm:h-[500px] bg-[#D2B48C]/10 rounded-full blur-[100px] sm:blur-[150px]" />


      {/* Main Container */}

      <div className="relative z-10 w-full max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] items-center gap-12 lg:gap-8">


          {/* ================= LEFT ================= */}

          <div className="animate-fadeInUp">

            {/* Badge */}

            <span className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-[#D2B48C]/10 border border-[#D2B48C]/20 text-[#D2B48C] text-xs sm:text-sm mb-6">

              ✨ Premium Handmade Since 2020

            </span>


            {/* Small Heading */}

            <p className="uppercase tracking-[5px] sm:tracking-[8px] text-[#D2B48C] mb-5 sm:mb-6 text-sm sm:text-base">

              Premium Collection

            </p>


            {/* Main Heading */}

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] text-white">

              Luxury.

              <span className="block text-[#D2B48C] mt-2">

                In every step.

              </span>

            </h1>


            {/* Description */}

            <p className="mt-6 sm:mt-8 text-lg sm:text-xl lg:text-xl text-slate-300 leading-7 sm:leading-9 max-w-xl">

              Discover handcrafted shoes and luxury leather bags
              designed for people who appreciate quality,
              confidence and timeless elegance.

            </p>


            {/* Buttons */}

            <div className="flex flex-col sm:flex-row gap-4 mt-8">

  <Link
  to="/shop"
  className="bg-[#D2B48C] text-[#0F172A] px-8 py-4 rounded-xl font-semibold hover:scale-105 transition duration-300 text-center"
>
  Shop Collection
</Link>

  <button
    className="w-full sm:w-auto px-8 py-4 border border-[#D2B48C] text-[#D2B48C] rounded-xl font-semibold text-base hover:bg-[#D2B48C] hover:text-[#0F172A] transition duration-300"
  >
    Explore
  </button>

</div>


            {/* ================= STATS ================= */}

            <div className="grid grid-cols-3 gap-3 sm:gap-6 lg:gap-10 mt-12 sm:mt-16">

              {/* Customers */}

              <div className="min-w-0">

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#D2B48C]">

                  500+

                </h2>

                <p className="text-xs sm:text-sm text-slate-400 mt-1">

                  Happy Customers

                </p>

              </div>


              {/* Products */}

              <div className="min-w-0">

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#D2B48C]">

                  1K+

                </h2>

                <p className="text-xs sm:text-sm text-slate-400 mt-1">

                  Products Sold

                </p>

              </div>


              {/* Rating */}

              <div className="min-w-0">

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#D2B48C]">

                  5★

                </h2>

                <p className="text-xs sm:text-sm text-slate-400 mt-1">

                  Customer Rating

                </p>

              </div>

            </div>

          </div>


          {/* ================= RIGHT ================= */}

          <div className="relative flex justify-end items-center animate-fadeInRight">
            {/* Glow */}

            <div className="absolute w-72 h-72 sm:w-[450px] sm:h-[450px] lg:w-[500px] lg:h-[500px] rounded-full bg-[#D2B48C]/30 blur-[100px] sm:blur-[150px] lg:blur-[170px]" />


            {/* Decorative Ring */}

            <div className="absolute w-72 h-72 sm:w-[450px] sm:h-[450px] lg:w-[600px] lg:h-[600px] rounded-full border border-[#D2B48C]/20" />


            {/* Shoe */}

            <img
              src={heroShoe}
              alt="Anib Soles"
              className="relative z-10 w-full max-w-[420px] sm:max-w-[520px] lg:max-w-[700px] h-auto animate-[float_4s_ease-in-out_infinite] drop-shadow-[0_30px_60px_rgba(0,0,0,.5)]"
            />

          </div>

        </div>

      </div>

    </section>
  );
}