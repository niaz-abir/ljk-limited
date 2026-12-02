// components/static/services-section.js
"use client";

import React from "react";
import Link from "next/link";
import {
  FaTooth,
  FaMagic,
  FaTeethOpen,
  FaShieldAlt,
  FaScrewdriver,
  FaChild,
  FaSmileBeam,
  FaAmbulance,
  FaXRay,
} from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";

export const dentalServices = [
  {
    id: 1,
    icon: FaTooth,
    service_name: "Preventive & Routine Oral Care",
    description:
      "Thorough oral examinations, ultrasonic scaling, and proactive hygiene plans designed to stop cavities and gum issues before they start.",
  },
  {
    id: 2,
    icon: FaMagic,
    service_name: "Advanced Laser Teeth Brightening",
    description:
      "Safe, enamel-friendly laser whitening sessions that lift stubborn stains in a single visit for a noticeably radiant smile.",
  },
  {
    id: 3,
    icon: FaTeethOpen,
    service_name: "Invisible Aligners & Bite Correction",
    description:
      "Custom-molded clear aligners and modern orthodontic solutions that comfortably shift misaligned teeth without bulky metal brackets.",
  },
  {
    id: 4,
    icon: FaShieldAlt,
    service_name: "Single-Visit Endodontics & Ceramic Crowns",
    description:
      "Precision microscopic root canal therapy paired with durable, tooth-colored zirconia restorations to rescue and strengthen compromised teeth.",
  },
  {
    id: 5,
    icon: FaScrewdriver,
    service_name: "Titanium & Zirconia Dental Implants",
    description:
      "Biocompatible, permanent tooth replacements engineered to look, feel, and function just like your natural roots and enamel.",
  },
  {
    id: 6,
    icon: FaChild,
    service_name: "Anxiety-Free Kids' Dentistry",
    description:
      "Compassionate, kid-friendly checkups utilizing gentle laughing gas sedation to ensure young patients have a calm, fear-free experience.",
  },
  {
    id: 7,
    icon: FaSmileBeam,
    service_name: "Digital Smile Makeover & Veneers",
    description:
      "Ultra-thin porcelain veneers and digital smile previews tailored to reshape chipped, gapped, or uneven teeth into your ideal smile.",
  },
  {
    id: 8,
    icon: FaAmbulance,
    service_name: "24/7 Urgent Dental Trauma Care",
    description:
      "Rapid pain relief and same-day emergency treatments for sudden toothaches, knocked-out teeth, or broken restorations.",
  },
  {
    id: 9,
    icon: FaXRay,
    service_name: "3D CBCT Imaging & Wisdom Tooth Surgery",
    description:
      "Low-radiation 3D digital scans for pinpoint diagnostics and minimally invasive extraction of impacted wisdom teeth.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#FAFDFC] py-20 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#0D8A6A]">
            OUR TREATMENTS
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
            Comprehensive Dental Services Under One Roof
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-[17px]">
            From routine checkups to precision implants and smile aesthetics,
            every procedure is planned carefully around your comfort.
          </p>
        </div>

        {/* 3-Column Services Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {dentalServices.map((service) => {
            const IconComponent = service.icon;

            return (
              <div
                key={service.id}
                className="group  bg-[#e6f5f1] relative flex flex-col justify-between overflow-hidden rounded-2xl border border-emerald-100/90  p-7 shadow-[0_2px_12px_rgba(13,138,106,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0D8A6A]/40 hover:shadow-[0_14px_30px_rgba(13,138,106,0.09)]"
              >
                {/* Subtle Top Accent Bar on Hover */}
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#0D8A6A] transition-transform duration-300 group-hover:scale-x-100" />

                <div>
                  {/* Icon Badge (Replaces 01, 02, 03) */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-[#0D8A6A] ring-1 ring-emerald-100 transition-colors duration-300 group-hover:bg-[#0D8A6A] group-hover:text-white group-hover:ring-[#0D8A6A]">
                    <IconComponent className="h-5 w-5" />
                  </div>

                  {/* Service Title */}
                  <h3 className="mt-6 text-xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#0B4A38]">
                    {service.service_name}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>

                {/* Bordered Action Button */}
                <div className="mt-7 pt-2">
                  <Link
                    href="#book-visit"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#0D8A6A]/40 bg-white px-4 py-2.5 text-sm font-semibold text-[#0D8A6A] transition-all duration-200 hover:border-[#0D8A6A] hover:bg-[#0D8A6A] hover:text-white"
                  >
                    <span>Book Appointment</span>
                    <HiArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
