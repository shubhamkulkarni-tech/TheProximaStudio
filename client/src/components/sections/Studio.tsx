
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";

export default function Studio() {
  const reduceMotion = useReducedMotion();

  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 25 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.75, ease: "easeOut" as const },
  };

  return (
    <section
      id="studio"
      className="relative isolate overflow-hidden bg-[#171B24] px-6 py-20 text-[#F3F0E8] sm:px-10 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* BACKGROUND GRID — UNCHANGED COLOUR */}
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

      {/* AMBIENT LIGHT */}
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

        {/* SECTION HEADER */}
        <motion.div
          {...reveal}
          className="mb-16 flex items-center justify-between border-b border-white/10 pb-5"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-9 bg-[#F07845]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/50">
              Inside The Studio
            </span>
          </div>

          <span className="hidden text-[9px] uppercase tracking-[0.2em] text-white/30 sm:block">
            Ideas / Perspective / Possibility
          </span>
        </motion.div>

        {/* INTRODUCTION */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

          {/* LEFT — EDITORIAL HEADLINE */}
          <motion.div {...reveal} className="relative z-10">
            <p className="mb-7 text-[10px] font-medium uppercase tracking-[0.22em] text-[#C0B89A]">
              Beyond the expected.
            </p>

            <h2 className="text-[clamp(3.6rem,7.5vw,7.2rem)] font-medium leading-[0.86] tracking-[-0.09em]">
              Different
              <br />
              <span className="font-normal italic text-[#C0B89A]">
                thinking.
              </span>
              <br />
              Meaningful
              <br />
              <span className="text-[#3157E8]">
                making.
              </span>
            </h2>

            <div className="mt-10 flex items-center gap-5">
              <span className="h-px w-12 bg-[#F07845]" />
              <span className="text-[9px] uppercase tracking-[0.2em] text-white/40">
                A creative and technology studio
              </span>
            </div>
          </motion.div>

          {/* RIGHT — STUDIO STATEMENT + ARTWORK */}
          <motion.div
            {...reveal}
            transition={{ duration: 0.85, delay: 0.12 }}
            className="flex flex-col justify-between"
          >
            <div className="max-w-[390px] lg:ml-auto">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#C0B89A]">
                Who we are
              </p>

              <p className="mt-5 text-[15px] leading-[1.9] text-white/65 sm:text-base">
                We bring ideas to life through the intersection of
                strategy, design and technology. Thoughtful in our
                approach, ambitious in our thinking and intentional
                in everything we create.
              </p>

              <a
                href="#contact"
                className="group mt-7 inline-flex items-center gap-3 border-b border-white/30 pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors hover:border-[#F07845] hover:text-[#F07845]"
              >
                Let's work together
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>

            {/* ABSTRACT STUDIO ARTWORK */}
            <div className="relative mx-auto mt-12 aspect-[1.45/1] w-full max-w-[440px] overflow-hidden border border-white/10 lg:ml-auto lg:mt-14">

              <div className="absolute inset-0 bg-gradient-to-br from-[#3157E8]/10 via-transparent to-[#F07845]/10" />

              <div className="absolute left-5 top-5 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F07845]" />
                <span className="text-[8px] uppercase tracking-[0.2em] text-white/45">
                  The creative process
                </span>
              </div>

              {/* ORBIT */}
              <motion.div
                className="absolute left-1/2 top-1/2 h-[72%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C0B89A]/40"
                animate={reduceMotion ? undefined : { rotate: 360 }}
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F07845] shadow-[0_0_18px_rgba(240,120,69,.7)]" />
              </motion.div>

              <motion.div
                className="absolute left-1/2 top-1/2 h-[53%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20"
                animate={reduceMotion ? undefined : { rotate: -360 }}
                transition={{
                  duration: 45,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              {/* GEOMETRIC FORMS */}
              <motion.div
                className="absolute left-1/2 top-1/2 h-[35%] w-[35%] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#3157E8] shadow-[0_0_65px_rgba(49,87,232,.3)]"
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        rotate: [45, 65, 45],
                        scale: [1, 1.08, 1],
                      }
                }
                transition={{
                  duration: 9,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <motion.div
                className="absolute left-1/2 top-1/2 h-[15%] w-[15%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F07845]"
                animate={
                  reduceMotion ? undefined : { scale: [1, 1.25, 1] }
                }
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* FLOATING DETAILS */}
              <motion.div
                className="absolute right-[15%] top-[24%] h-4 w-4 border border-[#C0B89A]"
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

              <Plus
                size={15}
                strokeWidth={1}
                className="absolute bottom-5 left-5 text-white/40"
              />

              <span className="absolute bottom-6 right-5 text-[8px] uppercase tracking-[0.2em] text-white/40">
                Ideas into form / 001
              </span>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM STUDIO PRINCIPLES */}
        <motion.div
          {...reveal}
          className="mt-20 border-t border-white/15 pt-8"
        >
          <div className="mb-8 flex items-center justify-between">
            <span className="text-[9px] uppercase tracking-[0.2em] text-white/35">
              Our perspective
            </span>

            <span className="text-[9px] uppercase tracking-[0.2em] text-white/30">
              01 — 03
            </span>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-5">
            {[
              {
                number: "01",
                title: "Think boldly.",
                description: "Question the ordinary. Explore the possible.",
                color: "#C0B89A",
              },
              {
                number: "02",
                title: "Create purposefully.",
                description: "Make every detail count.",
                color: "#F07845",
              },
              {
                number: "03",
                title: "Build meaningfully.",
                description: "Turn vision into lasting experiences.",
                color: "#3157E8",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="group border-t border-white/10 pt-5 transition-colors duration-300 hover:border-white/35"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-[9px] tracking-[0.18em] text-white/35">
                    {item.number}
                  </span>

                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                </div>

                <h3 className="text-xl font-medium tracking-[-0.045em] text-[#F3F0E8] sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-3 text-[12px] leading-6 text-white/45">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
