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
    value: "+880 1753-057342",
    subValue: "Direct desk & 24/7 urgent dental support",
    href: "tel:01753057342",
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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function ContactBookingSection() {
  return (
    <section
      id="book-visit"
      className="overflow-hidden bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Side: Clinic Contact Details with Staggered Entrance */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <motion.div variants={itemVariants}>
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
            </motion.div>

            {/* Contact Info Cards Stack */}
            <div className="mt-8 space-y-4">
              {clinicContactDetails.map((item) => {
                const IconComponent = item.icon;
                const cardInner = (
                  <motion.div
                    variants={itemVariants}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className="group flex items-start gap-4 rounded-2xl border border-emerald-100/90 bg-[#FAFDFC] p-4 transition-colors duration-200 hover:border-[#0D8A6A]/45 hover:bg-white hover:shadow-[0_10px_24px_rgba(13,138,106,0.08)] sm:p-5"
                  >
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
                  </motion.div>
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
                    {cardInner}
                  </a>
                ) : (
                  <div key={item.id}>{cardInner}</div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Side: Clinic Photo with Appointment Booking CTA Overlay */}
          <motion.div
            initial={{ opacity: 0, x: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.6,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover="hovered"
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[430px] w-full overflow-hidden rounded-3xl border border-emerald-100 bg-[#0B4A38] shadow-[0_20px_45px_rgba(11,74,56,0.14)] sm:min-h-[500px]">
              {/* Background Clinic Image with Spring Hover Zoom */}
              <motion.img
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=85"
                alt="Patient smiling at Japan Dental Care"
                variants={{
                  hovered: { scale: 1.06 },
                }}
                transition={{ type: "spring", stiffness: 220, damping: 26 }}
                className="h-full w-full object-cover"
              />

              {/* Rich Emerald Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#062E22]/95 via-[#0B4A38]/45 to-transparent" />

              {/* Top-Left Floating Status Pill with Live Pulse */}
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.35 }}
                className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-1.5 text-xs font-bold text-[#0B4A38] shadow-md backdrop-blur-sm"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <motion.span
                    animate={{ scale: [1, 1.9, 1], opacity: [0.75, 0, 0.75] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute inline-flex h-full w-full rounded-full bg-[#0D8A6A]"
                  />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#0D8A6A]" />
                </span>
                <span>Same-Day Appointments Available</span>
              </motion.div>

              {/* Bottom Overlay Content & Animated Booking CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-x-0 bottom-0 p-6 sm:p-9"
              >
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

                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  <motion.div
                    whileHover={{ y: -2, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 380, damping: 22 }}
                  >
                    <Link
                      href="/book-appointment"
                      className="group/btn inline-flex items-center gap-2.5 rounded-xl bg-[#0D8A6A] px-7 py-4 text-[15px] font-bold text-white shadow-[0_12px_28px_rgba(0,0,0,0.28)] ring-1 ring-emerald-300/30 transition-colors duration-200 hover:bg-[#109D79]"
                    >
                      <HiCalendar className="h-5 w-5" />
                      <span>Book Appointment Now</span>
                      <HiArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
