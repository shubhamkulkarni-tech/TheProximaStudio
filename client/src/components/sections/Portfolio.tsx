
"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Brand Identity",
    category: "Branding & Strategy",
    year: "2026",
    type: "brand",
    description: "Building identities with a distinctive point of view.",
  },
  {
    number: "02",
    name: "Digital Experience",
    category: "Design & Development",
    year: "2026",
    type: "digital",
    description: "Creating digital experiences beyond the ordinary.",
  },
  {
    number: "03",
    name: "Creative Direction",
    category: "Art Direction & Visuals",
    year: "2026",
    type: "creative",
    description: "Turning ambitious concepts into visual stories.",
  },
];

function ProjectPreview({ type }: { type: string }) {
  if (type === "brand") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#3157E8]">
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
            backgroundSize: "35px 35px",
          }}
        />

        <motion.div
          initial={{ rotate: -25, scale: 0.7 }}
          animate={{ rotate: 45, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="absolute h-[65%] aspect-square border border-white/40"
        />

        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative text-[clamp(6rem,12vw,10rem)] font-semibold tracking-[-0.13em] text-[#F3F0E8]"
        >
          A<span className="text-[#F07845]">.</span>
        </motion.div>

        <span className="absolute bottom-5 left-5 text-[9px] uppercase tracking-[0.25em] text-white/70">
          Identity / 001
        </span>
      </div>
    );
  }

  if (type === "digital") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#E6E4DB]">
        <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-[#F07845]/25 blur-3xl" />

        <motion.div
          initial={{ rotate: -16, y: 30, opacity: 0 }}
          animate={{ rotate: -7, y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative w-[70%] overflow-hidden rounded-lg bg-[#171B24] p-6 shadow-2xl sm:p-8"
        >
          <div className="mb-8 flex items-center justify-between">
            <span className="text-[8px] tracking-[0.2em] text-white">
              DIGITAL / STUDIO
            </span>
            <span className="h-2 w-2 rounded-full bg-[#F07845]" />
          </div>

          <h3 className="text-[clamp(2rem,5vw,4rem)] font-medium leading-[0.9] tracking-[-0.08em] text-[#F3F0E8]">
            Think
            <br />
            beyond
            <br />
            <span className="italic text-[#C0B89A]">limits.</span>
          </h3>

          <div className="mt-8 flex justify-between border-t border-white/20 pt-4">
            <span className="text-[8px] uppercase tracking-widest text-white/50">
              Explore more
            </span>
            <ArrowUpRight size={16} className="text-[#F07845]" />
          </div>
        </motion.div>

        <span className="absolute bottom-5 left-5 text-[9px] uppercase tracking-[0.25em] text-[#171B24]/60">
          Experience / 002
        </span>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#254438]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(192,184,154,0.22),transparent_65%)]" />

      <motion.div
        initial={{ rotate: -50, scale: 0.6 }}
        animate={{ rotate: 360, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute h-[70%] aspect-square rounded-full border border-[#C0B89A]/50"
      />

      <motion.div
        initial={{ rotate: 0, scale: 0 }}
        animate={{ rotate: 45, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="absolute h-[45%] aspect-square bg-[#C0B89A]"
      />

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="absolute h-[18%] aspect-square rounded-full bg-[#F07845]"
      />

      <span className="absolute bottom-5 left-5 text-[9px] uppercase tracking-[0.25em] text-white/60">
        Direction / 003
      </span>
    </div>
  );
}

export default function Portfolio() {
  const [activeProject, setActiveProject] = useState(0);
  const reduceMotion = useReducedMotion();

  const active = projects[activeProject];

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#F3F0E8] px-6 py-20 text-[#171B24] sm:px-10 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1250px]">

        {/* SECTION HEADER */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-[#F07845]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#737987]">
                Selected Work / 2026
              </span>
            </div>

            <h2 className="text-[clamp(3rem,6vw,5.7rem)] font-medium leading-[0.93] tracking-[-0.075em]">
              Selected work.
              <br />
              <span className="font-normal italic text-[#3157E8]">
                Distinctive thinking.
              </span>
            </h2>
          </div>

          <p className="max-w-[250px] text-sm leading-7 text-[#737987] md:pb-2">
            A different perspective on ideas, design and digital
            experiences.
          </p>
        </motion.div>

        {/* EDITORIAL PROJECT SHOWCASE */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16">

          {/* PROJECT LIST */}
          <div className="min-w-0">
            <div className="mb-3 flex items-center justify-between border-b border-[#171B24]/20 pb-3">
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#737987]">
                Project / Discipline
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#737987]">
                2026
              </span>
            </div>

            {projects.map((project, index) => {
              const isActive = activeProject === index;

              return (
                <motion.button
                  key={project.number}
                  type="button"
                  onMouseEnter={() => setActiveProject(index)}
                  onFocus={() => setActiveProject(index)}
                  onClick={() => setActiveProject(index)}
                  className={`group flex w-full items-center justify-between gap-3 border-b border-[#171B24]/15 py-6 text-left transition-colors duration-300 sm:py-8 ${
                    isActive ? "text-[#3157E8]" : "text-[#171B24]"
                  }`}
                  whileHover={reduceMotion ? undefined : { x: 5 }}
                  transition={{ duration: 0.25 }}
                  aria-pressed={isActive}
                >
                  <div className="flex min-w-0 items-start gap-4 sm:gap-6">
                    <span className="pt-2 text-[9px] tracking-wider text-[#737987]">
                      {project.number}
                    </span>

                    <div className="min-w-0">
                      <h3 className="text-[clamp(1.45rem,3vw,2.5rem)] font-medium leading-tight tracking-[-0.06em]">
                        {project.name}
                      </h3>

                      <p className="mt-2 text-[9px] uppercase tracking-[0.15em] text-[#737987] sm:text-[10px]">
                        {project.category}
                      </p>
                    </div>
                  </div>

                  <motion.span
                    animate={{
                      rotate: isActive ? 45 : 0,
                      color: isActive ? "#3157E8" : "#737987",
                    }}
                    transition={{ duration: 0.25 }}
                    className="shrink-0"
                  >
                    <ArrowUpRight size={22} strokeWidth={1.4} />
                  </motion.span>
                </motion.button>
              );
            })}

            <div className="mt-7 flex items-center justify-between">
              <span className="text-[9px] uppercase tracking-[0.18em] text-[#737987]">
                Hover to explore
              </span>
              <span className="text-[9px] tracking-widest text-[#737987]">
                03 PROJECTS
              </span>
            </div>
          </div>

          {/* INTERACTIVE PREVIEW */}
          <div className="relative hidden lg:block">
            <div className="relative aspect-[4/4.3] max-h-[510px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.type}
                  initial={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.96, y: 12 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.02, y: -8 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  <ProjectPreview type={active.type} />
                </motion.div>
              </AnimatePresence>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.number}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="mt-5 flex items-start justify-between gap-4"
              >
                <div>
                  <p className="text-[9px] uppercase tracking-[0.18em] text-[#737987]">
                    {active.category}
                  </p>
                  <p className="mt-2 max-w-[300px] text-sm text-[#171B24]">
                    {active.description}
                  </p>
                </div>

                <span className="text-[10px] text-[#737987]">
                  {active.year}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* FOOTER */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#171B24]/15 pt-6 sm:flex-row sm:items-center">
          <span className="text-[9px] uppercase tracking-[0.2em] text-[#737987]">
            Ideas deserve to be seen differently.
          </span>

          <a
            href="#contact"
            className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] transition-colors hover:text-[#3157E8]"
          >
            Have a project in mind?
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
