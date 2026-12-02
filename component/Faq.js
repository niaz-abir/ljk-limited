// components/static/faq-section.js
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HiPlus, HiMinus } from "react-icons/hi";

export const faqData = [
  {
    id: 1,
    question: "Are dental treatments at Japan Dental Care really painless?",
    answer:
      "Yes. We follow a strict painless comfort protocol that begins with topical numbing gel before any local anesthesia, paired with ultra-fine micro-instruments and gentle rotary endodontics so you stay relaxed throughout your visit.",
  },
  {
    id: 2,
    question: "How does your Class-B sterilization protocol protect patients?",
    answer:
      "Every reusable instrument goes through ultrasonic enzymatic cleaning, individual medical-grade pouch sealing, and hospital-standard Class-B vacuum autoclave sterilization—the same hygiene standard enforced in Tokyo dental clinics.",
  },
  {
    id: 3,
    question: "Will I know the exact treatment cost before starting?",
    answer:
      "100%. After your digital checkup or 3D scan, your dentist walks you through the findings on screen and provides a clear, itemized written estimate before any procedure begins—zero hidden charges.",
  },
  {
    id: 4,
    question: "Do you offer same-day appointments for urgent tooth pain?",
    answer:
      "Yes, we reserve dedicated daily slots for urgent dental trauma, sudden toothaches, lost fillings, and broken crowns. Call our clinic directly or book online for priority same-day care.",
  },
  
];

export default function FaqSection() {
  const [openId, setOpenId] = useState(1);

  const toggleFaq = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-[#FAFDFC] py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="text-center"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#0D8A6A]">
            COMMON QUESTIONS
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
            Clear answers about our painless comfort protocols, transparent
            pricing, sterilization standards, and appointments.
          </p>
        </motion.div>

        {/* Single-Column Accordion Stack (No Grid) */}
        <div className="mt-12  space-y-4">
          {faqData.map((item, index) => {
            const isOpen = openId === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.38,
                  delay: index * 0.06,
                  ease: "easeOut",
                }}
                className={`overflow-hidden  rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? "border-[#0D8A6A]/50 bg-[#e6f5f1] shadow-[0_12px_28px_rgba(13,138,106,0.08)]"
                    : "border-emerald-100/90 bg-[#e6f5f1] hover:border-[#0D8A6A]/35"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-7 sm:py-6"
                >
                  <span
                    className={`text-base font-bold leading-snug transition-colors sm:text-[17.5px] ${
                      isOpen ? "text-[#0B4A38]" : "text-slate-900"
                    }`}
                  >
                    {item.question}
                  </span>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                      isOpen
                        ? "bg-[#0D8A6A] text-white"
                        : "bg-emerald-50 text-[#0D8A6A]"
                    }`}
                  >
                    {isOpen ? (
                      <HiMinus className="h-4 w-4" />
                    ) : (
                      <HiPlus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-emerald-50 px-6 pb-6 pt-3.5 text-[15px] leading-relaxed text-slate-600 sm:px-7">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
