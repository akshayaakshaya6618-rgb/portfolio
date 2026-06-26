import { Briefcase, Calendar, MapPin, Layers } from "lucide-react";
import { motion } from "motion/react";
import { resumeData } from "../types";

export default function Experience() {
  return (
    <section id="experience" className="py-24 border-t border-slate-100 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block mb-3">03 // Timeline</span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
            Professional Experience
          </h2>
          <p className="text-slate-500 text-sm mt-2 max-w-lg font-light">
            Hands-on internships building full-stack web architectures and engineering hardware-level electronic prototypes.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl border-l border-slate-200 ml-4 md:ml-6 pl-8 md:pl-12 space-y-16">
          {resumeData.internships.map((job, idx) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative group"
            >
              {/* Timeline dot */}
              <span className="absolute -left-[41px] md:-left-[57px] top-1.5 flex items-center justify-center w-6 h-6 rounded-full bg-white border-2 border-slate-900 group-hover:bg-slate-900 transition-colors duration-300 shadow-xs">
                <Briefcase className="w-3 h-3 text-slate-900 group-hover:text-white transition-colors duration-300" />
              </span>

              {/* Header card info */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50/70 px-2.5 py-1 rounded border border-blue-100">
                    {job.company}
                  </span>
                  <h3 className="text-xl font-display font-extrabold text-slate-900 mt-2">
                    {job.role}
                  </h3>
                </div>
                <div className="flex items-center space-x-4 text-xs font-mono text-slate-500">
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{job.duration}</span>
                  </span>
                </div>
              </div>

              {/* Work highlights */}
              <ul className="space-y-3 mb-6">
                {job.highlights.map((highlight, hIdx) => (
                  <li key={hIdx} className="text-sm text-slate-600 leading-relaxed flex items-start space-x-2.5 font-light">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 shrink-0"></span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              {/* Technologies utilized */}
              <div className="flex items-center space-x-2 flex-wrap gap-y-2">
                <span className="text-[10px] font-mono text-slate-400 font-bold mr-1 flex items-center gap-1">
                  <Layers className="w-3 h-3 text-slate-300" /> APPLIED:
                </span>
                {job.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-0.5 rounded bg-slate-50 text-slate-600 border border-slate-200/60 text-xs font-mono font-medium shadow-2xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
