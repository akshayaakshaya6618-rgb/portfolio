import { Cpu, Terminal, BrainCircuit } from "lucide-react";
import { motion } from "motion/react";
import { resumeData } from "../types";

export default function About() {
  const cards = [
    {
      icon: <Cpu className="w-5 h-5 text-blue-600" />,
      title: "VLSI Physical Design",
      desc: "Proficient in Verilog and FPGA-based hardware layouts using industry-grade EDA suites like Cadence and Vivado. Experienced in designing optimized SRAM cells and real-time controller circuitry."
    },
    {
      icon: <Terminal className="w-5 h-5 text-blue-600" />,
      title: "Embedded Systems",
      desc: "Hands-on expertise developing firmware and prototyping with Raspberry Pi, FPGAs, and microcontrollers. Experienced with debugging, signal testing, and sensor integrations."
    },
    {
      icon: <BrainCircuit className="w-5 h-5 text-blue-600" />,
      title: "Software & AI Systems",
      desc: "Full-stack development capabilities combined with experience creating privacy-focused AI pipelines, prompt engineering workflows, and machine learning models."
    }
  ];

  return (
    <section id="about" className="py-24 border-t border-slate-100 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left sticky sidebar info */}
          <div className="lg:col-span-5">
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block mb-3">01 // Profile</span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight mb-6">
              Engineering solutions at the intersection of hardware & code.
            </h2>
            <p className="text-xs font-mono text-slate-500 leading-relaxed uppercase tracking-wider">
              "Seeking to deliver production-ready engineering solutions and build impactful intelligent systems."
            </p>
          </div>

          {/* Right main descriptive blocks */}
          <div className="lg:col-span-7 space-y-8">
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-light">
              {resumeData.summary}
            </p>

            <div className="pt-6 border-t border-slate-100">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Core Specializations</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {cards.map((card, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white hover:border-slate-200 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center mb-4 shadow-sm">
                      {card.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 mb-2">{card.title}</h4>
                      <p className="text-xs text-slate-500 leading-relaxed font-normal">{card.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
