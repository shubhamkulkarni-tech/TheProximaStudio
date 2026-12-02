
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

const navigation = [
  { label: "Work", href: "#work" },
  { label: "Studio", href: "#studio" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const closeMenu = () => setIsOpen(false);

  const navVariants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : -10 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.45,
        delay: reduceMotion ? 0 : 0.12 + index * 0.09,
        ease: "easeOut" as const,
      },
    }),
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        isScrolled
          ? "border-[#171B24]/10 bg-[#F3F0E8]/95 shadow-[0_5px_25px_rgba(23,27,36,0.05)] backdrop-blur-xl"
          : "border-[#171B24]/10 bg-[#F3F0E8]"
      }`}
    >
      <div className="container-wide flex h-[88px] items-center justify-between gap-6 md:h-[96px]">

        {/* BRAND LOGO */}
        <Link
          href="/"
          aria-label="The Proxima Studio home"
          onClick={closeMenu}
          className="relative z-[60] flex shrink-0 items-center gap-4"
        >
          <Image
            src="/TheProximaStudioWhite.png"
            alt="Proxima logo"
            width={96}
            height={96}
            priority
            className="h-[72px] w-[72px] object-contain mix-blend-multiply"
          />

          <span className="flex flex-col leading-none">
            <span className="text-[17px] font-bold tracking-[-0.045em] text-[#171B24] md:text-[19px]">
              THE PROXIMA
            </span>
            <span className="mt-2 text-[10px] font-medium tracking-[0.38em] text-[#171B24]/75 md:text-[11px]">
              STUDIO
            </span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION + CTA */}
        <div className="hidden items-center gap-8 md:flex lg:gap-10 xl:gap-12">

          <nav className="flex items-center gap-7 lg:gap-10 xl:gap-12">
            {navigation.map((item, index) => (
              <motion.div
                key={item.label}
                custom={index}
                variants={navVariants}
                initial="hidden"
                animate="visible"
              >
                <Link
                  href={item.href}
                  className="group relative inline-flex items-center py-3 text-[14px] font-semibold tracking-[0.01em] text-[#171B24] transition-colors duration-300 hover:text-[#3157E8]"
                >
                  <span className="transition-transform duration-300 group-hover:-translate-y-[2px]">
                    {item.label}
                  </span>

                  <span className="absolute bottom-1 left-0 h-[2px] w-0 rounded-full bg-[#3157E8] transition-all duration-300 ease-out group-hover:w-full" />
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* CTA BUTTON */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: reduceMotion ? 0 : 0.5 }}
          >
            <Link
              href="#contact"
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full border border-[#171B24] bg-[#171B24] px-8 py-[16px] text-[13px] font-semibold !text-white transition-all duration-300 hover:bg-[#F3F0E8] hover:!text-[#171B24]"
            >
              <span>Let&apos;s Talk</span>

              <ArrowRight
                size={19}
                className="text-white transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#171B24]"
              />
            </Link>
          </motion.div>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((open) => !open)}
          className="relative z-[60] flex h-11 w-11 items-center justify-center rounded-full border border-[#171B24]/20 text-[#171B24] transition-colors hover:border-[#171B24] hover:bg-[#171B24] hover:text-white md:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isOpen ? "close" : "menu"}
              initial={reduceMotion ? false : { opacity: 0, rotate: -45 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, rotate: 45 }}
              transition={{ duration: 0.18 }}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-navigation"
            initial={reduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="absolute left-0 top-full z-50 w-full border-b border-[#171B24]/15 bg-[#F3F0E8] px-6 pb-8 pt-5 shadow-xl md:hidden"
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#737987]">
                Navigation
              </span>
              <span className="text-[9px] tracking-wider text-[#737987]">
                THE PROXIMA STUDIO
              </span>
            </div>

            <div className="flex flex-col">
              {navigation.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={reduceMotion ? false : { opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: reduceMotion ? 0 : index * 0.06,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className="group flex items-center justify-between border-b border-[#171B24]/15 py-5 text-[26px] font-semibold tracking-[-0.05em] text-[#171B24] transition-colors hover:text-[#3157E8]"
                  >
                    <span>{item.label}</span>

                    <span className="flex items-center gap-4 text-[10px] font-medium tracking-widest text-[#737987]">
                      0{index + 1}
                      <ArrowRight
                        size={17}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>

            <Link
              href="#contact"
              onClick={closeMenu}
              className="group mt-7 flex items-center justify-between rounded-full border border-[#171B24] bg-[#171B24] px-7 py-5 text-[12px] font-semibold uppercase tracking-[0.12em] !text-white transition-all duration-300 hover:bg-[#F3F0E8] hover:!text-[#171B24]"
            >
              Start a conversation

              <ArrowRight
                size={19}
                className="text-white transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#171B24]"
              />
            </Link>

            <p className="mt-7 text-[9px] uppercase tracking-[0.2em] text-[#737987]">
              Independent thinking. Purposeful creation.
            </p>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
