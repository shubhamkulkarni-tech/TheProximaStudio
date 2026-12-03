
"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";

const principles = [
  {
    number: "01",
    title: "Think",
    subtitle: "Question the obvious.",
    description:
      "Every meaningful outcome begins with a better question. We challenge conventions, explore possibilities and find perspectives others overlook.",
    accent: "#C0B89A",
    symbol: "✳",
    tag: "CURIOSITY",
  },
  {
    number: "02",
    title: "Create",
    subtitle: "Give ideas a form.",
    description:
      "We bring strategy, design and technology together to turn ambitious ideas into thoughtful brands, products and experiences.",
    accent: "#F07845",
    symbol: "◈",
    tag: "CREATIVITY",
  },
  {
    number: "03",
    title: "Make Impact",
    subtitle: "Make it matter.",
    description:
      "The goal isn't simply to make something look good. It's to build meaningful solutions that create lasting value for people and businesses.",
    accent: "#8EA5FF",
    symbol: "↗",
    tag: "PURPOSE",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Approach() {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const active = principles[activeIndex];

  return (
    <section
      id="approach"
      className="relative isolate overflow-hidden bg-[#171B24] px-6 py-20 text-[#F3F0E8] sm:px-10 sm:py-24 lg:px-14 lg:py-32"
    >
      {/* BACKGROUND ATMOSPHERE */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  x: [0, 35, -20, 0],
                  y: [0, -25, 15, 0],
                }
          }
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 -top-52 h-[600px] w-[600px] rounded-full bg-[#3157E8]/15 blur-[140px]"
        />

        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  x: [0, -25, 15, 0],
                  y: [0, 25, -10, 0],
                }
          }
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-60 -left-48 h-[550px] w-[550px] rounded-full bg-[#F07845]/10 blur-[140px]"
        />
      </div>

      <div className="mx-auto max-w-[1440px]">

        {/* TOP LABEL */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease }}
          className="mb-16 flex items-center justify-between border-b border-white/15 pb-5 lg:mb-24"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-9 bg-[#F07845]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/55">
              Our Philosophy
            </span>
          </div>

          <span className="text-[9px] uppercase tracking-[0.2em] text-white/30">
            The Proxima Studio / 001
          </span>
        </motion.div>

        {/* MANIFESTO + PROCESS */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">

          {/* LEFT: MANIFESTO */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease }}
          >
            <p className="mb-8 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
              A different way of thinking
            </p>

            <h2 className="max-w-[850px] text-[clamp(3.2rem,7.2vw,7.2rem)] font-medium leading-[0.91] tracking-[-0.085em]">
              Good work
              <br />
              starts with a
              <br />
              <span className="font-normal italic text-[#C0B89A]">
                different
              </span>
              <br />
              <span className="text-[#F07845]">
                perspective.
              </span>
            </h2>

            <div className="mt-12 flex max-w-[470px] items-start gap-5 border-l border-[#F07845]/60 pl-5 sm:mt-16">
              <p className="text-sm leading-7 text-white/55 sm:text-base">
                We believe meaningful work comes from looking beyond the
                obvious. Questioning what's possible, creating with intention
                and making every detail count.
              </p>
            </div>

            <div className="mt-12 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15">
                <ArrowDownRight size={16} />
              </span>
              Explore our thinking
            </div>
          </motion.div>

          {/* RIGHT: CREATIVE PROCESS */}
          <div className="relative lg:pt-12">

            {/* Active principle description */}
            <div className="mb-12 min-h-[150px] border-b border-white/15 pb-8">
              <AnimateActive
                active={active}
                reduceMotion={reduceMotion}
              />
            </div>

            {/* TIMELINE */}
            <div className="relative">
              {/* Background connecting line */}
              <div className="absolute bottom-8 left-[17px] top-8 w-px bg-white/10" />

              {/* Animated connecting line */}
              <motion.div
                className="absolute left-[17px] top-8 w-px origin-top bg-[#F07845]"
                animate={{
                  height: `${(activeIndex / 2) * 100}%`,
                }}
                transition={{ duration: 0.6, ease }}
                style={{ maxHeight: "calc(100% - 64px)" }}
              />

              <div className="space-y-3">
                {principles.map((item, index) => {
                  const isActive = activeIndex === index;

                  return (
                    <motion.button
                      key={item.number}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      onMouseEnter={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      className="group relative flex w-full items-center gap-6 py-5 text-left sm:gap-8"
                      initial={reduceMotion ? false : { opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.6,
                        delay: index * 0.12,
                        ease,
                      }}
                      aria-pressed={isActive}
                    >
                      {/* Timeline marker */}
                      <span
                        className="relative z-10 flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full border transition-all duration-500"
                        style={{
                          borderColor: isActive
                            ? item.accent
                            : "rgba(255,255,255,0.18)",
                          backgroundColor: isActive
                            ? `${item.accent}18`
                            : "#171B24",
                          color: isActive
                            ? item.accent
                            : "rgba(255,255,255,0.35)",
                        }}
                      >
                        <span className="text-sm">{item.symbol}</span>
                      </span>

                      {/* Principle title */}
                      <span className="flex min-w-0 flex-1 items-center justify-between gap-3">
                        <span>
                          <span
                            className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300"
                            style={{
                              color: isActive
                                ? item.accent
                                : "rgba(255,255,255,0.3)",
                            }}
                          >
                            {item.number} / {item.tag}
                          </span>

                          <span
                            className="block text-2xl font-medium tracking-[-0.055em] transition-all duration-300 sm:text-3xl"
                            style={{
                              color: isActive
                                ? "#F3F0E8"
                                : "rgba(243,240,232,0.4)",
                            }}
                          >
                            {item.title}
                            <span style={{ color: item.accent }}>.</span>
                          </span>

                          <span className="mt-1 block text-xs text-white/35">
                            {item.subtitle}
                          </span>
                        </span>

                        <motion.span
                          animate={{
                            opacity: isActive ? 1 : 0.25,
                            x: isActive ? 0 : -5,
                            rotate: isActive ? 0 : -15,
                          }}
                          transition={{ duration: 0.3 }}
                          style={{ color: item.accent }}
                        >
                          <ArrowUpRight size={20} strokeWidth={1.4} />
                        </motion.span>
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* PROCESS FOOTER */}
            <div className="mt-12 flex items-center justify-between border-t border-white/15 pt-5">
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/35">
                A continuous process
              </span>

              <span className="text-xs font-medium tabular-nums text-white/60">
                0{activeIndex + 1}
                <span className="text-white/25"> / 03</span>
              </span>
            </div>
          </div>
        </div>

        {/* BOTTOM BRAND STATEMENT */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-24 flex flex-col gap-5 border-t border-white/15 pt-7 sm:flex-row sm:items-center sm:justify-between lg:mt-32"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/35">
            Independent thinking. Purposeful creation.
          </p>

          <a
            href="#contact"
            className="group inline-flex w-fit items-center gap-3 text-sm text-[#F3F0E8] transition-colors hover:text-[#F07845]"
          >
            Let's make something meaningful

            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-all duration-300 group-hover:border-[#F07845] group-hover:bg-[#F07845]">
              <ArrowUpRight size={16} />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* ACTIVE PRINCIPLE CONTENT */

function AnimateActive({
  active,
  reduceMotion,
}: {
  active: (typeof principles)[number];
  reduceMotion: boolean | null;
}) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={active.number}
        initial={reduceMotion ? false : { opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.35, ease }}
      >
        <div className="mb-5 flex items-center gap-3">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: active.accent }}
          />

          <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/40">
            {active.tag} / {active.number}
          </span>
        </div>

        <h3 className="text-2xl font-medium tracking-[-0.055em] text-[#F3F0E8] sm:text-3xl">
          {active.subtitle}
        </h3>

        <p className="mt-4 max-w-[430px] text-[13px] leading-7 text-white/50 sm:text-sm">
          {active.description}
        </p>
      </motion.div>
    </AnimatePresence>
  );
}
