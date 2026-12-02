"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

const PHONE = "+8801700000000";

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

  // TODO: connect to the appointment modal later
  const openAppointment = () => {};

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // highlight the menu item of the section in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && setActive(`#${e.target.id}`),
        ),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    NAV_LINKS.forEach((l) => {
      const el = document.getElementById(l.href.slice(1));
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      {/* ===== Layer 1: thin top bar ===== */}
      <div className="bg-[#0F5B47] p-2 text-white">
        <p className="mx-auto max-w-7xl truncate px- py-1.5 text-center text-[11px] font-medium sm:text-xs">
          <span className="font-bold">Japan Dental Care</span> — Japanese
          Precision • Strict Class-B Sterilization • Same-Day Appointments
          Available
        </p>
      </div>

      {/* ===== Layer 2: main navbar ===== */}
      <div
        className={`border-b border-gray-100 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-md" : ""
        }`}
      >
        <nav
          className="mx-auto grid h-[72px] max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-5 sm:px-8"
          aria-label="Main"
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid size-10 place-items-center rounded-xl bg-[#13896B] text-lg font-bold text-white">
              J
            </span>
            <span className="leading-tight">
              <span className="block text-base font-bold text-[#10231d]">
                Japan Dental Care
              </span>
              <span className="block text-[10px] font-semibold tracking-wide text-[#13896B] uppercase">
                Tokyo-standard dentistry
              </span>
            </span>
          </Link>

          {/* Menu (center) */}
          <ul className="hidden items-center justify-center gap-2 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-[#0F5B47]"
                        : "text-gray-600 hover:text-[#0F5B47]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-[#E4F3ED]"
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

          {/* Buttons (right) */}
          <div className="col-start-3 flex items-center justify-end gap-2.5">
            <a
              href={`tel:${PHONE}`}
              className="hidden rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-[#13896B] transition hover:bg-[#F0F8F5] sm:inline-block"
            >
              Call Clinic
            </a>
            <button
              onClick={openAppointment}
              className="rounded-xl bg-[#13896B] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0F7A5F] active:scale-[0.97]"
            >
              Book Visit
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              className="grid size-10 place-items-center rounded-full text-[#10231d] hover:bg-[#F0F8F5] lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </nav>
      </div>

      {/* ===== Mobile menu ===== */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 top-[104px] -z-10 bg-black/40 lg:hidden"
            />
            <motion.div
              key="panel"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-0 top-full border-b border-gray-100 bg-white shadow-xl lg:hidden"
            >
              <ul className="mx-auto flex max-w-7xl flex-col px-5 py-3 sm:px-8">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`block rounded-xl px-3 py-3 text-base font-medium ${
                        active === link.href
                          ? "bg-[#F0F8F5] text-[#0F5B47]"
                          : "text-[#10231d] hover:bg-[#F0F8F5]"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li className="mt-2">
                  <a
                    href={`tel:${PHONE}`}
                    className="block rounded-xl border border-gray-200 py-3 text-center text-sm font-semibold text-[#13896B] sm:hidden"
                  >
                    Call Clinic
                  </a>
                </li>
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
