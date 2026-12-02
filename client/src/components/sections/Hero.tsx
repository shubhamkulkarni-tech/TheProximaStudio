"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import type { PointerEvent } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reduceMotion) return;

      const timeline = gsap.timeline({
        defaults: { ease: "power4.out" },
      });

      timeline.fromTo(
        ".hero-eyebrow",
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.7 }
      );

      timeline.fromTo(
        ".hero-reveal-line",
        { yPercent: 110, opacity: 0, filter: "blur(8px)" },
        {
          yPercent: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.15,
          stagger: 0.15,
        },
        "-=0.3"
      );

      timeline.fromTo(
        ".hero-description, .hero-services",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.75, stagger: 0.12 },
        "-=0.5"
      );

      timeline.fromTo(
        ".hero-cta",
        { opacity: 0 },
        { opacity: 1, duration: 0.65 },
        "-=0.35"
      );

      timeline.fromTo(
        ".hero-visual-inner",
        { opacity: 0, scale: 0.92, rotate: -3 },
        {
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 1.4,
          ease: "expo.out",
        },
        "-=1.3"
      );

      gsap.to(".hero-visual-inner", {
        y: 28,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    },
    { scope: heroRef, dependencies: [reduceMotion] }
  );

  // Pointer-based artwork movement
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: 65,
    damping: 20,
    mass: 0.7,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 65,
    damping: 20,
    mass: 0.7,
  });

  const ringX = useTransform(smoothX, (v) => v * 0.3);
  const ringY = useTransform(smoothY, (v) => v * 0.3);

  const shapeX = useTransform(smoothX, (v) => v * 0.7);
  const shapeY = useTransform(smoothY, (v) => v * 0.7);

  const coreX = useTransform(smoothX, (v) => v * -0.35);
  const coreY = useTransform(smoothY, (v) => v * -0.35);

  const tiltX = useTransform(smoothY, (v) => v * -0.35);
  const tiltY = useTransform(smoothX, (v) => v * 0.35);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;

    const bounds = event.currentTarget.getBoundingClientRect();

    mouseX.set(
      ((event.clientX - bounds.left) / bounds.width - 0.5) * 24
    );

    mouseY.set(
      ((event.clientY - bounds.top) / bounds.height - 0.5) * 24
    );
  }

  function resetPointer() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <section
      ref={heroRef}
      className="relative isolate grid min-h-[620px] grid-cols-1 items-center gap-8 overflow-hidden px-6 pt-8 pb-12 sm:px-10 sm:pt-10 sm:pb-14 lg:min-h-[min(700px,calc(100svh-80px))] lg:grid-cols-[1.08fr_0.92fr] lg:gap-6 lg:px-12 lg:py-10"
    >
      {/* MINIMAL PREMIUM BACKGROUND */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 78% 42%, rgba(49,87,232,0.09), transparent 38%),
            radial-gradient(ellipse at 90% 82%, rgba(240,120,69,0.065), transparent 28%),
            linear-gradient(rgba(23,27,36,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(23,27,36,0.025) 1px, transparent 1px)
          `,
          backgroundSize:
            "100% 100%, 100% 100%, 80px 80px, 80px 80px",
          maskImage:
            "linear-gradient(to right, transparent 3%, black 48%, black 100%)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-[8%] -z-10 h-[480px] w-[480px] rounded-full border border-[#3157E8]/[0.07]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-[18%] -z-10 h-[320px] w-[320px] rounded-full border border-[#171B24]/[0.045]"
      />

      {/* LEFT CONTENT */}
      <div className="relative z-10 min-w-0 lg:py-5">
        <div className="hero-eyebrow mb-7 flex items-center gap-3 sm:mb-8">
          <span className="h-px w-10 shrink-0 bg-[#3157E8]" />
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#737987] sm:text-[10px] sm:tracking-[0.25em]">
            Where Ideas Take Shape
          </p>
        </div>

        <h1 className="max-w-[790px] text-[clamp(3.5rem,7.5vw,7rem)] font-semibold leading-[0.94] tracking-[-0.078em] sm:leading-[0.9] lg:leading-[0.9]">
          <span className="block overflow-hidden pb-[0.17em] -mb-[0.17em]">
            <span className="hero-reveal-line block">
              Ideas into
            </span>
          </span>

          <span className="block overflow-hidden pb-[0.17em] -mb-[0.17em]">
            <span className="hero-reveal-line block font-normal italic text-[#3157E8]">
              meaningful
            </span>
          </span>

          <span className="block overflow-hidden pb-[0.17em] -mb-[0.17em]">
            <span className="hero-reveal-line block">
              experiences<span className="text-[#F07845]">.</span>
            </span>
          </span>
        </h1>

        {/* DESCRIPTION */}
        <div className="mt-6 max-w-[540px] sm:mt-7">
          <p className="hero-description text-sm leading-7 text-[#737987] sm:text-base sm:leading-8">
            We turn ambitious ideas into distinctive brands and digital
            experiences. Bringing thoughtful design, creative direction
            and technology together to make meaningful things happen.
          </p>
        </div>

        {/* SERVICE HIGHLIGHTS */}
        <div className="hero-services mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#737987] sm:text-[10px]">
          <span>Strategy</span>
          <span className="text-[#F07845]">✳</span>
          <span>Design</span>
          <span className="text-[#F07845]">✳</span>
          <span>Development</span>
        </div>

        {/* CALL TO ACTION */}
        <div className="mt-7 flex flex-wrap items-center gap-6 sm:mt-9">
          <motion.a
            href="#work"
            whileHover={reduceMotion ? undefined : { y: -3 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
            className="hero-cta group inline-flex items-center gap-5 bg-[#171B24] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.17em] !text-white transition-colors duration-300 hover:bg-[#3157E8] hover:!text-black sm:px-7"
          >
            <span>Explore our work</span>
            <span className="inline-block text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
              ↗
            </span>
          </motion.a>

          <a
            href="#contact"
            className="hero-cta group inline-flex items-center gap-3 border-b border-[#171B24]/30 pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#171B24] transition-colors hover:border-[#3157E8] hover:text-[#3157E8]"
          >
            <span>Start a project</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>

        {/* BRAND STATEMENT */}
        <div className="mt-9 flex items-center gap-4 border-t border-[#171B24]/10 pt-4 sm:mt-10">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#F07845]" />
          <p className="text-[9px] uppercase tracking-[0.16em] text-[#737987]">
            Independent thinking. Purposeful creation.
          </p>
        </div>
      </div>

      {/* RIGHT VISUAL */}
      <div
        className="relative mx-auto flex aspect-square w-full max-w-[420px] items-center justify-center lg:max-w-[440px]"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
        style={{ perspective: "1100px" }}
      >
        <div className="hero-visual-inner absolute inset-0">
          {/* AMBIENT LIGHT */}
          <motion.div
            className="absolute inset-[13%] rounded-full bg-[#3157E8]/15 blur-[75px]"
            animate={
              reduceMotion
                ? undefined
                : {
                    scale: [0.9, 1.12, 0.9],
                    opacity: [0.3, 0.55, 0.3],
                  }
            }
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.div
            className="absolute bottom-[15%] right-[15%] h-32 w-32 rounded-full bg-[#F07845]/20 blur-[65px]"
            animate={
              reduceMotion
                ? undefined
                : { x: [0, -15, 0], y: [0, 14, 0] }
            }
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* OUTER ORBIT */}
          <motion.div
            className="absolute inset-[5%] rounded-full border border-[#171B24]/15"
            style={{
              x: reduceMotion ? 0 : ringX,
              y: reduceMotion ? 0 : ringY,
            }}
          />

          {/* SECOND ORBIT */}
          <motion.div
            className="absolute inset-[14%] rounded-full border border-dashed border-[#3157E8]/30"
            style={{
              x: reduceMotion ? 0 : ringX,
              y: reduceMotion ? 0 : ringY,
            }}
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{
              duration: 65,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          {/* INNER ORBIT */}
          <motion.div
            className="absolute inset-[24%] rounded-full border border-[#171B24]/15"
            animate={reduceMotion ? undefined : { rotate: -360 }}
            transition={{
              duration: 80,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          {/* ORBITING PARTICLES */}
          <motion.div
            className="absolute inset-[14%]"
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-[#F07845] shadow-[0_0_18px_rgba(240,120,69,0.45)]" />
          </motion.div>

          <motion.div
            className="absolute inset-[24%]"
            animate={reduceMotion ? undefined : { rotate: -360 }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#3157E8]" />
          </motion.div>

          {/* GEOMETRIC CORE */}
          <motion.div
            className="absolute inset-[29%] border border-[#171B24]/25"
            style={{
              x: reduceMotion ? 0 : shapeX,
              y: reduceMotion ? 0 : shapeY,
              rotateX: reduceMotion ? 0 : tiltX,
              rotateY: reduceMotion ? 0 : tiltY,
              rotateZ: 45,
              transformStyle: "preserve-3d",
            }}
          />

          <motion.div
            className="absolute inset-[29%] bg-[#3157E8] shadow-[0_25px_70px_rgba(49,87,232,0.2)]"
            style={{
              x: reduceMotion ? 0 : shapeX,
              y: reduceMotion ? 0 : shapeY,
              rotateX: reduceMotion ? 0 : tiltX,
              rotateY: reduceMotion ? 0 : tiltY,
              transformStyle: "preserve-3d",
            }}
            animate={
              reduceMotion ? undefined : { rotateZ: [-12, -8, -12] }
            }
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.div
            className="absolute inset-[39%] bg-[#F07845] shadow-[0_15px_35px_rgba(240,120,69,0.25)]"
            style={{
              x: reduceMotion ? 0 : coreX,
              y: reduceMotion ? 0 : coreY,
              rotateX: reduceMotion ? 0 : tiltX,
              rotateY: reduceMotion ? 0 : tiltY,
              transformStyle: "preserve-3d",
              translateZ: 35,
            }}
            animate={
              reduceMotion
                ? undefined
                : {
                    rotateZ: [12, 102, 12],
                    scale: [1, 1.06, 1],
                  }
            }
            transition={{
              duration: 13,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* BRAND LOGO */}
          <motion.div
            className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center"
            style={{
              x: reduceMotion ? 0 : coreX,
              y: reduceMotion ? 0 : coreY,
              translateZ: 55,
            }}
          >
            <Image
              src="/TheProximaStudioWhite.png"
              alt="The Proxima Studio"
              width={1500}
              height={1500}
              priority
              className="mb-3 h-12 w-12 object-contain mix-blend-multiply sm:h-14 sm:w-14"
            />

            <span className="mt-2 block text-[8px] uppercase tracking-[0.3em] text-[#F3F0E8] sm:text-[9px] sm:tracking-[0.35em]">
              Beyond the expected
            </span>
          </motion.div>

          {/* FLOATING ELEMENTS */}
          <motion.div
            className="absolute left-[7%] top-[25%] h-3 w-3 rounded-full bg-[#F07845]"
            animate={
              reduceMotion
                ? undefined
                : { y: [0, -13, 0], x: [0, 5, 0] }
            }
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.div
            className="absolute bottom-[14%] right-[12%] h-5 w-5 bg-[#3157E8]"
            animate={
              reduceMotion
                ? undefined
                : { y: [0, -14, 0], rotate: [0, 90, 180] }
            }
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* EDITORIAL LABELS */}
          <span className="absolute right-0 top-[12%] text-[8px] uppercase tracking-[0.2em] text-[#737987] sm:text-[9px] sm:tracking-[0.25em]">
            EST. 2026
          </span>

          <span className="absolute bottom-[8%] left-0 text-[8px] uppercase tracking-[0.2em] text-[#737987] sm:text-[9px] sm:tracking-[0.25em]">
            CREATIVE / TECHNOLOGY
          </span>

          <span className="absolute left-[10%] top-[12%] h-1.5 w-1.5 rounded-full bg-[#3157E8]" />
        </div>
      </div>
    </section>
  );
}