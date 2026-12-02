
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
  },
  {
    number: "02",
    title: "Digital",
    secondTitle: "Design",
    description:
      "We shape intuitive interfaces and engaging digital experiences that balance visual expression with usability.",
    items: ["UI / UX Design", "Web Design", "Art Direction"],
    icon: Palette,
  },
  {
    number: "03",
    title: "Technology",
    secondTitle: "& Development",
    description:
      "We turn ambitious ideas into reliable, responsive and scalable digital products through purposeful engineering.",
    items: ["Web Development", "Web Applications", "E-commerce"],
    icon: Code2,
  },
  {
    number: "04",
    title: "Creative",
    secondTitle: "Experiences",
    description:
      "We bring ideas to life through creative direction, interaction and technology that make every touchpoint meaningful.",
    items: ["Creative Direction", "Digital Campaigns", "Interactions"],
    icon: Layers3,
  },
];

export default function Services() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#F3F0E8] px-6 py-24 text-[#171B24] sm:px-10 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1250px]">

        {/* HEADER */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 grid gap-8 md:grid-cols-[1fr_0.65fr] md:items-end"
        >
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#F07845]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#737987]">
                03 / Our capabilities
              </span>
            </div>

            <h2 className="text-[clamp(3.5rem,7vw,6.5rem)] font-medium leading-[0.88] tracking-[-0.08em]">
              What
              <br />
              we
              <br />
              <span className="font-normal italic text-[#3157E8]">
                create.
              </span>
            </h2>
          </div>

          <div className="md:justify-self-end md:pb-2">
            <p className="max-w-[340px] text-sm leading-7 text-[#737987]">
              Good work happens when creative thinking meets
              purposeful execution. We bring both together
              to move ideas forward.
            </p>
          </div>
        </motion.div>

        {/* SERVICES GRID */}
        <div className="grid grid-cols-1 border-t border-[#171B24]/20 sm:grid-cols-2">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.number}
                initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                className={`group relative flex min-h-[340px] flex-col justify-between border-b border-[#171B24]/20 py-9 sm:min-h-[370px] sm:px-8 lg:py-11 ${
                  index % 2 === 0
                    ? "sm:border-r sm:pl-0"
                    : "sm:pr-0"
                }`}
              >
                {/* TOP */}
                <div className="flex items-center justify-between">
                  <span className="text-[11px] tracking-[0.18em] text-[#737987]">
                    / {service.number}
                  </span>

                  <Icon
                    size={22}
                    strokeWidth={1.3}
                    className="text-[#F07845] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"
                  />
                </div>

                {/* CONTENT */}
                <div className="mt-12">
                  <h3 className="text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[0.95] tracking-[-0.07em] transition-colors duration-300 group-hover:text-[#3157E8]">
                    {service.title}
                    <br />
                    <span className="font-normal italic text-[#737987]">
                      {service.secondTitle}
                    </span>
                  </h3>

                  <p className="mt-5 max-w-[360px] text-[12px] leading-6 text-[#737987]">
                    {service.description}
                  </p>
                </div>

                {/* CAPABILITIES */}
                <div className="mt-9 flex flex-wrap gap-x-4 gap-y-2">
                  {service.items.map((item) => (
                    <span
                      key={item}
                      className="text-[9px] uppercase tracking-[0.12em] text-[#737987]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* HOVER LINE */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#3157E8] transition-all duration-500 group-hover:w-full" />
              </motion.article>
            );
          })}
        </div>

        {/* BOTTOM STATEMENT */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center"
        >
          <p className="max-w-[380px] text-sm leading-6 text-[#737987]">
            Different disciplines. One creative vision.
            Let's make something meaningful.
          </p>

          <a
            href="#contact"
            className="group inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors hover:text-[#3157E8]"
          >
            Discuss your project

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
