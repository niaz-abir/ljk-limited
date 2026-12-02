// components/static/doctors-section.js
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";

export const doctorsData = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80",
    position: "LEAD IMPLANT & RESTORATIVE DENTIST",
    name: "Dr. Kenji Sato",
    qualification: "BDS, DDS",
    description:
      "12+ years of clinical experience in dental implants, ceramic crowns, and full-mouth bite restoration with a calm chairside manner.",
    ctaLabel: "Book with Dr. Sato",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=800&q=80",
    position: "ORTHODONTICS & CLEAR ALIGNERS",
    name: "Dr. Farhana Rahman",
    qualification: "BDS, FCPS",
    description:
      "Specializes in clear aligner therapy, teen and adult alignment, and aesthetic smile balancing tailored to facial harmony.",
    ctaLabel: "Book with Dr. Rahman",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80",
    position: "ENDODONTICS & PREVENTIVE CARE",
    name: "Dr. Tariq Mahmud",
    qualification: "BDS, MS",
    description:
      "Focused on gentle root canal therapy, sensitive tooth relief, and preventive family care for nervous first-time patients.",
    ctaLabel: "Book with Dr. Mahmud",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: index * 0.12,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function DoctorsSection() {
  return (
    <section id="doctors" className="bg-white py-20 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#0D8A6A]">
            OUR SPECIALISTS
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
            Meet Your Dental Care Team
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-[17px]">
            Our clinical team brings focused training in restorative dentistry,
            orthodontics, and gentle patient care.
          </p>
        </motion.div>

        {/* 3-Column Doctors Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {doctorsData.map((doctor, index) => (
            <motion.div
              key={doctor.id}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              whileHover="hovered"
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-colors duration-300 hover:border-[#0D8A6A]/40 hover:shadow-[0_14px_30px_rgba(13,138,106,0.08)]"
            >
              <div>
                {/* Image Wrapper with Framer Motion Zoom on Card Hover */}
                <div className="relative h-72 w-full overflow-hidden bg-slate-100">
                  <motion.img
                    src={doctor.image}
                    alt={`${doctor.name}, ${doctor.qualification}`}
                    variants={{
                      hovered: { scale: 1.07 },
                    }}
                    transition={{ type: "spring", stiffness: 260, damping: 24 }}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                {/* Doctor Details */}
                <div className="p-6 pb-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#0D8A6A]">
                    {doctor.position}
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold text-slate-900">
                    {doctor.name}, {doctor.qualification}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-slate-600">
                    {doctor.description}
                  </p>
                </div>
              </div>

              {/* Full-Width Soft Mint Action Button */}
              <div className="p-6 pt-3">
                <Link
                  href="#book-visit"
                  className="block w-full rounded-xl bg-[#EAF6F2] py-3 text-center text-sm font-semibold text-[#0D8A6A] transition-colors duration-200 hover:bg-[#0D8A6A] hover:text-white"
                >
                  {doctor.ctaLabel}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
