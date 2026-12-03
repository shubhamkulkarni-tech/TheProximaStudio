
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Lightbulb,
  Palette,
  Code2,
  Layers3,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Brand &",
    secondTitle: "Identity",
    description:
      "We build distinctive brands with clear positioning, thoughtful strategy and visual systems that leave a lasting impression.",
    items: ["Brand Strategy", "Visual Identity", "Brand Systems"],
    icon: Lightbulb,
    theme: "light",
  },
  {
    number: "02",
    title: "Digital",
    secondTitle: "Design",
    description:
      "We shape intuitive interfaces and engaging digital experiences that balance visual expression with usability.",
    items: ["UI / UX Design", "Web Design", "Art Direction"],
    icon: Palette,
    theme: "dark",
  },
  {
    number: "03",
    title: "Technology",
    secondTitle: "& Development",
    description:
      "We turn ambitious ideas into reliable, responsive and scalable digital products through purposeful engineering.",
    items: ["Web Development", "Web Applications", "E-commerce"],
    icon: Code2,
    theme: "light",
  },
  {
    number: "04",
    title: "Creative",
    secondTitle: "Experiences",
    description:
      "We bring ideas to life through creative direction, interaction and technology that make every touchpoint meaningful.",
    items: ["Creative Direction", "Digital Campaigns", "Interactions"],
    icon: Layers3,
    theme: "dark",
  },
];

export default function Services() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="services"
      className="overflow-hidden bg-[#F3F0E8] text-[#171B24]"
    >
      {/* HEADER */}
      <div className="px-6 pb-16 pt-24 sm:px-10 sm:pb-20 sm:pt-28 lg:px-16 lg:pb-24 lg:pt-32">
        <div className="mx-auto max-w-[1350px]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-8 flex items-center gap-3"
          >
            <span className="h-px w-9 bg-[#F07845]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#737987]">
              03 / Our Capabilities
            </span>
          </motion.div>

          <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <motion.h2
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-[clamp(4rem,9vw,8rem)] font-medium leading-[0.82] tracking-[-0.085em] text-black"
            >
              What we
              <br />
              <span className="font-normal italic">create.</span>
            </motion.h2>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="max-w-[360px] lg:ml-auto lg:pb-2"
            >
              <p className="border-l border-[#C0B89A] pl-6 text-sm leading-7 text-[#737987]">
                Good work happens when creative thinking meets purposeful
                execution. We bring different disciplines together to move
                ideas forward.
              </p>

              <div className="mt-6 flex items-center gap-3 pl-6">
                <span className="text-[9px] uppercase tracking-[0.18em] text-[#737987]">
                  Strategy / Design / Technology
                </span>
                <span className="h-px flex-1 bg-[#C0B89A]" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* SERVICES */}
      <div className="border-t border-[#171B24]/15">
        {services.map((service, index) => {
          const Icon = service.icon;
          const isDark = service.theme === "dark";

          return (
            <motion.article
              key={service.number}
              initial={reduceMotion ? false : { opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65 }}
              className={`group relative border-b border-[#171B24]/15 ${
                isDark
                  ? "bg-[#171B24] text-white"
                  : "bg-[#F3F0E8] text-black"
              }`}
            >
              <div className="mx-auto grid max-w-[1350px] items-center gap-8 px-7 py-10 sm:px-12 sm:py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-16 lg:py-16">
                {/* SERVICE TITLE */}
                <div>
                  <div className="mb-7 flex items-center gap-3">
                    <span className="text-[10px] tracking-[0.2em] text-[#C0B89A]">
                      / {service.number}
                    </span>
                    <span
                      className={`h-px w-7 ${
                        isDark ? "bg-white/30" : "bg-[#C0B89A]"
                      }`}
                    />
                    <span
                      className={`text-[9px] uppercase tracking-[0.2em] ${
                        isDark ? "text-white/50" : "text-[#737987]"
                      }`}
                    >
                      Service / 0{index + 1}
                    </span>
                  </div>

                  <h3
                    className={`text-[clamp(3rem,6vw,5.5rem)] font-medium leading-[0.85] tracking-[-0.075em] ${
                      isDark ? "text-white" : "text-black"
                    }`}
                  >
                    {service.title}
                    <br />
                    <span className="font-normal">
                      {service.secondTitle}
                      <span className="text-[#C0B89A]">.</span>
                    </span>
                  </h3>
                </div>

                {/* SERVICE DETAILS */}
                <div className="lg:ml-auto lg:w-full lg:max-w-[470px]">
                  <div className="mb-7 flex items-center justify-between">
                    <span
                      className={`text-[9px] font-semibold uppercase tracking-[0.2em] ${
                        isDark ? "text-white/50" : "text-[#737987]"
                      }`}
                    >
                      What we do
                    </span>

                    <Icon
                      size={23}
                      strokeWidth={1.3}
                      className="text-[#C0B89A] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"
                    />
                  </div>

                  <p
                    className={`max-w-[420px] text-[13px] leading-7 ${
                      isDark ? "text-white/65" : "text-[#737987]"
                    }`}
                  >
                    {service.description}
                  </p>

                  <div
                    className={`mt-8 flex flex-wrap gap-x-5 gap-y-3 border-t pt-6 ${
                      isDark ? "border-white/15" : "border-[#171B24]/15"
                    }`}
                  >
                    {service.items.map((item) => (
                      <span
                        key={item}
                        className={`text-[9px] font-medium uppercase tracking-[0.13em] ${
                          isDark ? "text-[#C0B89A]" : "text-[#171B24]"
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* HOVER ACCENT */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#C0B89A] transition-all duration-700 group-hover:w-full" />
            </motion.article>
          );
        })}
      </div>

      {/* BOTTOM STATEMENT */}
      <div className="bg-[#F3F0E8] px-6 py-12 sm:px-10 sm:py-14 lg:px-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto flex max-w-[1350px] flex-col justify-between gap-6 sm:flex-row sm:items-center"
        >
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#737987]">
              One creative vision
            </p>
            <p className="mt-2 font-serif text-2xl italic text-[#171B24] sm:text-3xl">
              Different disciplines. Meaningful outcomes.
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex w-fit items-center gap-3 border border-[#171B24]/30 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#171B24] transition-all duration-300 hover:bg-[#171B24] hover:text-white"
          >
            Discuss your project
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
