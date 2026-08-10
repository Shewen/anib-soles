import About from "../components/About";
import SEO from "../components/SEO";
export default function AboutPage() {
  return (

    <>
     <SEO
        title="About Us"
        description="Learn about Anib Soles and our passion for creating premium handcrafted shoes and luxury leather bags."
        path="/about"
      />
      {/* Page Hero */}
      <section className="relative bg-[#0F172A] text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D2B48C]/10 rounded-full blur-[120px]" />

        <div className="max-w-7xl mx-auto px-6 py-24 sm:py-32 text-center relative z-10">
          <p className="uppercase tracking-[6px] text-[#D2B48C] font-semibold">
            About Anib Soles
          </p>

          <h1 className="text-5xl sm:text-6xl font-black mt-5">
            More Than Just
            <span className="block text-[#D2B48C] mt-2">
              Footwear.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto mt-7 text-slate-300 text-lg leading-8">
            We create premium handmade shoes and luxury leather
            products designed to give you confidence in every step.
          </p>
        </div>
      </section>

      {/* About Content */}
      <About />
    </>
  );
}