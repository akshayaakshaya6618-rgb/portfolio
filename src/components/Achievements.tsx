import React from "react";
import { Trophy, Award, Landmark, FileAudio, Users } from "lucide-react";
import { motion } from "motion/react";
import { resumeData } from "../types";

export default function Achievements() {
  const icons: Record<string, React.ReactNode> = {
    "ach-1": <Trophy className="w-5 h-5 text-amber-500" />,
    "ach-2": <Users className="w-5 h-5 text-blue-600" />,
    "ach-3": <Award className="w-5 h-5 text-blue-600" />,
    "ach-4": <FileAudio className="w-5 h-5 text-blue-600" />
  };

  return (
    <section id="achievements" className="py-24 border-t border-slate-100 bg-slate-50/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block mb-3">06 // Recognition</span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
            Achievements & Co-Curriculars
          </h2>
          <p className="text-slate-500 text-sm mt-2 max-w-lg font-light">
            Award-winning performances at technical symposia, hackathons, and published academic research presentations.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {resumeData.achievements.map((ach, idx) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:border-slate-200 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Icon wrapper */}
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-5">
                  {icons[ach.id] || <Award className="w-5 h-5 text-blue-600" />}
                </div>

                <h4 className="text-sm font-bold text-slate-900 leading-relaxed mb-4">
                  {ach.description}
                </h4>
              </div>

              {/* Extra info/location footer */}
              {ach.location && (
                <div className="pt-3 border-t border-slate-100 flex items-center space-x-1.5 text-xs text-slate-400 font-mono">
                  <Landmark className="w-3.5 h-3.5 text-slate-300" />
                  <span className="truncate">{ach.location}</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
