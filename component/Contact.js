// components/static/contact-booking-section.js
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  HiPhone,
  HiMail,
  HiLocationMarker,
  HiClock,
  HiCalendar,
  HiArrowRight,
} from "react-icons/hi";

const clinicContactDetails = [
  {
    id: 1,
    icon: HiPhone,
    label: "Phone & Emergency Line",
    value: "+880 1700-000000",
    subValue: "Direct desk & 24/7 urgent dental support",
    href: "tel:+8801700000000",
  },
  {
    id: 2,
    icon: HiMail,
    label: "Email Address",
    value: "care@japandentalcare.com",
    subValue: "Send X-rays, reports, or treatment inquiries",
    href: "mailto:care@japandentalcare.com",
  },
  {
    id: 3,
    icon: HiLocationMarker,
    label: "Clinic Location",
    value: "House 24, Road 11, Banani, Dhaka 1213",
    subValue: "2nd Floor, Lift Available • Dedicated Parking",
    href: "https://maps.google.com/?q=Banani+Dhaka",
  },
  {
    id: 4,
    icon: HiClock,
    label: "Opening Hours",
    value: "Saturday – Thursday: 10:00 AM – 9:00 PM",
    subValue: "Friday: 3:00 PM – 9:00 PM (Same-Day Slots Open)",
    href: null,
  },
];

export default function ContactBookingSection() {
  return (
    <section id="book-visit" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Side: Clinic Contact Details (Phone, Email, Address, Hours) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#0D8A6A]">
                VISIT & CONTACT
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[40px] lg:leading-[1.15]">
                Ready for a Calm, Pain-Free Dental Visit?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Reach out by phone, email, or drop by our clinic. Our care
                coordinators will match you with the right specialist and
                confirm your preferred slot.
              </p>
            </div>

            {/* Contact Info Cards Stack */}
            <div className="mt-8 space-y-4">
              {clinicContactDetails.map((item) => {
                const IconComponent = item.icon;
                const content = (
                  <div className="group flex items-start gap-4 rounded-2xl border border-emerald-100/90 bg-[#FAFDFC] p-4 transition-all duration-200 hover:border-[#0D8A6A]/45 hover:bg-white hover:shadow-[0_10px_24px_rgba(13,138,106,0.07)] sm:p-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#0D8A6A] ring-1 ring-emerald-100 transition-colors duration-200 group-hover:bg-[#0D8A6A] group-hover:text-white">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0D8A6A]">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-base font-bold text-slate-900">
                        {item.value}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 sm:text-[13px]">
                        {item.subValue}
                      </p>
                    </div>
                  </div>
                );

                return item.href ? (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="block"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={item.id}>{content}</div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Side: Clinic Photo with Appointment Booking CTA Overlay */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="group relative h-full min-h-[430px] w-full overflow-hidden rounded-3xl border border-emerald-100 bg-[#0B4A38] shadow-[0_20px_45px_rgba(11,74,56,0.14)] sm:min-h-[500px]">
              {/* Background Clinic Image */}
              <img
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=85"
                alt="Patient smiling at Japan Dental Care"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Rich Emerald Gradient Overlay for Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#062E22]/95 via-[#0B4A38]/45 to-transparent" />

              {/* Top-Left Floating Status Pill */}
              <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-1.5 text-xs font-bold text-[#0B4A38] shadow-md backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-[#0D8A6A]" />
                <span>Same-Day Appointments Available</span>
              </div>

              {/* Bottom Overlay Content & Appointment Booking Button ON the Image */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9">
                <span className="inline-block rounded-lg bg-emerald-400/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-200 backdrop-blur-xs">
                  PRIORITY SCHEDULING
                </span>
                <h3 className="mt-3 text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                  Reserve Your Consultation in Under 60 Seconds
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-emerald-100/90 sm:text-[15px]">
                  Choose your preferred specialist, select a convenient time
                  slot, and receive instant confirmation.
                </p>

                {/* Primary Booking Button Placed Directly on the Image */}
                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/book-appointment"
                    className="group/btn inline-flex items-center gap-2.5 rounded-xl bg-[#0D8A6A] px-7 py-4 text-[15px] font-bold text-white shadow-[0_12px_28px_rgba(0,0,0,0.28)] ring-1 ring-emerald-300/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#109D79]"
                  >
                    <HiCalendar className="h-5 w-5" />
                    <span>Book Appointment Now</span>
                    <HiArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
