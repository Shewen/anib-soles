import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebookF,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white">

      {/* Main Footer */}

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}

          <div>

            <h2 className="text-3xl font-black tracking-wide">
              ANIB <span className="text-[#D2B48C]">SOLES</span>
            </h2>

            <p className="mt-5 text-slate-400 leading-7 max-w-sm">
              Premium handmade shoes and luxury leather bags
              crafted for people who appreciate quality,
              confidence and timeless elegance.
            </p>

            {/* Socials */}

            <div className="flex gap-3 mt-7">

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D2B48C] hover:text-[#0F172A] transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D2B48C] hover:text-[#0F172A] transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D2B48C] hover:text-[#0F172A] transition"
              >
                <FaTiktok />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D2B48C] hover:text-[#0F172A] transition"
              >
                <FaWhatsapp />
              </a>

            </div>

          </div>


          {/* Quick Links */}

          <div>

            <h3 className="text-lg font-bold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-slate-400">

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
                <a
                  href="#about"
                  className="hover:text-[#D2B48C] transition"
                >
                  About Us
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="hover:text-[#D2B48C] transition"
                >
                  Contact Us
                </a>
              </li>

            </ul>

          </div>


          {/* Categories */}

          <div>

            <h3 className="text-lg font-bold mb-6">
              Categories
            </h3>

            <ul className="space-y-4 text-slate-400">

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


          {/* Contact */}

          <div>

            <h3 className="text-lg font-bold mb-6">
              Contact
            </h3>

            <div className="space-y-4 text-slate-400">

              <p>
                📍 Ibadan, Nigeria
              </p>

              <p>
                📞 +234 800 000 0000
              </p>

              <p>
                ✉️ hello@anibsoles.com
              </p>

              <p>
                🕒 Mon – Sat: 9AM – 6PM
              </p>

            </div>

          </div>

        </div>


        {/* Newsletter */}

        <div className="mt-16 pt-10 border-t border-white/10">

          <div className="grid md:grid-cols-2 gap-8 items-center">

            <div>

              <h3 className="text-2xl font-bold">
                Stay in the loop
              </h3>

              <p className="text-slate-400 mt-2">
                Get updates about new collections and exclusive offers.
              </p>

            </div>

            <div className="flex flex-col sm:flex-row gap-3">

              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-4 rounded-xl bg-white text-[#0F172A] outline-none"
              />

              <button
                className="px-7 py-4 rounded-xl bg-[#D2B48C] text-[#0F172A] font-semibold hover:bg-[#C19A6B] transition"
              >
                Subscribe
              </button>

            </div>

          </div>

        </div>

      </div>


      {/* Copyright */}

      <div className="border-t border-white/10">

        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between gap-3 text-sm text-slate-500">

          <p>
            © {new Date().getFullYear()} Anib Soles. All rights reserved.
          </p>

          <p>
            Crafted with precision & passion.
          </p>

        </div>

      </div>

    </footer>
  );
}