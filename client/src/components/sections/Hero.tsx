
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

const slides = [
  {
    number: "01",
    category: "AUTOMATION",
    title: "Workflows that work smarter.",
    image: "/hero/automation.png",
  },
  {
    number: "02",
    category: "DEVELOPMENT",
    title: "Digital products, built with purpose.",
    image: "/hero/development.png",
  },
  {
    number: "03",
    category: "CLOUD & INFRASTRUCTURE",
    title: "Infrastructure built for what’s next.",
    image: "/hero/cloud-infrastructure.png",
  },
  {
    number: "04",
    category: "BRANDING & IDENTITY",
    title: "Identities made to stand apart.",
    image: "/hero/brand-identity.png",
  },
  {
    number: "05",
    category: "AI SOLUTIONS",
    title: "Intelligence with real-world impact.",
    image: "/hero/ai-solutions.png",
  },
  {
    number: "06",
    category: "DIGITAL EXPERIENCES",
    title: "Experiences people remember.",
    image: "/hero/digital-experiences.png",
  },
];

const slideDuration = 4800;
const easeOut = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, slideDuration);

    return () => window.clearInterval(interval);
  }, []);

  const activeSlide = slides[activeIndex];

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#F3F0E8] text-[#171B24]"
    >
      {/* ========================================
          ANIMATED SCULPTURAL RIBBON BACKGROUND
      ======================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Blurred ribbon composition */}
        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  x: [0, 22, -12, 0],
                  y: [0, 14, -8, 0],
                }
          }
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -inset-[10%] opacity-40 blur-[150px]"
        >
          <svg
            viewBox="0 0 1600 950"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
            fill="none"
          >
            <defs>
              <linearGradient
                id="proximaOrangeRibbon"
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              >
                <stop offset="0%" stopColor="#F07845" stopOpacity="0.15" />
                <stop offset="45%" stopColor="#F07845" stopOpacity="0.95" />
                <stop offset="60%" stopColor="#FFD0A8" stopOpacity="1" />
                <stop offset="100%" stopColor="#E45D2D" stopOpacity="0.2" />
              </linearGradient>

              <linearGradient
                id="proximaBlueRibbon"
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              >
                <stop offset="0%" stopColor="#3157E8" stopOpacity="0.1" />
                <stop offset="45%" stopColor="#3157E8" stopOpacity="0.9" />
                <stop offset="60%" stopColor="#A9B9FF" stopOpacity="1" />
                <stop offset="100%" stopColor="#263FBA" stopOpacity="0.15" />
              </linearGradient>
            </defs>

            {/* Orange ribbon */}
            <motion.g
              animate={
                reduceMotion
                  ? undefined
                  : {
                      x: [0, 35, -15, 0],
                      y: [0, 18, -10, 0],
                    }
              }
              transition={{
                duration: 22,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <path
                d="M-180 160 C220 -100 390 340 760 95 S1260 -80 1790 180"
                stroke="url(#proximaOrangeRibbon)"
                strokeWidth="62"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Blue ribbon */}
            <motion.g
              animate={
                reduceMotion
                  ? undefined
                  : {
                      x: [0, -30, 15, 0],
                      y: [0, -20, 12, 0],
                    }
              }
              transition={{
                duration: 27,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <path
                d="M-150 760 C240 430 480 980 900 680 S1350 420 1780 720"
                stroke="url(#proximaBlueRibbon)"
                strokeWidth="68"
                strokeLinecap="round"
              />
            </motion.g>
          </svg>
        </motion.div>

        {/* Soft ivory veil */}
        <div className="absolute inset-0 bg-[#F3F0E8]/20" />

        {/* Ambient light */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#F3F0E8_90%)] opacity-50" />
      </div>

      {/* ========================================
          HERO CONTENT
      ======================================== */}

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 pb-14 pt-14 sm:px-8 sm:pb-16 sm:pt-16 lg:px-14 lg:pb-20 lg:pt-20">
        <div className="grid w-full min-w-0 grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-10 xl:gap-16">

          {/* LEFT CONTENT */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOut }}
            className="relative z-10 max-w-[620px]"
          >
            {/* Eyebrow */}
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#F07845]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#737987] sm:text-xs">
                THE PROXIMA STUDIO
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-[clamp(3.4rem,6vw,6.3rem)] font-medium leading-[0.94] tracking-[-0.078em]">
              Ideas into
              <br />
              meaningful
              <br />
              <span className="relative inline-block text-[#F07845]">
                experiences.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-[470px] text-[15px] leading-[1.8] text-[#737987] sm:text-base">
              We turn ambitious ideas into distinctive brands and digital
              experiences. Bringing thoughtful design, creative direction
              and technology together to make meaningful things happen.
            </p>

            {/* Services */}
            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.19em] text-[#737987] sm:text-xs">
              <span>Strategy</span>
              <span className="text-[#F07845]">✳</span>
              <span>Design</span>
              <span className="text-[#F07845]">✳</span>
              <span>Development</span>
            </div>

            {/* CTA BUTTONS */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="group inline-flex min-h-[60px] items-center gap-5 rounded-full bg-[#171B24] py-2 pl-6 pr-2 text-sm font-medium text-white transition-all duration-300 hover:bg-[#F07845]"
              >
                <span className="whitespace-nowrap text-white">
                  Explore our work
                </span>

                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#171B24] transition-transform duration-300 group-hover:rotate-45">
                  ↗
                </span>
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2 py-3 text-sm font-medium text-[#171B24] transition-colors hover:text-[#F07845]"
              >
                Start a project

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>

            {/* Bottom statement */}
            <div className="mt-14 flex items-center gap-4 border-t border-[#171B24]/10 pt-6 sm:mt-16">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#F07845]" />

              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#737987] sm:text-xs">
                Independent thinking. Purposeful creation.
              </p>
            </div>
          </motion.div>

          {/* ========================================
              RIGHT ARTWORK SHOWCASE
          ======================================== */}

          <motion.div
            initial={
              reduceMotion ? false : { opacity: 0, scale: 0.94, x: 25 }
            }
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{
              duration: 1,
              delay: 0.15,
              ease: easeOut,
            }}
            className="relative min-w-0 w-full max-w-full"
          >
            {/* Decorative orbit */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-5 -top-8 z-0 h-32 w-32 rounded-full border border-[#3157E8]/15 sm:-right-8 sm:-top-10 sm:h-44 sm:w-44"
            />

            <div className="relative z-10">
              {/* Artwork container */}
              <div className="group relative aspect-[1.12/1] w-full min-w-0 max-w-full overflow-hidden rounded-[1.5rem] bg-[#E8E4DA] shadow-[0_30px_90px_rgba(23,27,36,0.13)] sm:aspect-[1.15/1] sm:rounded-[2rem]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide.image}
                    initial={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 1.06, x: 18 }
                    }
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.98, x: -12 }
                    }
                    transition={{
                      duration: reduceMotion ? 0.15 : 0.85,
                      ease: easeOut,
                    }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeSlide.image}
                      alt={`${activeSlide.category} visual`}
                      fill
                      loading="eager"
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Image overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171B24]/35 via-transparent to-[#171B24]/5" />

                {/* Top label */}
                <div className="absolute left-5 right-5 top-5 flex items-center justify-between sm:left-7 sm:right-7 sm:top-7">
                  <span className="rounded-full border border-white/30 bg-black/20 px-4 py-2 text-[9px] font-semibold tracking-[0.2em] text-white backdrop-blur-md sm:text-[10px]">
                    PROXIMA / SERVICES
                  </span>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/20 text-xs text-white backdrop-blur-md">
                    ↗
                  </span>
                </div>

                {/* Bottom slide information */}
                <div className="absolute bottom-6 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-8 sm:left-8 sm:right-8">
                  <div className="min-w-0">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeSlide.number}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.35 }}
                      >
                        <p className="mb-2 text-[9px] font-semibold tracking-[0.24em] text-white/75 sm:text-[10px]">
                          {activeSlide.number} / 06
                        </p>

                        <h2 className="max-w-[390px] text-2xl font-medium leading-tight tracking-[-0.045em] text-white sm:text-3xl lg:text-4xl">
                          {activeSlide.title}
                        </h2>

                        <p className="mt-3 text-[9px] font-semibold tracking-[0.2em] text-white/75 sm:text-[10px]">
                          {activeSlide.category}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <span className="mb-1 hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/40 text-white sm:flex">
                    ↗
                  </span>
                </div>
              </div>

              {/* Progress indicators */}
              <div className="mt-6 flex items-center gap-2">
                {slides.map((slide, index) => (
                  <div
                    key={slide.number}
                    className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-[#171B24]/10"
                  >
                    <motion.div
                      key={`${activeIndex}-${index}`}
                      initial={{ width: "0%" }}
                      animate={{
                        width: index === activeIndex ? "100%" : "0%",
                      }}
                      transition={{
                        duration:
                          index === activeIndex ? slideDuration / 1000 : 0,
                        ease: "linear",
                      }}
                      className="absolute inset-y-0 left-0 rounded-full bg-[#F07845]"
                    />
                  </div>
                ))}
              </div>

              {/* Current service footer */}
              <div className="mt-4 flex items-center justify-between">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#737987] sm:text-[10px]">
                  A closer look at what we create
                </p>

                <p className="text-xs font-medium tabular-nums text-[#171B24]">
                  {activeSlide.number}
                  <span className="text-[#737987]"> / 06</span>
                </p>
              </div>
            </div>

            {/* Decorative accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-8 -left-8 z-0 h-24 w-24 rounded-full border border-[#F07845]/30"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}