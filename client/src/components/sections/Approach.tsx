
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const principles = [
  {
    number: "01",
    title: "Think",
    description: "Challenge conventions. Discover new perspectives.",
    symbol: "✳",
  },
  {
    number: "02",
    title: "Create",
    description: "Turn ambitious ideas into thoughtful experiences.",
    symbol: "◈",
  },
  {
    number: "03",
    title: "Make Impact",
    description: "Build meaningful things that move businesses forward.",
    symbol: "↗",
  },
];

export default function Approach() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="approach"
      className="relative overflow-hidden bg-[#171B24] px-6 py-16 text-[#F3F0E8] sm:px-10 sm:py-20 lg:px-12 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 h-[400px] w-[400px] rounded-full bg-[#3157E8]/15 blur-[100px]"
      />

      <div className="relative mx-auto max-w-[1440px]">
        {/* HEADER */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-end lg:mb-16"
        >
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-[#F07845]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.23em] text-white/50">
                Our Approach
              </span>
            </div>

            <p className="max-w-[260px] text-sm leading-6 text-white/50">
              Independent thinking. Thoughtful execution. Meaningful results.
            </p>
          </div>

          <h2 className="max-w-[750px] text-[clamp(2.5rem,5vw,4.8rem)] font-medium leading-[0.98] tracking-[-0.07em]">
            We don't follow{" "}
            <span className="font-normal italic text-[#C0B89A]">
              the expected.
            </span>
            <span className="text-[#F07845]"> We create what's next.</span>
          </h2>
        </motion.div>

        {/* PRINCIPLES */}
        <div className="grid grid-cols-1 border-t border-white/15 md:grid-cols-3">
          {principles.map((item, index) => (
            <motion.article
              key={item.number}
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: index * 0.12,
                ease: "easeOut",
              }}
              whileHover={reduceMotion ? undefined : { y: -5 }}
              className="group relative border-b border-white/15 py-7 transition-colors duration-300 hover:bg-white/[0.035] md:border-b-0 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-[10px] tracking-[0.2em] text-white/35">
                  / {item.number}
                </span>

                <motion.span
                  className="text-xl text-[#C0B89A]"
                  whileHover={reduceMotion ? undefined : { rotate: 90 }}
                  transition={{ duration: 0.3 }}
                >
                  {item.symbol}
                </motion.span>
              </div>

              <h3 className="text-2xl font-medium tracking-[-0.05em] sm:text-3xl">
                {item.title}
                <span className="text-[#F07845]">.</span>
              </h3>

              <p className="mt-3 max-w-[260px] text-[13px] leading-6 text-white/45 transition-colors duration-300 group-hover:text-white/70">
                {item.description}
              </p>

              <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-[9px] uppercase tracking-[0.18em] text-white/30">
                  Our Principle
                </span>

                <motion.span
                  className="text-white/50 transition-colors duration-300 group-hover:text-[#F07845]"
                  whileHover={reduceMotion ? undefined : { x: 4, y: -4 }}
                >
                  <ArrowUpRight size={17} strokeWidth={1.5} />
                </motion.span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
