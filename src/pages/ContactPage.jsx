import Contact from "../components/Contact";
import SEO from "../components/SEO";
export default function ContactPage() {
  return (
    <>
    <SEO
  title="Contact Us"
  description="Get in touch with Anib Soles about premium shoes, luxury bags, delivery and custom orders."
  path="/contact"
/>
      {/* Contact Hero */}

      <section className="relative bg-[#0F172A] text-white overflow-hidden">

        <div className="absolute top-0 left-0 w-96 h-96 bg-[#D2B48C]/10 rounded-full blur-[120px]" />

        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#D2B48C]/10 rounded-full blur-[100px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 sm:py-32 text-center">

          <p className="uppercase tracking-[6px] text-[#D2B48C] font-semibold">
            Contact Us
          </p>

          <h1 className="text-5xl sm:text-6xl font-black mt-5">
            Let's Create Something
            <span className="block text-[#D2B48C] mt-2">
              Beautiful Together.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto mt-7 text-slate-300 text-lg leading-8">
            Whether you have a question about a product, need help
            with an order, or want to discuss a custom piece, we're
            here to help.
          </p>

        </div>

      </section>

      <Contact />
      
    </>
  );
}