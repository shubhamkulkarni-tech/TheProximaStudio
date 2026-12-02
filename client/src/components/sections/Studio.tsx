
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";

export default function Studio() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="studio"
      className="relative isolate overflow-hidden bg-[#171B24] px-6 py-20 text-[#F3F0E8] sm:px-10 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* BACKGROUND */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(243,240,232,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(243,240,232,.12) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage:
            "linear-gradient(to right, transparent, black 45%, black)",
        }}
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 -z-10 h-[440px] w-[440px] rounded-full bg-[#3157E8]/20 blur-[120px]"
        animate={
          reduceMotion
            ? undefined
            : { scale: [1, 1.18, 1], opacity: [0.4, 0.7, 0.4] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="mx-auto max-w-[1250px]">
        {/* HEADER */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-9 bg-[#F07845]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/45">
              Inside The Studio
            </span>
          </div>

          <span className="hidden text-[9px] uppercase tracking-[0.2em] text-white/30 sm:block">
            Independent by nature / 2026
          </span>
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

          {/* LEFT CONTENT */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.2em] text-[#C0B89A]">
              A creative perspective
            </p>

            <h2 className="text-[clamp(3.5rem,7vw,6.8rem)] font-medium leading-[0.9] tracking-[-0.085em]">
              We think
              <br />
              <span className="font-normal italic text-[#C0B89A]">
                differently.
              </span>
              <br />
              We make
              <br />
              <span className="text-[#3157E8]">
                meaning.
              </span>
            </h2>

            <div className="mt-8 flex items-start gap-4">
              <span className="mt-2 h-px w-9 shrink-0 bg-[#F07845]" />

              <p className="max-w-[390px] text-sm leading-7 text-white/55">
                The Proxima Studio is an independent creative and
                technology studio bringing strategy, design and
                development together to turn ambitious ideas into
                meaningful experiences.
              </p>
            </div>

            <motion.a
              href="#contact"
              whileHover={reduceMotion ? undefined : { x: 5 }}
              className="group mt-9 inline-flex items-center gap-3 border-b border-white/30 pb-2 text-[10px] font-semibold uppercase tracking-[0.17em] transition-colors hover:border-[#F07845] hover:text-[#F07845]"
            >
              Let's create something
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </motion.a>
          </motion.div>

          {/* RIGHT VISUAL COMPOSITION */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative mx-auto aspect-[1.08/1] w-full max-w-[470px]"
          >
            {/* AMBIENT LIGHT */}
            <div className="absolute inset-[12%] rounded-full bg-[#3157E8]/20 blur-[85px]" />

            {/* OUTER FRAME */}
            <div className="absolute inset-[7%] border border-white/15" />

            <div className="absolute inset-[15%] border border-dashed border-white/15" />

            {/* ORBIT */}
            <motion.div
              className="absolute inset-[18%] rounded-full border border-[#C0B89A]/35"
              animate={
                reduceMotion ? undefined : { rotate: 360 }
              }
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F07845] shadow-[0_0_18px_rgba(240,120,69,0.6)]" />
            </motion.div>

            <motion.div
              className="absolute inset-[28%] rounded-full border border-white/20"
              animate={
                reduceMotion ? undefined : { rotate: -360 }
              }
              transition={{
                duration: 45,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            {/* MAIN GEOMETRIC FORM */}
            <motion.div
              className="absolute left-1/2 top-1/2 h-[47%] w-[47%] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#3157E8]"
              animate={
                reduceMotion
                  ? undefined
                  : {
                      rotate: [45, 55, 45],
                      scale: [1, 1.07, 1],
                    }
              }
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            <motion.div
              className="absolute left-1/2 top-1/2 h-[23%] w-[23%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F07845]"
              animate={
                reduceMotion ? undefined : { scale: [1, 1.2, 1] }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* FLOATING ELEMENTS */}
            <motion.div
              className="absolute right-[13%] top-[22%] h-4 w-4 border border-[#C0B89A]"
              animate={
                reduceMotion
                  ? undefined
                  : { rotate: 180, y: [-8, 8, -8] }
              }
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            <motion.div
              className="absolute bottom-[19%] left-[14%] h-3 w-3 rounded-full bg-[#F07845]"
              animate={
                reduceMotion ? undefined : { y: [0, -15, 0] }
              }
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* EDITORIAL LABELS */}
            <span className="absolute left-0 top-[8%] text-[8px] uppercase tracking-[0.2em] text-white/40">
              Creative thinking
            </span>

            <span className="absolute bottom-[8%] right-0 text-[8px] uppercase tracking-[0.2em] text-white/40">
              Purposeful creation
            </span>

            <span className="absolute right-[3%] top-[48%] text-[8px] uppercase tracking-[0.15em] text-[#C0B89A] [writing-mode:vertical-rl]">
              EST. 2026
            </span>

            <Plus
              size={16}
              strokeWidth={1}
              className="absolute left-[8%] bottom-[30%] text-white/35"
            />
          </motion.div>
        </div>

        {/* BOTTOM STATEMENT */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 grid grid-cols-1 gap-6 border-t border-white/15 pt-7 sm:grid-cols-2 sm:items-end"
        >
          <div>
            <p className="text-[9px] uppercase tracking-[0.2em] text-white/35">
              What drives us
            </p>

            <p className="mt-3 text-xl font-medium tracking-[-0.04em] sm:text-2xl">
              Curiosity in thought.
              <span className="font-normal italic text-[#C0B89A]">
                {" "}Purpose in action.
              </span>
            </p>
          </div>

          <div className="sm:justify-self-end">
            <span className="text-[9px] uppercase tracking-[0.2em] text-white/35">
              Strategy · Design · Technology
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
