// components/static/testimonial-section.js
"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { FaStar, FaQuoteRight } from "react-icons/fa";

const API_URL = "https://ljk-limited-server.vercel.app/api/testimonial";

export default function TestimonialSection() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchTestimonials() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(API_URL, {
          signal: controller.signal,
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error(`Failed to fetch testimonials (${res.status})`);
        }

        const data = await res.json();
        // Supports either a direct array [...] or a wrapped object { data: [...] } / { testimonials: [...] }
        const list = Array.isArray(data)
          ? data
          : data.testimonials || data.data || [];

        setTestimonials(list.slice(0, 6));
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Could not load patient reviews.");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchTestimonials();
    return () => controller.abort();
  }, []);

  return (
    <section id="reviews" className="bg-[#FAFDFC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0D8A6A]/20 bg-[#E6F5F0] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#0B4A38]">
            <FaStar className="h-3.5 w-3.5 text-[#0D8A6A]" />
            <span>LOVED BY 14,000+ PATIENTS</span>
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
            What Our <span className="text-[#0D8A6A]">Patients Say</span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-[17px]">
            Dont just take our word for it. Here what real patients share about
            their gentle, transparent experience at Japan Dental Care.
          </p>
        </motion.div>

        {/* Loading Skeletons */}
        {loading && (
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-64 animate-pulse rounded-2xl border border-emerald-100 bg-white p-7"
              >
                <div className="h-4 w-28 rounded bg-emerald-100" />
                <div className="mt-6 space-y-2.5">
                  <div className="h-3.5 w-full rounded bg-slate-100" />
                  <div className="h-3.5 w-11/12 rounded bg-slate-100" />
                  <div className="h-3.5 w-4/5 rounded bg-slate-100" />
                </div>
                <div className="mt-10 flex items-center gap-3">
                  <div className="h-11 w-11 rounded-full bg-slate-200" />
                  <div className="space-y-2">
                    <div className="h-3.5 w-24 rounded bg-slate-200" />
                    <div className="h-3 w-32 rounded bg-emerald-100" />
                  </div>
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
        {!loading && !error && testimonials.length === 0 && (
          <div className="mt-12 rounded-2xl border border-emerald-100 bg-white p-8 text-center text-sm text-slate-600">
            No patient testimonials available right now.
          </div>
        )}

        {/* 6-Card Grid from API */}
        {!loading && !error && testimonials.length > 0 && (
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {testimonials.map((item, index) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.42,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col justify-between rounded-2xl border border-emerald-100/90 bg-white p-7 shadow-[0_2px_14px_rgba(13,138,106,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0D8A6A]/45 hover:shadow-[0_14px_30px_rgba(13,138,106,0.09)]"
              >
                <div>
                  {/* Static 5 Stars + Quote Icon */}
                  <div className="flex items-center justify-between">
                    <div
                      className="flex items-center gap-1 text-[#0D8A6A]"
                      aria-label="5 out of 5 stars"
                    >
                      <FaStar className="h-4 w-4" />
                      <FaStar className="h-4 w-4" />
                      <FaStar className="h-4 w-4" />
                      <FaStar className="h-4 w-4" />
                      <FaStar className="h-4 w-4" />
                    </div>

                    <FaQuoteRight className="h-6 w-6 text-emerald-100 transition-colors duration-300 group-hover:text-[#0D8A6A]/25" />
                  </div>

                  {/* Patient Message */}
                  <p className="mt-5 text-[15px] leading-relaxed text-slate-600">
                    “{item.message}”
                  </p>
                </div>

                {/* Patient Avatar, Name & Service */}
                <div className="mt-7 flex items-center gap-3.5 border-t border-gray-100 pt-5">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-emerald-100"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {item.name}
                    </h3>
                    <p className="text-xs font-medium text-[#0D8A6A]">
                      {item.service}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
