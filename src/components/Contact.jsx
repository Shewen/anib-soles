import { useState } from "react";
import {
  FaPhone,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Contact() {

    const [formData, setFormData] = useState({
  name: "",
  email: "",
  message: "",
});

const [submitted, setSubmitted] = useState(false);
  return (
    <section
      id="contact"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <p className="uppercase tracking-[6px] text-[#A67C52] font-semibold">
            Get In Touch
          </p>

          <h2 className="text-4xl sm:text-5xl font-black text-[#0F172A] mt-4">
            Let's talk about your style.
          </h2>

          <p className="text-gray-500 mt-5 max-w-2xl mx-auto leading-7">
            Have a question about our products, delivery or custom orders?
            We'd love to hear from you.
          </p>

        </div>


        <div className="grid lg:grid-cols-2 gap-12">

          {/* CONTACT INFORMATION */}

          <div className="bg-[#0F172A] text-white rounded-[2rem] p-8 sm:p-10">

            <h3 className="text-2xl font-bold">
              Contact Information
            </h3>

            <p className="text-slate-400 mt-3 leading-7">
              Reach out to us through any of the channels below.
              Our team will be happy to assist you.
            </p>


            <div className="space-y-7 mt-10">

              <div className="flex gap-4 items-start">

                

                <a
  href="tel:+2348000000000"
  className="flex gap-4 items-start group"
>
  <div className="w-12 h-12 rounded-xl bg-[#D2B48C] text-[#0F172A] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition">
    <FaPhone />
  </div>

  <div>
    <p className="font-semibold">
      Phone
    </p>

    <p className="text-slate-400 mt-1">
      +234 800 000 0000
    </p>
  </div>
</a>

              </div>


              <div className="flex gap-4 items-start">

                <a
  href="https://wa.me/2348000000000"
  target="_blank"
  rel="noopener noreferrer"
  className="flex gap-4 items-start group"
>
  <div className="w-12 h-12 rounded-xl bg-[#D2B48C] text-[#0F172A] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition">
    <FaWhatsapp />
  </div>

  <div>
    <p className="font-semibold">
      WhatsApp
    </p>

    <p className="text-slate-400 mt-1">
      Chat with us directly
    </p>
  </div>
</a>

               

              </div>


              <div className="flex gap-4 items-start">

                <div className="w-12 h-12 rounded-xl bg-[#D2B48C] text-[#0F172A] flex items-center justify-center flex-shrink-0">
                  <FaEnvelope />
                </div>

                <a
  href="mailto:hello@anibsoles.com"
  className="flex gap-4 items-start group"
>
  

  <div>
    <p className="font-semibold">
      Email
    </p>

    <p className="text-slate-400 mt-1">
      hello@anibsoles.com
    </p>
  </div>
</a>

              </div>


              <div className="flex gap-4 items-start">

                <div className="w-12 h-12 rounded-xl bg-[#D2B48C] text-[#0F172A] flex items-center justify-center flex-shrink-0">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <p className="font-semibold">
                    Location
                  </p>

                  <p className="text-slate-400 mt-1">
                    Ibadan, Nigeria
                  </p>
                </div>

              </div>

            </div>

          </div>


          {/* CONTACT FORM */}

          <form
  onSubmit={(e) => {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  }}
  className="bg-[#F8F6F2] rounded-[2rem] p-8 sm:p-10"
>

            <h3 className="text-2xl font-bold text-[#0F172A]">
              Send us a message
            </h3>

            <div className="space-y-5 mt-8">

              <div>

                <label className="block font-semibold mb-2">
                  Your Name
                </label>

                <input
                     type="text"
                    value={formData.name}
                onChange={(e) =>
                 setFormData({
                     ...formData,
                name: e.target.value,
                 })
            }
                placeholder="Enter your name"
                required
                className="w-full px-5 py-4 rounded-xl bg-white border border-gray-200 outline-none focus:border-[#D2B48C] transition"
            />

              </div>


              <div>

                <label className="block font-semibold mb-2">
                  Email Address
                </label>

                <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                        setFormData({
                     ...formData,
                 email: e.target.value,
                })
             }
                     placeholder="you@example.com"
                     required
                    className="w-full px-5 py-4 rounded-xl bg-white border border-gray-200 outline-none focus:border-[#D2B48C] transition"
            />

              </div>


              <div>

                <label className="block font-semibold mb-2">
                  Message
                </label>

                <textarea
                    rows="5"
                        value={formData.message}
                        onChange={(e) =>
                        setFormData({
                     ...formData,
                     message: e.target.value,
                    })
                }
                     placeholder="How can we help you?"
                     required
                     className="w-full px-5 py-4 rounded-xl bg-white border border-gray-200 outline-none focus:border-[#D2B48C] transition resize-none"
                />

              </div>
                    {submitted && (
  <div className="bg-green-100 text-green-700 px-5 py-4 rounded-xl">
    Thanks! Your message has been received.
  </div>
)}

              <button
                type="submit"
                className="w-full bg-[#0F172A] text-white py-4 rounded-xl font-semibold hover:bg-[#D2B48C] hover:text-[#0F172A] transition duration-300"
              >
                Send Message
              </button>

            </div>

          </form>

        </div>

      </div>
    </section>
  );
}