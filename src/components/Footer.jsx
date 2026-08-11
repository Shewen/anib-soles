import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaArrowRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white">

      {/* NEWSLETTER */}

      <div className="border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-16">

          <div className="grid lg:grid-cols-2 gap-10 items-center">

            <div>
              <p className="uppercase tracking-[5px] text-[#D2B48C] text-sm font-semibold">
                Stay Connected
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold mt-3">
                Stay in the style loop.
              </h2>

              <p className="text-slate-400 mt-4 max-w-xl leading-7">
                Be the first to discover new arrivals, exclusive collections
                and special offers from Anib Soles.
              </p>
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-5 py-4 rounded-xl bg-white text-[#0F172A] outline-none border-2 border-transparent focus:border-[#D2B48C]"
              />

              <button
                type="submit"
                className="flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#D2B48C] text-[#0F172A] font-semibold hover:bg-[#C19A6B] transition"
              >
                Subscribe
                <FaArrowRight />
              </button>
            </form>

          </div>

        </div>
      </div>


      {/* MAIN FOOTER */}

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* BRAND */}

          <div>

            <Link
              to="/"
              className="text-3xl font-black tracking-tight"
            >
              ANIB <span className="text-[#D2B48C]">SOLES</span>
            </Link>

            <p className="text-slate-400 mt-5 leading-7 max-w-sm">
              Premium handcrafted shoes and luxury leather bags created
              for style, comfort and confidence.
            </p>

            {/* SOCIALS */}

            <div className="flex gap-3 mt-7">

              <a
                href="#"
                aria-label="Instagram"
                className="w-11 h-11 rounded-full border border-slate-600 flex items-center justify-center hover:bg-[#D2B48C] hover:text-[#0F172A] hover:border-[#D2B48C] transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="w-11 h-11 rounded-full border border-slate-600 flex items-center justify-center hover:bg-[#D2B48C] hover:text-[#0F172A] hover:border-[#D2B48C] transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                aria-label="WhatsApp"
                className="w-11 h-11 rounded-full border border-slate-600 flex items-center justify-center hover:bg-[#D2B48C] hover:text-[#0F172A] hover:border-[#D2B48C] transition"
              >
                <FaWhatsapp />
              </a>

            </div>

          </div>


          {/* QUICK LINKS */}

          <div>

            <h3 className="font-bold text-lg">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-4 text-slate-400">

              <li>
                <Link
                  to="/"
                  className="hover:text-[#D2B48C] transition"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/shop"
                  className="hover:text-[#D2B48C] transition"
                >
                  Shop
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="hover:text-[#D2B48C] transition"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#D2B48C] transition"
                >
                  Contact Us
                </Link>
              </li>

            </ul>

          </div>


          {/* SHOP */}

          <div>

            <h3 className="font-bold text-lg">
              Shop
            </h3>

            <ul className="mt-6 space-y-4 text-slate-400">

              <li>
                <Link
                  to="/category/mens-shoes"
                  className="hover:text-[#D2B48C] transition"
                >
                  Men's Shoes
                </Link>
              </li>

              <li>
                <Link
                  to="/category/womens-shoes"
                  className="hover:text-[#D2B48C] transition"
                >
                  Women's Shoes
                </Link>
              </li>

              <li>
                <Link
                  to="/category/mens-bags"
                  className="hover:text-[#D2B48C] transition"
                >
                  Men's Bags
                </Link>
              </li>

              <li>
                <Link
                  to="/category/womens-bags"
                  className="hover:text-[#D2B48C] transition"
                >
                  Women's Bags
                </Link>
              </li>

            </ul>

          </div>


          {/* CUSTOMER CARE */}

          <div>

            <h3 className="font-bold text-lg">
              Customer Care
            </h3>

            <ul className="mt-6 space-y-4 text-slate-400">

              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#D2B48C] transition"
                >
                  Contact Support
                </Link>
              </li>

              <li>
                <span>
                  Fast Nationwide Delivery
                </span>
              </li>

              <li>
                <span>
                  Secure Payment
                </span>
              </li>

              <li>
                <span>
                  Premium Quality Guarantee
                </span>
              </li>

            </ul>

          </div>

        </div>

      </div>


      {/* BOTTOM BAR */}

      <div className="border-t border-slate-700">

        <div className="max-w-7xl mx-auto px-6 py-6">

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">

            <p className="text-center sm:text-left">
              © {new Date().getFullYear()} Anib Soles. All rights reserved.
            </p>

            <p>
              Crafted with care in Nigeria 🇳🇬
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}