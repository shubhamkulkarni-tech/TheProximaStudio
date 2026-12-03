
"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Brand Identity",
    category: "Branding & Strategy",
    year: "2026",
    type: "brand",
    description:
      "Building distinctive identities with a clear point of view, thoughtful strategy and a visual language that lasts.",
    services: ["Brand Strategy", "Visual Identity", "Brand Systems"],
  },
  {
    number: "02",
    name: "Digital Experience",
    category: "Design & Development",
    year: "2026",
    type: "digital",
    description:
      "Exploring the relationship between intuitive interfaces, expressive visuals and meaningful digital interactions.",
    services: ["UI / UX Design", "Web Design", "Development"],
  },
  {
    number: "03",
    name: "Creative Direction",
    category: "Art Direction & Visuals",
    year: "2026",
    type: "creative",
    description:
      "Turning ambitious ideas into cohesive visual stories through composition, art direction and creative thinking.",
    services: ["Art Direction", "Visual Concepts", "Storytelling"],
  },
];

function BrandArtwork() {
  return (
    <div className="relative flex h-full min-h-[310px] items-center justify-center overflow-hidden bg-[#171B24] sm:min-h-[430px] lg:min-h-[490px]">
      <div className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
          backgroundSize: "38px 38px",
        }}
      />

      <div className="absolute left-[12%] top-[14%] h-24 w-24 rounded-full bg-[#C0B89A]/20 blur-3xl" />

      <motion.div
        initial={{ rotate: -30, scale: 0.75 }}
        animate={{ rotate: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="absolute h-[65%] aspect-square rounded-full border-[30px] border-[#C0B89A] shadow-[0_20px_80px_rgba(0,0,0,.3)] sm:border-[42px]"
      />

      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="absolute h-[34%] aspect-square rounded-full bg-[#F3F0E8]"
      />

      <div className="absolute bottom-[-15%] right-[-5%] h-[45%] w-[65%] rounded-full border border-white/20" />

      <div className="absolute left-7 top-7 sm:left-10 sm:top-10">
        <span className="text-[9px] uppercase tracking-[0.25em] text-white/55">
          Visual exploration / 001
        </span>
      </div>

      <div className="absolute bottom-7 left-7 flex items-center gap-3 sm:bottom-10 sm:left-10">
        <span className="h-2 w-2 rounded-full bg-[#C0B89A]" />
        <span className="text-[9px] uppercase tracking-[0.2em] text-white/60">
          Form / Identity / Expression
        </span>
      </div>
    </div>
  );
}

function DigitalArtwork() {
  return (
    <div className="relative flex h-full min-h-[310px] items-center justify-center overflow-hidden bg-[#E9E7DF] sm:min-h-[430px] lg:min-h-[490px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,white,transparent_65%)]" />

      <motion.div
        initial={{ rotate: -18, x: -30 }}
        animate={{ rotate: -10, x: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="absolute left-[10%] top-[22%] h-[65%] w-[47%] rounded-[48%_48%_12%_12%] bg-gradient-to-br from-[#3157E8] via-[#2447BD] to-[#172B75] shadow-[0_25px_70px_rgba(23,43,117,.25)]"
      />

      <motion.div
        initial={{ rotate: 18, y: 25, opacity: 0 }}
        animate={{ rotate: 8, y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.15 }}
        className="absolute right-[14%] top-[10%] h-[76%] w-[35%] rounded-[45%_45%_12%_12%] border border-white/80 bg-gradient-to-br from-white/90 via-[#3157E8]/60 to-[#172B75]/90 shadow-2xl backdrop-blur-xl"
      />

      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="absolute right-[16%] top-[28%] h-[30%] w-[23%] rotate-[18deg] border border-white/60 bg-gradient-to-br from-[#C0B89A] to-[#F3F0E8]/70 shadow-xl"
      />

      <div className="absolute bottom-7 left-7 flex items-center gap-3 sm:bottom-10 sm:left-10">
        <span className="h-2 w-2 rounded-full bg-[#3157E8]" />
        <span className="text-[9px] uppercase tracking-[0.2em] text-[#171B24]/60">
          Interaction / Motion / Flow
        </span>
      </div>

      <span className="absolute right-7 top-7 text-[9px] tracking-[0.2em] text-[#171B24]/50">
        002
      </span>
    </div>
  );
}

function CreativeArtwork() {
  return (
    <div className="relative flex h-full min-h-[310px] items-center justify-center overflow-hidden bg-[#171B24] sm:min-h-[430px] lg:min-h-[490px]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_45%,rgba(192,184,154,.2),transparent_60%)]" />

      {Array.from({ length: 11 }).map((_, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: index * 0.05 }}
          className="absolute right-[-10%] h-[62%] w-[85%] rounded-[50%] border border-[#C0B89A]/50"
          style={{
            top: `${12 + index * 3.4}%`,
            transform: `rotate(${-15 + index * 2.5}deg)`,
          }}
        />
      ))}

      <div className="absolute left-[15%] top-[20%] h-36 w-36 rounded-full bg-[#3157E8]/20 blur-[70px]" />

      <div className="absolute bottom-0 left-0 h-[35%] w-full bg-gradient-to-t from-black/50 to-transparent" />

      <div className="absolute bottom-7 left-7 flex items-center gap-3 sm:bottom-10 sm:left-10">
        <span className="h-2 w-2 rounded-full bg-[#C0B89A]" />
        <span className="text-[9px] uppercase tracking-[0.2em] text-white/60">
          Composition / Atmosphere / Story
        </span>
      </div>

      <span className="absolute right-7 top-7 text-[9px] tracking-[0.2em] text-[#C0B89A]">
        003
      </span>
    </div>
  );
}

