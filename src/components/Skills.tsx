import { useState } from "react";
import { Wrench, Code2, Cpu, Database, Languages } from "lucide-react";
import { motion } from "motion/react";
import { resumeData } from "../types";

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const categories = [
    {
      title: "Programming Languages",
      icon: <Code2 className="w-5 h-5 text-blue-600" />,
      skills: resumeData.skills.languages,
      description: "Core languages used for hardware coding (Verilog) and software scripting/full-stack."
    },
    {
      title: "EDA & Developer Tools",
      icon: <Wrench className="w-5 h-5 text-blue-600" />,
      skills: resumeData.skills.edaTools,
      description: "Industry standard tools for semiconductor design, circuit simulation, and signal testing."
    },
    {
      title: "Hardware Platforms",
      icon: <Cpu className="w-5 h-5 text-blue-600" />,
      skills: resumeData.skills.hardware,
      description: "Physical boards and programmable arrays implemented in embedded solutions."
    },
    {
      title: "Databases",
      icon: <Database className="w-5 h-5 text-blue-600" />,
      skills: resumeData.skills.databases,
      description: "Relational and document-oriented databases for robust full-stack storage."
    }
  ];

  return (
    <section id="skills" className="py-24 border-t border-slate-100 bg-slate-50/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block mb-3">02 // Capabilities</span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
            Technical Stack & Ecosystem
          </h2>
          <p className="text-slate-500 text-sm mt-2 max-w-lg font-light">
            An interdisciplinary skillset crossing structural hardware design, embedded processors, and modern web databases.
          </p>
        </div>

        {/* Skill Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:border-slate-200 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center">
                    {cat.icon}
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{cat.title}</h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-light mb-6">
                  {cat.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    onMouseEnter={() => setHoveredSkill(skill)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className={`px-2.5 py-1 text-xs font-mono rounded-md border transition-all duration-250 cursor-default ${
                      hoveredSkill === skill
                        ? "bg-slate-900 text-white border-slate-900 scale-[1.03]"
                        : "bg-slate-50 text-slate-700 border-slate-200/60"
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Spoken Languages & Global Competency Banner */}
        <div className="border border-slate-100 bg-white rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white">
              <Languages className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Multilingual & Global Communication</h4>
              <p className="text-xs text-slate-400 mt-1 font-light">
                Her spoken languages facilitate cross-regional engineering collaboration across diverse teams.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {resumeData.skills.spokenLanguages.map((lang) => (
              <div
                key={lang.name}
                className="px-4 py-2 rounded-lg bg-slate-50 border border-slate-200/60 flex items-center space-x-2 text-xs"
              >
                <span className="font-semibold text-slate-800">{lang.name}</span>
                <span className="text-[10px] font-mono uppercase bg-slate-200/40 text-slate-600 px-1.5 py-0.5 rounded">
                  {lang.proficiency}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
