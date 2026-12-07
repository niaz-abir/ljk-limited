"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const PHONE = "+8801753057342";
const WHATSAPP_NUMBER = "8801753057342";
const LOGO_SRC = "/logo.png";

const NAV_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Doctors", href: "#doctors" },
  { label: "Gallery", href: "#gallery" },
  { label: "Review", href: "#review" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) => entry.isIntersecting && setActive(`#${entry.target.id}`),
        ),
      { rootMargin: "-40% 0px -55% 0px" },
    );

    NAV_LINKS.forEach((link) => {
      const element = document.getElementById(link.href.slice(1));
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      {/* Layer 1: Top Bar */}
      <div className="bg-[#0F5B47]/90 p-2 text-white backdrop-blur-md">
        <p className="mx-auto max-w-7xl px-2 py-1.5 text-center text-[11px] font-bold sm:text-xs">
          <span className="font-bold">Japan Dental Care</span> — Japanese
          precision and gentle, pain-free dentistry
        </p>
      </div>

      {/* Layer 2: Main Navbar */}
      <div
        className={`border-b border-white/40 backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ${
          scrolled
            ? "bg-white/70 shadow-[0_8px_30px_rgba(11,74,56,0.08)]"
            : "bg-white/55"
        }`}
      >
        <nav
          className="mx-auto grid h-[72px] max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-5 sm:px-8"
          aria-label="Main"
        >
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <img
              src={LOGO_SRC}
              alt="Japan Dental Care"
              className="h-11 w-auto max-w-[190px] object-contain sm:h-12 sm:max-w-[220px]"
            />
            <h1 className="font-bold text-[#10231d]">Japan Dental Care</h1>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden items-center justify-center gap-2 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href;

              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                      isActive
                        ? "text-[#0F5B47]"
                        : "text-gray-800 hover:text-[#0F5B47]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-[#E4F3ED]/90"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Buttons */}
          <div className="col-start-3 flex items-center justify-end gap-2.5">
            <a
              href={`tel:${PHONE}`}
              className="hidden rounded-xl border border-emerald-900/15 bg-white/50 px-5 py-2.5 text-sm font-bold text-[#13896B] backdrop-blur-sm transition hover:bg-[#F0F8F5]/90 sm:inline-block"
            >
              Call Now
            </a>

            <Link
              href="/book-appointment"
              onClick={() => setOpen(false)}
              className="rounded-xl bg-[#13896B] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#0F7A5F] active:scale-[0.97] sm:px-5 sm:text-sm"
            >
              Book Appointment
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setOpen((value) => !value)}
              className="grid size-10 place-items-center rounded-full text-[#10231d] hover:bg-white/60 lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 top-[104px] -z-10 bg-black/35 backdrop-blur-sm lg:hidden"
            />

            <motion.div
              key="panel"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-0 top-full border-b border-white/40 bg-white/80 shadow-xl backdrop-blur-xl backdrop-saturate-150 lg:hidden"
            >
              <ul className="mx-auto flex max-w-7xl flex-col px-5 py-3 sm:px-8">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`block rounded-xl px-3 py-3 text-base font-bold ${
                        active === link.href
                          ? "bg-[#E4F3ED]/90 text-[#0F5B47]"
                          : "text-[#10231d] hover:bg-white/60"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}

                <li className="mt-2">
                  <a
                    href={`tel:${PHONE}`}
                    className="block rounded-xl border border-emerald-900/15 bg-white/60 py-3 text-center text-sm font-bold text-[#13896B] sm:hidden"
                  >
                    Call Now
                  </a>
                </li>

                <li className="mt-2">
                  <Link
                    href="/book-appointment"
                    onClick={() => setOpen(false)}
                    className="block rounded-xl bg-[#13896B] py-3 text-center text-sm font-bold text-white"
                  >
                    Book Appointment
                  </Link>
                </li>
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Button */}
      <motion.a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed right-5 bottom-6 z-[60] flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:bg-[#1DA851] sm:right-7 sm:bottom-8 sm:size-16"
      >
        <FaWhatsapp className="text-3xl sm:text-4xl" />
      </motion.a>
    </header>
  );
}
