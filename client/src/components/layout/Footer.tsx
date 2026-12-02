
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowUp } from "lucide-react";

const navigation = [
  { label: "Home", href: "#" },
  { label: "Work", href: "#work" },
  { label: "Studio", href: "#studio" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const reduceMotion = useReducedMotion();

  return (
    <footer className="relative overflow-hidden bg-[#171B24] px-6 pt-20 text-[#F3F0E8] sm:px-10 lg:px-12 lg:pt-28">

      <div className="mx-auto max-w-[1250px]">

        {/* TOP CTA */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 flex flex-col justify-between gap-8 border-b border-white/15 pb-16 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C0B89A]">
              Have something in mind?
            </p>

            <h2 className="text-[clamp(2.8rem,6vw,5.5rem)] font-medium leading-[0.92] tracking-[-0.075em]">
              Let's create
              <br />
              <span className="font-normal italic text-[#C0B89A]">
                something meaningful.
              </span>
            </h2>
          </div>

          <a
            href="#contact"
            className="group inline-flex w-fit items-center gap-5 rounded-full border border-white/25 px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.15em] transition-all duration-300 hover:border-[#C0B89A] hover:bg-[#C0B89A] hover:text-[#171B24]"
          >
            Start a project

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>

        {/* MAIN FOOTER */}
        <div className="grid gap-14 pb-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_1fr] lg:gap-20">

          {/* BRAND */}
          <div>
            <a href="#" className="inline-flex items-center gap-4">
              <Image
                src="/TheProximaStudioWhite.png"
                alt="The Proxima Studio"
                width={64}
                height={64}
                className="h-12 w-12 object-contain"
              />

              <span className="text-xl font-semibold leading-none tracking-[-0.06em]">
                THE PROXIMA
                <span className="block mt-1 text-[10px] font-medium tracking-[0.38em] text-[#C0B89A]">
                  STUDIO
                </span>
              </span>
            </a>

            <p className="mt-7 max-w-[310px] text-xs leading-7 text-white/45">
              An independent creative and technology studio
              shaping distinctive brands and meaningful
              digital experiences.
            </p>

            <p className="mt-7 text-[9px] uppercase tracking-[0.2em] text-white/30">
              Independent thinking. Purposeful creation.
            </p>
          </div>

          {/* NAVIGATION */}
          <div>
            <p className="mb-7 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C0B89A]">
              Explore
            </p>

            <nav className="flex flex-col items-start gap-4">
              {navigation.map((item, index) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="group flex items-center gap-3 text-sm text-white/55 transition-colors duration-300 hover:text-[#F3F0E8]"
                >
                  <span className="text-[9px] text-white/25">
                    0{index + 1}
                  </span>

                  {item.label}

                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </a>
              ))}
            </nav>
          </div>

          {/* CONTACT */}
          <div>
            <p className="mb-7 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C0B89A]">
              Get in touch
            </p>

            <a
              href="mailto:hello@theproximastudio.com"
              className="group inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-[#C0B89A]"
            >
              hello@theproximastudio.com

              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>

            <div className="mt-8">
              <p className="text-[9px] uppercase tracking-[0.18em] text-white/30">
                Based in
              </p>

              <p className="mt-3 text-sm text-white/65">
                Pune, India
              </p>
            </div>

            <div className="mt-7">
              <p className="text-[9px] uppercase tracking-[0.18em] text-white/30">
                Availability
              </p>

              <p className="mt-3 flex items-center gap-2 text-xs text-white/65">
                <span className="h-1.5 w-1.5 rounded-full bg-[#6FCF97]" />
                Open for select projects
              </p>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col justify-between gap-5 border-t border-white/15 py-7 sm:flex-row sm:items-center">

          <p className="text-[9px] tracking-wide text-white/35">
            © 2026 The Proxima Studio. All rights reserved.
          </p>

          <p className="text-[9px] uppercase tracking-[0.15em] text-white/35">
            Made with intent. Built for what's next.
          </p>

          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: reduceMotion ? "instant" : "smooth",
              })
            }
            className="group inline-flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.15em] text-white/55 transition-colors hover:text-[#C0B89A]"
          >
            Back to top

            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 transition-all duration-300 group-hover:border-[#C0B89A] group-hover:bg-[#C0B89A] group-hover:text-[#171B24]">
              <ArrowUp size={14} />
            </span>
          </button>
        </div>

      </div>
    </footer>
  );
}
