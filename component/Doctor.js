// components/static/doctors-section.js
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";

const API_URL = "https://ljk-limited-server.vercel.app/api/doctor";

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
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchDoctors() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(API_URL, {
          signal: controller.signal,
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error(`Failed to fetch doctors (${res.status})`);
        }

        const data = await res.json();
        const list = Array.isArray(data)
          ? data
          : data.doctors || data.doctor || data.data || [];

        setDoctors(list);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Could not load specialist team.");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchDoctors();
    return () => controller.abort();
  }, []);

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

        {/* Loading Skeletons */}
        {loading && (
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="h-[430px] animate-pulse overflow-hidden rounded-2xl border border-gray-200/80 bg-white"
              >
                <div className="h-72 w-full bg-slate-200" />
                <div className="space-y-3 p-6">
                  <div className="h-3 w-32 rounded bg-emerald-100" />
                  <div className="h-5 w-48 rounded bg-slate-200" />
                  <div className="h-3.5 w-full rounded bg-slate-100" />
                  <div className="h-3.5 w-4/5 rounded bg-slate-100" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="mt-12 rounded-2xl border border-red-200 bg-red-50/70 p-6 text-center text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && doctors.length === 0 && (
          <div className="mt-12 rounded-2xl border border-emerald-100 bg-white p-8 text-center text-sm text-slate-600">
            No specialists available right now.
          </div>
        )}

        {/* Doctors Grid */}
        {!loading && !error && doctors.length > 0 && (
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2">
            {doctors.map((doctor, index) => (
              <motion.div
                key={doctor._id || doctor.id || index}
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
                  <div className="relative h-96 w-full overflow-hidden bg-slate-100">
                    <motion.img
                      src={doctor.imageUrl || doctor.image}
                      alt={doctor.name}
                      variants={{
                        hovered: { scale: 1.07 },
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 24,
                      }}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>

                  {/* Doctor Details */}
                  <div className="p-6 pb-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#0D8A6A]">
                      {doctor.position}
                    </p>
                    <h3 className="mt-1.5 text-xl font-bold text-slate-900">
                      {doctor.name}
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-slate-600">
                      {doctor.experience || doctor.description}
                    </p>
                  </div>
                </div>

                {/* Full-Width Soft Mint Action Button */}
                <div className="p-6 pt-3">
                  <Link
                    href="/book-appointment"
                    className="block w-full rounded-xl bg-[#EAF6F2] py-3 text-center text-sm font-semibold text-[#0D8A6A] transition-colors duration-200 hover:bg-[#0D8A6A] hover:text-white"
                  >
                    Book with {doctor.name}
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
