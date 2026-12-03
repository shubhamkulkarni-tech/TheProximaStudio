
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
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
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      {/* MAIN NAVBAR */}
      <header
        className={`sticky top-0 z-50 w-full border-b border-[#171B24]/[0.08] transition-all duration-500 ${
          isScrolled
            ? "bg-[#F3F0E8]/90 shadow-[0_5px_25px_rgba(23,27,36,0.045)] backdrop-blur-xl"
            : "bg-[#F3F0E8]"
        }`}
      >
        <div
          className={`container-wide mx-auto flex items-center justify-between gap-6 transition-all duration-500 ${
            isScrolled
              ? "h-[76px]"
              : "h-[96px] md:h-[104px]"
          }`}
        >
          {/* BRAND LOGO */}
          <Link
            href="/"
            aria-label="The Proxima Studio home"
            onClick={closeMenu}
            className="group relative z-[60] flex shrink-0 items-center gap-3"
          >
            <Image
              src="/TheProximaStudioBlack.png"
              alt="The Proxima Studio"
              width={96}
              height={96}
              priority
              className={`object-contain mix-blend-multiply transition-all duration-500 ${
                isScrolled
                  ? "h-[52px] w-[52px]"
                  : "h-[66px] w-[66px]"
              }`}
            />

            <span className="flex flex-col leading-none">
              <span className="text-[18px] font-bold tracking-[-0.055em] text-[#171B24] md:text-[20px]">
                THE PROXIMA
              </span>

              <span className="mt-[8px] text-[11px] font-semibold tracking-[0.36em] text-[#F07845]">
                STUDIO
              </span>
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-9 lg:flex xl:gap-12"
          >
            {navigation.map((item, index) => (
              <motion.div
                key={item.label}
                initial={
                  reduceMotion ? false : { opacity: 0, y: -7 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  delay: reduceMotion ? 0 : index * 0.07,
                }}
              >
                <Link
                  href={item.href}
                  className="group relative inline-flex items-center py-3 text-[15px] font-medium tracking-[0.01em] text-[#343943] transition-colors duration-300 hover:text-[#F07845]"
                >
                  {item.label}

                  <span className="absolute bottom-[5px] left-0 h-px w-0 bg-[#F07845] transition-all duration-300 ease-out group-hover:w-full" />
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* DESKTOP CTA */}
          <div className="hidden lg:block">
            <Link
              href="#contact"
              className="group inline-flex items-center gap-5 rounded-full border border-[#171B24]/30 bg-transparent py-[11px] pl-6 pr-[10px] text-[14px] font-semibold tracking-[0.015em] text-[#171B24] transition-all duration-300 hover:border-[#F07845] hover:bg-[#F07845] hover:text-white"
            >
              <span className="whitespace-nowrap">
                Let&apos;s Talk
              </span>

              <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#171B24] text-white transition-all duration-300 group-hover:bg-white group-hover:text-[#F07845]">
                <ArrowUpRight
                  size={17}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
                />
              </span>
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            aria-label={
              isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((open) => !open)}
            className="relative z-[60] flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#171B24]/20 text-[#171B24] transition-all duration-300 hover:border-[#F07845] hover:text-[#F07845] lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isOpen ? "close" : "menu"}
                initial={
                  reduceMotion ? false : { opacity: 0, rotate: -45 }
                }
                animate={{ opacity: 1, rotate: 0 }}
                exit={
                  reduceMotion
                    ? undefined
                    : { opacity: 0, rotate: 45 }
                }
                transition={{ duration: 0.18 }}
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </header>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={
              reduceMotion ? false : { opacity: 0, y: -10 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              reduceMotion
                ? undefined
                : { opacity: 0, y: -10 }
            }
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-0 z-40 flex h-[100dvh] flex-col overflow-y-auto bg-[#F3F0E8] px-6 pb-6 pt-[112px] lg:hidden"
          >
            {/* MENU LABEL */}
            <div className="mb-4 border-b border-[#171B24]/15 pb-4">
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#737987]">
                Navigation
              </span>
            </div>

            {/* NAVIGATION LINKS */}
            <div className="flex flex-col">
              {navigation.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={
                    reduceMotion ? false : { opacity: 0, x: -12 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.3,
                    delay: reduceMotion ? 0 : index * 0.06,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className="group flex items-center justify-between border-b border-[#171B24]/15 py-[17px] text-[27px] font-medium tracking-[-0.055em] text-[#171B24] transition-colors duration-300 hover:text-[#F07845]"
                  >
                    <span>{item.label}</span>

                    <span className="text-[10px] font-medium tracking-widest text-[#737987] transition-colors group-hover:text-[#F07845]">
                      0{index + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* MOBILE CTA */}
            <Link
              href="#contact"
              onClick={closeMenu}
              className="group mt-auto flex min-h-[62px] w-full shrink-0 items-center justify-between rounded-full border border-[#F07845] bg-[#F07845] px-6 text-[13px] font-semibold tracking-[0.04em] text-white transition-all duration-300 hover:border-[#171B24] hover:bg-[#171B24]"
            >
              <span className="whitespace-nowrap text-white">
                Let&apos;s Talk
              </span>

              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#F07845] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={19} />
              </span>
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