function ProjectArtwork({ type }: { type: string }) {
  if (type === "brand") return <BrandArtwork />;
  if (type === "digital") return <DigitalArtwork />;
  return <CreativeArtwork />;
}

export default function Portfolio() {
  const [activeProject, setActiveProject] = useState(0);
  const reduceMotion = useReducedMotion() ?? false;

  const active = projects[activeProject];

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#F3F0E8] px-6 py-20 text-[#171B24] sm:px-10 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1250px]">

        {/* HEADER */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-[#F07845]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#737987]">
                04 / Selected Work
              </span>
            </div>

            <h2 className="text-[clamp(3.5rem,7vw,6.5rem)] font-medium leading-[0.86] tracking-[-0.08em]">
              Selected
              <br />
              <span className="font-normal italic">
                explorations.
              </span>
            </h2>
          </div>

          <p className="max-w-[290px] text-sm leading-7 text-[#737987] md:pb-2">
            A collection of visual ideas, creative explorations and
            conceptual work from our studio.
          </p>
        </motion.div>

        {/* INTERACTIVE SHOWCASE */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

          {/* PROJECT INDEX */}
          <div className="min-w-0">
            <div className="mb-4 flex items-center justify-between border-b border-[#171B24]/20 pb-3">
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#737987]">
                Project Index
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
                  whileHover={reduceMotion ? undefined : { x: 5 }}
                  transition={{ duration: 0.25 }}
                  aria-pressed={isActive}
                  className={`group flex w-full items-center justify-between gap-3 border-b border-[#171B24]/15 py-7 text-left transition-colors duration-300 sm:py-9 ${
                    isActive ? "text-[#171B24]" : "text-[#737987]"
                  }`}
                >
                  <div className="flex min-w-0 items-start gap-5 sm:gap-6">
                    <span className="pt-2 text-[9px] tracking-widest text-[#C0B89A]">
                      {project.number}
                    </span>

                    <div className="min-w-0">
                      <h3
                        className={`text-[clamp(1.7rem,3.5vw,3rem)] font-medium leading-[1] tracking-[-0.065em] transition-colors duration-300 ${
                          isActive
                            ? "text-[#171B24]"
                            : "text-[#737987] group-hover:text-[#171B24]"
                        }`}
                      >
                        {project.name}
                      </h3>

                      <p className="mt-3 text-[9px] uppercase tracking-[0.15em] text-[#737987]">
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

            <div className="mt-6 flex items-center justify-between">
              <span className="text-[9px] uppercase tracking-[0.17em] text-[#737987]">
                Select to explore
              </span>

              <span className="text-[9px] tracking-widest text-[#737987]">
                03 PROJECTS
              </span>
            </div>
          </div>

          {/* VISUAL PREVIEW */}
          <div className="min-w-0">
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.type}
                  initial={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.97, y: 12 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.02, y: -8 }}
                  transition={{ duration: reduceMotion ? 0 : 0.4 }}
                >
                  <ProjectArtwork type={active.type} />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* PROJECT INFORMATION */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.number}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.3 }}
                className="mt-6 flex flex-col justify-between gap-5 border-b border-[#171B24]/15 pb-6 sm:flex-row sm:items-start"
              >
                <div className="max-w-[400px]">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="h-px w-6 bg-[#C0B89A]" />
                    <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#737987]">
                      {active.category}
                    </span>
                  </div>

                  <p className="text-[13px] leading-7 text-[#737987]">
                    {active.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                    {active.services.map((service) => (
                      <span
                        key={service}
                        className="text-[9px] uppercase tracking-[0.12em] text-[#171B24]"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                <span className="text-[10px] text-[#737987]">
                  {active.year}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* FOOTER CTA */}
        <div className="mt-14 flex flex-col justify-between gap-5 border-t border-[#171B24]/15 pt-7 sm:flex-row sm:items-center">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#737987]">
              Have a project in mind?
            </p>

            <p className="mt-2 font-serif text-2xl italic text-[#171B24]">
              Let's create something meaningful.
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex w-fit items-center gap-3 border border-[#171B24]/30 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] transition-all duration-300 hover:bg-[#171B24] hover:text-[#F3F0E8]"
          >
            Start a Project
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
