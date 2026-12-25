import { useEffect, useState } from "react";
import SEO from "../components/SEO";
import Header from "../components/Header";
import Hero from "../components/Hero";
import SelectedWork from "../components/SelectedWork";
import WhatIDo from "../components/WhatIDo";
import About from "../components/About";
import Process from "../components/Process";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { NAV_ITEMS, PROFILE } from "../data/portfolio";

export default function Home() {
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const ids = ["top", ...NAV_ITEMS.map((item) => item.id)];
    let frame = 0;

    const updateActive = () => {
      frame = 0;
      const triggerLine = window.scrollY + window.innerHeight * 0.32;
      let current = "top";

      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= triggerLine) {
          current = id;
        }
      });

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8
      ) {
        current = "contact";
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll("[data-reveal]");
    if (!targets.length) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-in"));
      return;
    }

    document.documentElement.classList.add("js-reveal");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <SEO
        title={`${PROFILE.name} — ${PROFILE.title}`}
        description={`${PROFILE.name} is a ${PROFILE.title.toLowerCase()} in ${PROFILE.location}: "${PROFILE.statement}" Focused on product thinking, UX/UI design, and frontend development.`}
        path="/"
      />
      <div className="scroll-progress" aria-hidden="true" />
      <Header activeSection={activeSection} />

      <main id="main-content">
        <Hero />
        <SelectedWork />
        <WhatIDo />
        <About />
        <Process />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
