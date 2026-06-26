import { useState } from "react";
import { GraduationCap, Award, Search, Check, ExternalLink, Calendar } from "lucide-react";
import { motion } from "motion/react";
import { resumeData } from "../types";

export default function Education() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCerts = resumeData.certifications.filter((cert) =>
    cert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cert.issuer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="education" className="py-24 border-t border-slate-100 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Column: Education */}
          <div className="lg:col-span-5">
            <div className="mb-12">
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block mb-3">05 // Foundation</span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
                Academic Education
              </h2>
              <p className="text-slate-500 text-sm mt-2 font-light">
                Her structural academic baseline in Electronics and Communication Engineering from premier colleges.
              </p>
            </div>

            <div className="space-y-8">
              {resumeData.education.map((edu, idx) => (
                <motion.div
                   key={edu.degree}
                   initial={{ opacity: 0, y: 15 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.5, delay: idx * 0.1 }}
                   className="p-6 rounded-2xl border border-slate-200/60 bg-slate-50/30 flex items-start gap-4 hover:border-slate-350 hover:bg-slate-50/50 transition-all shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5 text-blue-400" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs font-mono text-slate-400 font-semibold uppercase flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-300" /> {edu.duration}
                      </span>
                      <span className="text-sm font-mono font-bold text-slate-900 bg-white border border-slate-200 px-2.5 py-0.5 rounded-full shadow-2xs">
                        {edu.metrics}
                      </span>
                    </div>
                    <h4 className="text-base font-extrabold text-slate-900 mt-1">
                      {edu.degree}
                    </h4>
                    <p className="text-sm text-slate-600 font-medium">
                      {edu.institution}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Certifications */}
          <div className="lg:col-span-7">
            <div className="mb-12">
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block mb-3">06 // Credentials</span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
                Certifications & Workshops
              </h2>
              <p className="text-slate-500 text-sm mt-2 font-light">
                Professional courses, workshops, and skills verified by major industry bodies.
              </p>
            </div>

            {/* Certification Search bar */}
            <div className="relative mb-6">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="Search certifications (e.g., Python, IoT, ML, Cloud)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white transition-all shadow-2xs"
              />
            </div>

            {/* Grid of Certifications */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[360px] overflow-y-auto pr-2 custom-scrollbar border border-slate-100 rounded-xl p-3 bg-slate-50/20">
              {filteredCerts.length > 0 ? (
                filteredCerts.map((cert) => (
                  <div
                    key={cert.name}
                    className="p-3.5 rounded-lg border border-slate-200/60 bg-white flex items-start gap-2.5 shadow-sm hover:border-slate-300 transition-colors"
                  >
                    <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-100">
                      <Check className="w-3 h-3" />
                    </div>
                    <div className="min-w-0">
                      <h5 className="text-xs font-bold text-slate-900 truncate leading-snug">
                        {cert.name}
                      </h5>
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mt-0.5">
                        {cert.issuer}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-2 py-12 text-center">
                  <p className="text-sm text-slate-400 font-light">
                    No matching credentials found. Try searching for other terms.
                  </p>
                </div>
              )}
            </div>
            <div className="mt-3 text-[10px] text-slate-400 font-mono text-right">
              Showing {filteredCerts.length} of {resumeData.certifications.length} credentials
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
