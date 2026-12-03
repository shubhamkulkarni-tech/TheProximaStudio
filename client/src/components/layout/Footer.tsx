
"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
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
    <footer className="bg-[#F3F0E8] px-6 py-8 text-[#171B24] sm:px-10 lg:px-12">
      <div className="mx-auto max-w-[1250px]">

        {/* MAIN FOOTER */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#171B24]/15 pb-8 md:flex-row md:items-center">

          {/* BRAND */}
          <a href="#" className="inline-flex w-fit items-center gap-3">
            <Image
              src="/TheProximaStudioBlack.png"
              alt="The Proxima Studio"
              width={42}
              height={42}
              className="h-9 w-9 object-contain"
            />

            <span className="text-base font-semibold tracking-[-0.06em]">
              THE PROXIMA
              <span className="mt-0.5 block text-[8px] font-medium tracking-[0.35em] text-[#3157E8]">
                STUDIO
              </span>
            </span>
          </a>

          {/* NAVIGATION */}
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-3">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[11px] text-[#737987] transition-colors hover:text-[#3157E8]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* EMAIL */}
          <a
            href="mailto:hello@theproximastudio.com"
            className="group inline-flex w-fit items-center gap-2 text-[11px] text-[#737987] transition-colors hover:text-[#3157E8]"
          >
            hello@theproximastudio.com
            <ArrowUpRight
              size={13}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col justify-between gap-3 pt-5 sm:flex-row sm:items-center">
          <p className="text-[9px] text-[#737987]">
            © 2026 The Proxima Studio. All rights reserved.
          </p>

          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: reduceMotion ? "instant" : "smooth",
              })
            }
            className="group inline-flex w-fit items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#737987] transition-colors hover:text-[#3157E8]"
          >
            Back to top
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#171B24]/20 transition-all group-hover:border-[#3157E8] group-hover:bg-[#3157E8] group-hover:text-white">
              <ArrowUp size={12} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
