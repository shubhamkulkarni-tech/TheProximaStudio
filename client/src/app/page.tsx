
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import Approach from "@/components/sections/Approach";
import Portfolio from "@/components/sections/Portfolio";
import Studio from "@/components/sections/Studio";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Navbar />

      {/* 01 — HERO */}
      <Hero />

      {/* 02 — OUR APPROACH */}
      <Approach />

      {/* 03 — SELECTED WORK */}
      <Portfolio />

      {/* 04 — ABOUT THE STUDIO */}
      <Studio />

      {/* 05 — OUR SERVICES */}
      <Services />

      {/* 06 — CONTACT */}
      <Contact />

      <Footer />
    </main>
  );
}
