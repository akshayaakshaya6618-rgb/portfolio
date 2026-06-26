import { ArrowUp, ShieldCheck, Heart } from "lucide-react";
import { resumeData } from "../types";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-100 bg-white py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Side: Brand name and info */}
        <div className="text-center md:text-left space-y-1.5">
          <span className="font-display font-extrabold text-slate-900 tracking-tight text-sm">
            M. AKSHAYA
          </span>
          <p className="text-[11px] text-slate-400 font-mono">
            © 2026 M. Akshaya. All rights reserved. • Handcrafted Portfolio
          </p>
        </div>

        {/* Center: Resume verification status stamp */}
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-150 text-[10px] font-mono text-slate-500">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
          <span>Resume Verified Credentials</span>
        </div>

        {/* Right Side: Back to top */}
        <button
          onClick={scrollToTop}
          className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-slate-200 text-xs font-mono text-slate-500 hover:text-slate-900 hover:border-slate-900 cursor-pointer transition-colors"
          aria-label="Back to top"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5 text-blue-500" />
        </button>
      </div>
    </footer>
  );
}
