// components/static/footer-section.js
"use client";

import React from "react";
import Link from "next/link";
import {
  HiPhone,
  HiMail,
  HiLocationMarker,
  HiClock,
  HiArrowUp,
} from "react-icons/hi";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";

const quickLinks = [
  { label: "About Us", href: "#about-us" },
  { label: "Our Services", href: "#services" },
  { label: "Specialist Doctors", href: "#doctors" },
  { label: "Clinic Gallery", href: "#gallery" },
  { label: "Common Questions", href: "#faq" },
];

const featuredTreatments = [
  { label: "Preventive & Routine Care", href: "#services" },
  { label: "Laser Teeth Brightening", href: "#services" },
  { label: "Invisible Clear Aligners", href: "#services" },
  { label: "Single-Visit Root Canal", href: "#services" },
  { label: "Titanium & Zirconia Implants", href: "#services" },
];

const socialLinks = [
  { id: 1, label: "Facebook", icon: FaFacebookF, href: "https://facebook.com" },
  {
    id: 2,
    label: "Instagram",
    icon: FaInstagram,
    href: "https://instagram.com",
  },
  {
    id: 3,
    label: "WhatsApp",
    icon: FaWhatsapp,
    href: "https://wa.me/8801700000000",
  },
  {
    id: 4,
    label: "LinkedIn",
    icon: FaLinkedinIn,
    href: "https://linkedin.com",
  },
];

export default function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#062E22] text-emerald-50">
      {/* Main Footer Grid */}
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand Logo, Summary & Socials */}
          <div className="lg:col-span-4">
            <Link href="/" className="group inline-flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0D8A6A] text-lg font-bold text-white shadow-md transition-transform duration-200 group-hover:scale-105">
                J
              </div>
              <div className="flex flex-col">
                <span className="text-[19px] font-bold leading-tight tracking-tight text-white">
                  Japan Dental Care
                </span>
                <span className="mt-0.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-emerald-300">
                  TOKYO-STANDARD DENTISTRY
                </span>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-emerald-100/80">
              Delivering Japanese clinical precision, strict Class-B
              sterilization, and gentle, transparent dental care for your entire
              family.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/20 bg-[#0B4A38]/70 text-emerald-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0D8A6A] hover:bg-[#0D8A6A] hover:text-white"
                  >
                    <IconComponent className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-300">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-emerald-100/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Popular Treatments */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-300">
              Treatments
            </h3>
            <ul className="mt-5 space-y-3">
              {featuredTreatments.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-emerald-100/80 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Clinic Contact & Hours */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-300">
              Clinic Info
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-emerald-100/85">
              <li className="flex items-start gap-3">
                <HiLocationMarker className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                <span>
                  House # 37(Ground floor), Road # 7, Sector # 3, Uttara,
                  Dhaka-1230
                </span>
              </li>
              <li className="flex items-center gap-3">
                <HiPhone className="h-4 w-4 shrink-0 text-[#10B981]" />
                <a
                  href="tel:+8801700000000"
                  className="transition-colors hover:text-white"
                >
                  01753057342
                </a>
              </li>
              <li className="flex items-center gap-3">
                <HiMail className="h-4 w-4 shrink-0 text-[#10B981]" />
                <a
                  href="sbanik34@gmail.com"
                  className="transition-colors hover:text-white"
                >
                  sbanik34@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <HiClock className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                <span>Sat – Thu: 5:00 PM – 9:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-emerald-400/15 bg-[#042319]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 text-xs text-emerald-200/75 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} Japan Dental Care. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms of Service
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/20 bg-[#0B4A38]/80 px-3 py-1.5 font-semibold text-emerald-100 transition-colors hover:bg-[#0D8A6A] hover:text-white"
            >
              <span>Top</span>
              <HiArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
