"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/sections";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () =>
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [isOpen]);

  useEffect(() => {
    const navigationEntry = performance.getEntriesByType(
      "navigation",
    )[0] as PerformanceNavigationTiming | undefined;
    const previousScrollRestoration = window.history.scrollRestoration;
    const shouldResetScroll = navigationEntry?.type === "reload";

    if (shouldResetScroll) {
      window.history.scrollRestoration = "manual";
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    let previousScrollY = window.scrollY;
    let scrollDirection = 0;
    let directionDistance = 0;

    const onScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - previousScrollY;

      setIsScrolled(currentScrollY > 20);

      if (currentScrollY <= 20) {
        setIsVisible(true);
        scrollDirection = 0;
        directionDistance = 0;
      } else if (delta !== 0) {
        const nextDirection = Math.sign(delta);
        if (nextDirection !== scrollDirection) {
          scrollDirection = nextDirection;
          directionDistance = 0;
        }

        directionDistance += Math.abs(delta);
        if (directionDistance >= 8) {
          setIsVisible(scrollDirection < 0);
          directionDistance = 0;
        }
      }

      previousScrollY = currentScrollY;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = Array.from(
      document.querySelectorAll("section[id]"),
    ) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.25 },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
      if (shouldResetScroll) {
        window.history.scrollRestoration = previousScrollRestoration;
      }
    };
  }, []);

  return (
    <header
      ref={headerRef}
      onFocus={() => setIsVisible(true)}
      className={`site-header sticky top-0 z-50 transition-transform duration-300 ${
        isVisible || isOpen ? "translate-y-0" : "-translate-y-full"
      } ${
        isScrolled
          ? "is-scrolled bg-[#09090d]/95 shadow-xl shadow-black/20 backdrop-blur-2xl"
          : "bg-transparent"
      }`}
    >
      <nav className="site-nav mx-auto flex items-center justify-between border-b border-white/[0.08] px-6 py-6 sm:px-6 lg:px-10">
        <a
          href="#home"
          className="site-brand whitespace-nowrap text-base font-bold tracking-tight text-white hover:text-violet-200 sm:text-lg lg:text-xl"
        >
          Muhammad Hassaan <span>Tahir</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm transition hover:text-white ${activeSection === link.href.slice(1) ? "text-violet-300" : "text-slate-300"}`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full border border-violet-400/25 bg-violet-400/10 px-4 py-2 text-sm font-medium text-violet-200 transition hover:bg-violet-400/20 md:inline-flex"
          >
            Let&apos;s talk
          </a>

          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="site-menu-button inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-slate-200 transition hover:border-violet-300/40 md:hidden"
            onClick={() => setIsOpen((current) => !current)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            id="mobile-navigation"
            className="mx-6 mt-3 overflow-hidden rounded-3xl border border-white/10 bg-[#0c0b11]/95 p-5 shadow-2xl shadow-black/25 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`rounded-2xl px-4 py-3 text-sm transition ${
                    activeSection === link.href.slice(1)
                      ? "bg-violet-400/10 text-violet-200"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
