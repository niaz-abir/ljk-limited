// components/static/hero-banner.js
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  HiCalendar,
  HiArrowRight,
  HiShieldCheck,
  HiStar,
  HiSparkles,
  HiCheckCircle,
} from "react-icons/hi";

const heroTrustMetrics = [
  {
    id: 1,
    value: "4.9 / 5",
    label: "Patient rating across visits",
    icon: HiStar,
  },
  {
    id: 2,
    value: "100%",
    label: "Upfront cost clarity",
    icon: HiCheckCircle,
  },
  {
    id: 3,
    value: "Class-B",
    label: "Autoclave sterilization",
    icon: HiShieldCheck,
  },
];

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F4FBF8] via-[#FAFDFC] to-white pb-20 pt-16 lg:pb-10 lg:pt-20">
      {/* Subtle Ambient Background Decor */}
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#0D8A6A]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-emerald-200/25 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Headline, Description, CTAs, Trust Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0D8A6A]/20 bg-[#E6F5F0] px-4 py-1.5 text-xs font-semibold text-[#0B4A38] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#0D8A6A]" />
              <span>Gentle, Honest Dental Care</span>
              <span className="text-[#0D8A6A]/50">•</span>
              <span>Transparent Pricing</span>
            </div>

            {/* Main Headline */}
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[54px] lg:leading-[1.12]">
              Gentle, Honest Dental Care{" "}
              <span className="relative inline-block text-[#0D8A6A]">
                — Explained Before Its Done
                <span className="absolute -bottom-1.5 left-0 h-1.5 w-28 rounded-full bg-[#0D8A6A]/25" />
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17.5px]">
              At Japan Dental Care, every treatment starts with a clear digital
              diagnosis, painless numbing, and strict Japanese hygiene standards
              so you feel calm and informed at every step.
            </p>

            {/* Primary & Secondary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/book-appointment"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-[#0D8A6A] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(13,138,106,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B755A]"
              >
                <HiCalendar className="h-5 w-5" />
                <span>Book Appointment</span>
              </Link>

              <Link
                href="#services"
                className="group inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-white px-6 py-3.5 text-[15px] font-semibold text-[#0D8A6A] shadow-xs transition-all duration-200 hover:border-[#0D8A6A] hover:bg-emerald-50/50"
              >
                <span>Explore Services</span>
                <HiArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Bottom Trust Metrics Row */}
            {/* <div className="mt-11 grid grid-cols-3 gap-4 border-t border-emerald-900/10 pt-7 sm:gap-6">
              {heroTrustMetrics.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div key={item.id} className="flex flex-col">
                    <div className="flex items-center gap-1.5">
                      <span className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[26px]">
                        {item.value}
                      </span>
                      <IconComponent className="h-4 w-4 text-[#0D8A6A]" />
                    </div>
                    <span className="mt-1 text-xs font-medium text-slate-500 sm:text-[13px]">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div> */}
          </motion.div>

          {/* Right Column: Layered Clinic Showcase Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative -mt-1 lg:-mt-20 lg:col-span-6"
          >
            {/* Decorative Offset Frame Behind Main Card */}
            <div className="pointer-events-none absolute -bottom-4 -right-4 hidden h-full w-full rounded-[28px] border-2 border-[#0D8A6A]/15 bg-[#E8F6F1]/50 sm:block" />

            {/* Floating Top-Left Quality Pill */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-3 top-6 z-20 hidden items-center gap-2.5 rounded-2xl border border-emerald-100 bg-white/95 px-4 py-2.5 shadow-[0_12px_28px_rgba(11,74,56,0.12)] backdrop-blur-md sm:flex"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E6F5F0] text-[#0D8A6A]">
                <HiSparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0D8A6A]">
                  TOKYO PROTOCOL
                </p>
                <p className="text-xs font-bold text-slate-800">
                  Zero-Pain Digital Care
                </p>
              </div>
            </motion.div>

            {/* Main Clinic Showcase Card */}
            <div className="relative z-10 overflow-hidden rounded-[26px] border border-emerald-100/90 bg-white p-3.5 shadow-[0_20px_50px_rgba(11,74,56,0.12)] sm:p-4">
              <div className="relative h-[320px] w-full overflow-hidden rounded-2xl bg-slate-100 sm:h-[390px]">
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85"
                  alt="Modern Japan Dental Care treatment room"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                {/* Subtle Bottom Vignette */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/25 to-transparent" />
              </div>

              {/* Card Bottom Bar */}
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 px-2 py-1.5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#0D8A6A]">
                    PAINLESS COMFORT PROTOCOL
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900 sm:text-[15px]">
                    Topical numbing & gentle micro-instruments
                  </p>
                </div>

                <span className="inline-flex items-center gap-2 rounded-full bg-[#E6F5F0] px-3.5 py-1.5 text-xs font-bold text-[#0D8A6A]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0D8A6A] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0D8A6A]" />
                  </span>
                  Open Today
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
