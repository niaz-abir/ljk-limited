// components/static/about-us.js
"use client";

import React from "react";
import { motion } from "motion/react";
import { FaSmile, FaUsers, FaUserMd, FaAward } from "react-icons/fa";

// Replace this with your local image path, e.g. "/images/about-banner.jpg"
const BG_IMAGE =
  "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80";

export const clinicStats = [
  {
    id: 1,
    icon: FaSmile,
    value: "14K+",
    label: "Happy Patients",
  },
  {
    id: 2,
    icon: FaUsers,
    value: "5K+",
    label: "Active Members",
  },
  {
    id: 3,
    icon: FaUserMd,
    value: "142+",
    label: "Clinical Specialists",
  },
  {
    id: 4,
    icon: FaAward,
    value: "20+",
    label: "Years of Excellence",
  },
];

export default function AboutUs() {
  return (
    <section id="about-us" className="bg-white py-12 lg:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Taller Green Background Image Card (max-w-7xl mx-auto) */}
        <div className="relative z-10 overflow-hidden rounded-3xl bg-[#0B4A38] px-6 pb-36 pt-24 text-white shadow-[0_16px_40px_rgba(11,74,56,0.14)] sm:px-12 lg:px-16 lg:pb-44 lg:pt-32">
          {/* Background Photo */}
          <img
            src={BG_IMAGE}
            alt="Japan Dental Care clinical suite"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
          />
          {/* Deep Emerald Tint Overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B4A38]/90 via-[#0D8A6A]/80 to-[#0B4A38]/90" />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12"
          >
            {/* Left Heading */}
            <div className="lg:col-span-5">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-emerald-200">
                ABOUT JAPAN DENTAL CARE
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
                Caring for all your family dental needs.
              </h2>
            </div>

            {/* Right Description */}
            <div className="space-y-4 text-[15.5px] leading-relaxed text-emerald-50/95 lg:col-span-7">
              <p>
                At Japan Dental Care, we bring Tokyo-standard precision, strict
                Class-B sterilization protocols, and unhurried personal
                attention to every visit. Whether you need routine preventive
                care or complex restorative treatment, your comfort comes first.
              </p>
              <p>
                Our multidisciplinary dental team combines modern diagnostic
                imaging with gentle chairside techniques so patients of all ages
                feel informed, relaxed, and confident in their oral health.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Smaller, Sleeker Stat Cards Overlapping the Green Image Section */}
        <div className="relative z-20 -mt-14 px-4 sm:px-8 lg:-mt-16 lg:px-12">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {clinicStats.map((stat, index) => {
              const IconComponent = stat.icon;

              return (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                  className="flex flex-col items-center rounded-2xl border border-emerald-100 bg-white px-4 py-5 text-center shadow-[0_10px_25px_rgba(11,74,56,0.08)] transition-transform duration-300 hover:-translate-y-1 hover:border-[#0D8A6A]/40"
                >
                  <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-[#0D8A6A]">
                    <IconComponent className="h-4 w-4" />
                  </div>
                  <span className="text-2xl font-extrabold tracking-tight text-[#0D8A6A] sm:text-3xl">
                    {stat.value}
                  </span>
                  <span className="mt-1 text-xs font-medium text-slate-600 sm:text-[13px]">
                    {stat.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
