"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { PERSONAL, NAV_LINKS } from "@/lib/constants";
import DTText from "@/components/ui/DTText";
import DTButton from "@/components/ui/DTButton";
import { useScrollSpy } from "@/hooks/useScrollSpy";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useScrollSpy(
    NAV_LINKS.map((l) => l.href.replace("#", "")),
    80
  );

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" as const }}
    >
      <div className="mx-auto max-w-[1280px] flex items-center justify-between px-5 md:px-10 lg:px-20 xl:px-28 py-4">
        <DTText variant="heading-sm" as="span" className="text-primary-500 font-bold">
          {PERSONAL.name}
        </DTText>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors duration-200 font-[var(--font-body)]",
                activeId === link.href.replace("#", "")
                  ? "text-primary-500"
                  : "text-neutral-500 hover:text-primary-500"
              )}
            >
              {link.label}
            </a>
          ))}
          <DTButton variant="primary" size="sm" href="#contact">
            Get in Touch
          </DTButton>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-neutral-700 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="md:hidden bg-white border-t border-neutral-200 shadow-lg"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex flex-col gap-4 px-5 py-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-neutral-700 hover:text-primary-500 transition-colors font-[var(--font-body)]"
                >
                  {link.label}
                </a>
              ))}
              <DTButton
                variant="primary"
                size="md"
                href="#contact"
                onClick={() => setMobileOpen(false)}
              >
                Get in Touch
              </DTButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
