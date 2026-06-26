import { ArrowRight, Mail, Phone, MapPin, Cpu, Database, Binary } from "lucide-react";
import { motion } from "motion/react";
import { resumeData } from "../types";

export default function Hero() {
  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      window.scrollTo({ top: elementPosition - offset, behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      window.scrollTo({ top: elementPosition - offset, behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-16 flex flex-col justify-center overflow-hidden bg-white">
      {/* Visual background wireframe pattern representing VLSI physical design/Silicon schematic */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <svg
          className="absolute w-full h-full opacity-[0.03] text-slate-900"
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
        >
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
            <pattern id="dotGrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dotGrid)" />
          {/* Schematic lines */}
          <path
            d="M 100 200 L 300 200 L 300 400 L 500 400 M 200 150 L 200 350 L 450 350 L 450 500"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d="M 800 100 L 800 300 L 1000 300 M 900 250 L 1100 250"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle cx="300" cy="200" r="4" fill="currentColor" />
          <circle cx="300" cy="400" r="4" fill="currentColor" />
          <circle cx="450" cy="350" r="4" fill="currentColor" />
          <circle cx="800" cy="300" r="4" fill="currentColor" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full z-10 relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left main content block */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 rounded-full px-3.5 py-1.5 w-fit mb-6"
          >
            <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse"></span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600">
              Seeking VLSI or Embedded Systems Opportunities
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-6"
          >
            Hi, I'm <span className="text-slate-950 underline decoration-slate-200 decoration-wavy underline-offset-8">M. Akshaya</span>
          </motion.h1>

          {/* Focus Subtitle Tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-2 mb-6"
          >
            <span className="px-3.5 py-1 bg-slate-900 text-white rounded-md text-xs font-mono flex items-center gap-1.5 shadow-sm">
              <Cpu className="w-3.5 h-3.5" /> ECE Undergraduate
            </span>
            <span className="px-3.5 py-1 bg-slate-50 text-slate-800 rounded-md text-xs font-mono flex items-center gap-1.5 border border-slate-200 shadow-sm">
              <Binary className="w-3.5 h-3.5 text-blue-600" /> VLSI Physical Design
            </span>
            <span className="px-3.5 py-1 bg-slate-50 text-slate-800 rounded-md text-xs font-mono flex items-center gap-1.5 border border-slate-200 shadow-sm">
              <Database className="w-3.5 h-3.5 text-blue-600" /> Full Stack Developer
            </span>
          </motion.div>

          {/* Mini Pitch */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-base sm:text-lg text-slate-500 font-normal leading-relaxed mb-8 max-w-xl"
          >
            I bridge the gap between silicon layout and full-stack software. I specialize in designing 
            highly efficient VLSI circuitry and embedding intelligence within physical hardware, 
            backed by modern web architectures.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-3.5 mb-12"
          >
            <button
              onClick={scrollToProjects}
              className="inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-full bg-slate-900 text-white font-medium hover:bg-slate-800 transition-all cursor-pointer group shadow-sm text-sm"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={scrollToContact}
              className="inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-full bg-white text-slate-900 border border-slate-200 font-medium hover:bg-slate-50 transition-colors cursor-pointer text-sm shadow-sm"
            >
              <span>Get in Touch</span>
            </button>
          </motion.div>

          {/* Contact coordinates strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-100"
          >
            <a
              href={`mailto:${resumeData.contact.email}`}
              className="flex items-center space-x-2.5 text-slate-500 hover:text-slate-900 transition-colors group"
            >
              <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 group-hover:bg-slate-100 border border-slate-100">
                <Mail className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-400">Email</span>
                <span className="block text-xs font-medium truncate max-w-[150px] sm:max-w-[180px]">{resumeData.contact.email}</span>
              </div>
            </a>

            <a
              href={`tel:${resumeData.contact.phone}`}
              className="flex items-center space-x-2.5 text-slate-500 hover:text-slate-900 transition-colors group"
            >
              <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 group-hover:bg-slate-100 border border-slate-100">
                <Phone className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-400">Phone</span>
                <span className="block text-xs font-medium">{resumeData.contact.phone}</span>
              </div>
            </a>

            <div className="flex items-center space-x-2.5 text-slate-500">
              <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 border border-slate-100">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-400">Location</span>
                <span className="block text-xs font-medium">{resumeData.contact.location}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right illustrative block - Silicon Die layout mockup */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full max-w-[360px] aspect-square rounded-3xl border border-slate-100 p-6 bg-white shadow-xl relative flex flex-col justify-between overflow-hidden"
          >
            {/* Ambient subtle glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-slate-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

            {/* VLSI Micro-architecture design representation */}
            <div className="grid grid-cols-4 gap-2 h-full w-full">
              {/* Row 1 */}
              <div className="border border-slate-100 rounded-xl p-2 flex flex-col justify-between bg-slate-50">
                <span className="text-[8px] font-mono text-slate-400">ALU_0</span>
                <div className="h-1 bg-slate-900 rounded-full w-2/3"></div>
              </div>
              <div className="border border-slate-100 rounded-xl p-2 flex flex-col justify-between bg-slate-50">
                <span className="text-[8px] font-mono text-slate-400">ALU_1</span>
                <div className="h-1 bg-slate-900 rounded-full w-1/2"></div>
              </div>
              <div className="border border-slate-100 rounded-xl p-2 col-span-2 flex flex-col justify-between bg-slate-900 text-white shadow-sm">
                <span className="text-[8px] font-mono text-slate-300">SRAM_8T</span>
                <div className="flex items-center space-x-1">
                  <span className="text-[10px] font-mono font-bold">128 KB</span>
                </div>
              </div>

              {/* Row 2 */}
              <div className="border border-slate-100 rounded-xl p-2 col-span-2 flex flex-col justify-between bg-slate-50">
                <span className="text-[8px] font-mono text-slate-400">CONTROL_UNIT</span>
                <div className="space-y-1">
                  <div className="h-0.5 bg-slate-300 rounded-full w-full"></div>
                  <div className="h-0.5 bg-slate-300 rounded-full w-3/4"></div>
                </div>
              </div>
              <div className="border border-slate-100 rounded-xl p-2 flex flex-col justify-between bg-slate-50">
                <span className="text-[8px] font-mono text-slate-400">REG_A</span>
                <span className="text-[10px] font-mono text-slate-600 font-semibold">0x4F</span>
              </div>
              <div className="border border-slate-100 rounded-xl p-2 flex flex-col justify-between bg-slate-50">
                <span className="text-[8px] font-mono text-slate-400">REG_B</span>
                <span className="text-[10px] font-mono text-slate-600 font-semibold">0x9C</span>
              </div>

              {/* Row 3 */}
              <div className="border border-slate-100 rounded-xl p-2 flex flex-col justify-between bg-slate-50 col-span-2">
                <span className="text-[8px] font-mono text-slate-400">FPGA_BREACH</span>
                <div className="inline-flex self-start items-center space-x-1 bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider">
                  <span className="w-1 h-1 bg-emerald-500 rounded-full"></span>
                  <span>Active</span>
                </div>
              </div>
              <div className="border border-slate-100 rounded-xl p-2 col-span-2 flex flex-col justify-between bg-slate-50">
                <span className="text-[8px] font-mono text-slate-400">I2C_UART_SPI</span>
                <div className="flex justify-between items-center text-[7px] font-mono text-slate-500">
                  <span>SCL</span>
                  <span>SDA</span>
                  <span>TX</span>
                  <span>RX</span>
                </div>
              </div>

              {/* Row 4 */}
              <div className="border border-slate-100 rounded-xl p-2 col-span-4 flex flex-col justify-between bg-slate-50 relative">
                <div className="flex justify-between items-center">
                  <span className="text-[8px] font-mono text-slate-400">FULL_STACK_BRIDGE_API</span>
                  <span className="text-[8px] font-mono text-slate-400">/api/v1/hardware</span>
                </div>
                <div className="h-1 bg-slate-200 rounded-full w-full relative overflow-hidden">
                  <div className="absolute top-0 left-0 bottom-0 bg-slate-900 w-3/4 rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-3 right-3 flex items-center space-x-1.5 bg-slate-900 text-white rounded-full px-2.5 py-1 text-[9px] font-mono shadow-md">
              <Cpu className="w-3 h-3 animate-spin text-blue-400" />
              <span>CLOCK: 50 MHz</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
