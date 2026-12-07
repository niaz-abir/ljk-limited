// components/static/about-us.js
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  FaSmile,
  FaUsers,
  FaUserMd,
  FaAward,
  FaShieldAlt,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

const BG_IMAGE =
  "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80";

export const clinicStats = [
  {
    id: 1,
    icon: FaSmile,
    value: "14K+",
    label: "Happy Patients",
    subtext: "4.9★ average rating",
  },
  {
    id: 2,
    icon: FaUsers,
    value: "5K+",
    label: "Active Members",
    subtext: "Family care plans",
  },
  {
    id: 3,
    icon: FaUserMd,
    value: "142+",
    label: "Clinical Specialists",
    subtext: "Certified dentists",
  },
  {
    id: 4,
    icon: FaAward,
    value: "20+",
    label: "Years of Excellence",
    subtext: "Tokyo-standard care",
  },
];

const pillars = [
  "Strict Class-B Autoclave Sterilization",
  "100% Pain-Free Digital Anesthesia",
  "Clear Upfront Treatment Pricing",
  "3D Low-Radiation Oral Imaging",
];

export default function AboutUs() {
  return (
    <section id="about" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Emerald Hero Card */}
        <div className="relative z-10 overflow-hidden rounded-[2rem] bg-[#0B4A38] px-6 pb-36 pt-16 text-white shadow-[0_24px_60px_rgba(11,74,56,0.18)] sm:px-12 sm:pt-20 lg:px-16 lg:pb-44 lg:pt-24">
          {/* Background Photo */}
          <img
            src={BG_IMAGE}
            alt="Japan Dental Care clinical suite"
            className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover opacity-25"
          />

          {/* Layered Emerald Gradient & Ambient Glow */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#073326]/95 via-[#0B4A38]/88 to-[#0D8A6A]/85" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-emerald-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-teal-300/10 blur-3xl" />

          {/* Subtle Architectural Grid Pattern */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
          >
            {/* Left Column: Badge, Headline & CTAs */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-emerald-200 backdrop-blur-md">
                <FaShieldAlt className="h-3.5 w-3.5 text-emerald-300" />
                <span>ABOUT JAPAN DENTAL CARE</span>
              </div>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[44px] lg:leading-[1.13]">
                Tokyo-Standard Precision for{" "}
                <span className="bg-gradient-to-r from-emerald-200 to-teal-100 bg-clip-text text-transparent">
                  Every Family Smile.
                </span>
              </h2>

              <p className="mt-5 text-[15.5px] leading-relaxed text-emerald-50/90 sm:text-base">
                At Japan Dental Care, we combine Japanese clinical discipline,
                strict Class-B sterilization protocols, and unhurried personal
                attention so every visit feels calm, transparent, and genuinely
                pain-free.
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#0B4A38] shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-emerald-50"
                >
                  <span>Explore Treatments</span>
                  <FaArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="#doctors"
                  className="inline-flex items-center rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  Meet Our Specialists
                </Link>
              </div>
            </div>

            {/* Right Column: Frosted Glass Clinical Standards Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-8">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-emerald-200">
                      OUR CLINICAL PROMISE
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-white sm:text-xl">
                      Why 14,000+ Patients Trust Us
                    </h3>
                  </div>
                  <span className="rounded-lg bg-emerald-400/20 px-3 py-1 text-xs font-bold text-emerald-200">
                    ISO Sterile
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-emerald-50/90">
                  Our multidisciplinary team pairs digital 3D diagnostics with
                  gentle chairside care—explaining every step and exact cost
                  before treatment begins.
                </p>

                {/* 2x2 Feature Checklist */}
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {pillars.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#073326]/45 px-3.5 py-3"
                    >
                      <FaCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                      <span className="text-xs font-semibold leading-snug text-white sm:text-[13px]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Overlapping Floating Stat Cards */}
        <div className="relative z-20 -mt-16 px-3 sm:px-8 lg:-mt-20 lg:px-12">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {clinicStats.map((stat, index) => {
              const IconComponent = stat.icon;

              return (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative overflow-hidden rounded-2xl border border-emerald-100/90 bg-white p-5 text-center shadow-[0_14px_35px_rgba(11,74,56,0.09)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0D8A6A]/50 hover:shadow-[0_20px_40px_rgba(13,138,106,0.14)] sm:p-6"
                >
                  {/* Top Accent Line on Hover */}
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0B4A38] via-[#0D8A6A] to-emerald-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF6F2] text-[#0D8A6A] transition-colors duration-300 group-hover:bg-[#0D8A6A] group-hover:text-white">
                    <IconComponent className="h-5 w-5" />
                  </div>

                  <div className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-[34px]">
                    {stat.value}
                  </div>

                  <div className="mt-1 text-xs font-bold text-[#0B4A38] sm:text-sm">
                    {stat.label}
                  </div>

                  <div className="mt-0.5 text-[11px] font-medium text-slate-500">
                    {stat.subtext}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
