import logo from "../assets/images/logo.png";

export default function LoadingScreen() {
  return (
<div className="fixed inset-0 z-[9999] bg-[#0F172A] flex flex-col items-center justify-center animate-loadingFade">      
      {/* Logo */}
      <div className="animate-logo">
        <img
          src={logo}
          alt="Anib Soles"
          className="w-40 sm:w-52 object-contain"
        />
      </div>

      {/* Loading Line */}
      <div className="mt-8 w-40 sm:w-52 h-[2px] bg-white/10 overflow-hidden rounded-full">
        <div className="loading-line h-full bg-[#D2B48C]" />
      </div>

      {/* Text */}
      <p className="mt-4 text-[#D2B48C] text-xs tracking-[5px] uppercase">
        Premium Handmade
      </p>

    </div>
  );
}