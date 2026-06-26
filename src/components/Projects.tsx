import { useState } from "react";
import { ArrowUpRight, Cpu, Layers, Zap, ToggleLeft, HelpCircle, FileText, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { resumeData, Project } from "../types";

export default function Projects() {
  const [filter, setFilter] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ["All", "VLSI & Hardware", "Embedded Systems", "Software & AI"];

  const filteredProjects = filter === "All"
    ? resumeData.projects
    : resumeData.projects.filter(p => p.category === filter);

  // Technical design specs to enrich the modal with her actual project specs without inventing facts
  const projectArchitectures: Record<string, { diagram: string; specTable: Record<string, string> }> = {
    "proj-1": {
      diagram: "Wordline (WL) ──> [PG transistors] ──> Read port decoupling\nBL / BLB ─────────> [Cross-coupled Inverters] <─ Write circuitry",
      specTable: {
        "EDA Platform": "Cadence Virtuoso / Verilog",
        "Cell Topology": "8T SRAM (Separate read/write paths)",
        "Key Advantage": "Eliminated read-disturb, optimized SNM (Static Noise Margin)",
        "Power Target": "Low power consumption across process corners"
      }
    },
    "proj-2": {
      diagram: "Ultrasonic Sensors ──> GPIO Inputs ──> [Raspberry Pi Processing]\n                                                └──> Audio DAC ──> Audio Feedback",
      specTable: {
        "Controller": "Raspberry Pi",
        "Sensors": "Ultrasonic distance sensors",
        "Feedback": "Real-time audio notification synthesis",
        "Goal": "Obstacle detection walking aid for visually impaired"
      }
    },
    "proj-3": {
      diagram: "Breach Sensor Pins ──> GPIO ──> [FPGA Verilog State Machine]\n                                        └──> Real-time Circuit Isolator relays",
      specTable: {
        "Platform": "FPGA board",
        "HDL Language": "Verilog",
        "System Speed": "Real-time instant breach detection",
        "Protection": "Automatic power-down / isolation state"
      }
    },
    "proj-4": {
      diagram: "Raw Text Input ──> [Python NLP Parser Engine] ──> Sentence Weights\n                                                   └──> Summary Output",
      specTable: {
        "Pipeline": "Python NLP (Natural Language Processing)",
        "Core Feature": "Sentence condensation & text ranking",
        "Portfolio Web": "Handcrafted responsive layout with HTML/CSS/JS",
        "Design": "Clean mobile-first framework"
      }
    }
  };

  return (
    <section id="projects" className="py-24 border-t border-slate-100 bg-slate-50/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block mb-3">04 // Portfolio</span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
              Engineering Projects
            </h2>
            <p className="text-slate-500 text-sm mt-2 max-w-md font-light">
              Explore concrete systems, physical circuits, and applications built by Akshaya. Click any project to inspect the blueprint.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-1.5 bg-slate-100/80 border border-slate-200/40 p-1.5 rounded-xl w-fit">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all duration-200 cursor-pointer ${
                  filter === cat
                    ? "bg-white text-slate-950 shadow-xs font-semibold"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedProject(project)}
                className="group bg-white border border-slate-100 rounded-2xl p-6 md:p-8 cursor-pointer shadow-sm hover:shadow-lg hover:border-slate-200 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="text-[10px] font-mono uppercase bg-slate-50 text-slate-600 px-2.5 py-0.5 rounded-full border border-slate-200/60">
                      {project.category}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="text-lg md:text-xl font-display font-extrabold text-slate-900 group-hover:text-slate-950 flex items-center gap-1.5">
                    {project.title}
                    <ArrowUpRight className="w-4 h-4 opacity-0 -translate-y-0.5 translate-x-0.5 group-hover:opacity-100 transition-all text-slate-400" />
                  </h3>

                  <p className="text-xs text-slate-400 font-mono mt-1 mb-4 italic">
                    {project.type}
                  </p>

                  <p className="text-sm text-slate-600 font-light leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-slate-50 text-slate-500 border border-slate-200/60 text-[10px] font-mono shadow-2xs"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* CTA Footer */}
                  <div className="mt-4 flex items-center justify-between text-xs font-mono font-bold text-slate-900 pt-2">
                    <span className="underline underline-offset-4 decoration-slate-200 group-hover:decoration-slate-900 transition-colors">
                      Inspect Technical Blueprint
                    </span>
                    <span className="text-[10px] text-slate-400 font-normal">
                      Click to expand
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Modal Overlay for Technical Blueprint */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-slate-200 rounded-2xl shadow-xl max-w-xl w-full z-10 overflow-hidden"
              >
                {/* Header */}
                <div className="bg-slate-900 text-white p-6 relative shadow-md">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                    <span>{selectedProject.category} Blueprint</span>
                    <span>{selectedProject.year}</span>
                  </div>
                  <h4 className="text-xl font-display font-extrabold">{selectedProject.title}</h4>
                  <p className="text-xs text-slate-300 font-mono mt-1">{selectedProject.type}</p>

                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors p-1.5 rounded-full hover:bg-white/10 cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6 overflow-y-auto max-h-[70vh]">
                  {/* Detailed summary */}
                  <div>
                    <h5 className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-2 flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 text-blue-500" /> Project Summary
                    </h5>
                    <p className="text-sm text-slate-600 leading-relaxed font-light">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Textual Schematic Diagram */}
                  {projectArchitectures[selectedProject.id] && (
                    <div>
                      <h5 className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-2 flex items-center gap-1">
                        <Cpu className="w-3.5 h-3.5 text-blue-500" /> Architecture / Block Diagram
                      </h5>
                      <pre className="p-4 rounded-xl bg-slate-950 text-slate-200 font-mono text-[10px] sm:text-xs overflow-x-auto leading-relaxed border border-slate-800 shadow-inner">
                        {projectArchitectures[selectedProject.id].diagram}
                      </pre>
                    </div>
                  )}

                  {/* Spec Table */}
                  {projectArchitectures[selectedProject.id] && (
                    <div>
                      <h5 className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-2.5 flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5 text-blue-500" /> Implementation Parameters
                      </h5>
                      <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
                        {Object.entries(projectArchitectures[selectedProject.id].specTable).map(([key, value], index) => (
                          <div
                            key={key}
                            className={`flex justify-between p-3 border-b border-slate-100 last:border-b-0 ${
                              index % 2 === 0 ? "bg-slate-50/50" : "bg-white"
                            }`}
                          >
                            <span className="font-semibold text-slate-800">{key}</span>
                            <span className="text-slate-600 font-light text-right max-w-[60%]">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Technologies Used */}
                  <div>
                    <h5 className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-2">
                      Verified Skill Mapping
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md bg-slate-50 text-slate-700 border border-slate-200/60 text-xs font-mono font-medium flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3 h-3 text-blue-500" /> {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer close button */}
                <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2 rounded-lg bg-slate-900 text-white font-medium text-xs hover:bg-slate-800 cursor-pointer transition-colors"
                  >
                    Close Blueprint
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
