// components/static/gallery-section.js
"use client";

import React from "react";
import Marquee from "react-fast-marquee";

export const galleryImages = [
  // First 8 -> Layer 1 (Right to Left)
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
    alt: "Modern Tokyo-standard dental consultation suite",
    caption: "Sterile Treatment Suite",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
    alt: "Precision dental care instruments and setup",
    caption: "Class-B Sterilization",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80",
    alt: "Confident healthy smile after dental care",
    caption: "Smile Aesthetics",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
    alt: "Digital diagnostic and clinical equipment",
    caption: "Digital Diagnostics",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=800&q=80",
    alt: "Dental checkup and preventive care session",
    caption: "Gentle Checkups",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80",
    alt: "Calm patient waiting lounge and reception",
    caption: "Calm Patient Lounge",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1629909615957-be38d48fbbe6?auto=format&fit=crop&w=800&q=80",
    alt: "Clean dental chair and lighting unit",
    caption: "Ergonomic Chairs",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?auto=format&fit=crop&w=800&q=80",
    alt: "Clear aligner and orthodontic consultation",
    caption: "Clear Aligners",
  },

  // Next 8 -> Layer 2 (Left to Right)
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=800&q=80",
    alt: "Dentist preparing precision care equipment",
    caption: "Japanese Precision",
  },
  {
    id: 10,
    src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80",
    alt: "Bright and organized clinic interior",
    caption: "Hygienic Environment",
  },
  {
    id: 11,
    src: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=800&q=80",
    alt: "Dental specialist examining oral scan",
    caption: "3D Oral Scanning",
  },
  {
    id: 12,
    src: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80",
    alt: "Clinical specialist ready for patient consultation",
    caption: "Specialist Care",
  },
  {
    id: 13,
    src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
    alt: "Modern medical and dental technology screen",
    caption: "Precision Planning",
  },
  {
    id: 14,
    src: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=800&q=80",
    alt: "Sterile clinical tools and hygiene station",
    caption: "Infection Control",
  },
  {
    id: 15,
    src: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=80",
    alt: "Calm clinical corridor and care rooms",
    caption: "Quiet Recovery Space",
  },
  {
    id: 16,
    src: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=800&q=80",
    alt: "Friendly doctor consultation for comfortable visits",
    caption: "Patient-First Support",
  },
];

function GalleryCard({ item }) {
  return (
    <div className="group relative mr-4 h-52 w-72 shrink-0 overflow-hidden rounded-2xl border border-emerald-300/20 bg-[#073628] shadow-lg sm:h-56 sm:w-80 lg:h-60 lg:w-[340px]">
      <img
        src={item.src}
        alt={item.alt}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
      {/* <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#042319]/90 via-[#042319]/40 to-transparent px-4 py-2.5">
        <p className="text-xs font-semibold tracking-wide text-emerald-50 sm:text-sm">
          {item.caption}
        </p>
      </div> */}
    </div>
  );
}

export default function GallerySection() {
  const firstLayerImages = galleryImages.slice(0, 8);
  const secondLayerImages = galleryImages.slice(8, 16);

  return (
    <section
      id="gallery"
      className="overflow-hidden bg-[#0B4A38] py-20 text-white lg:py-24"
    >
      <div className="mx-auto mb-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="inline-block rounded-full bg-emerald-400/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-emerald-200">
          CLINIC GALLERY
        </span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px]">
          Inside Japan Dental Care
        </h2>
        <p className="mt-3 max-w-2xl text-base text-emerald-100/85">
          A glimpse into our sterile treatment suites, modern dental technology,
          and calm patient-first environment. Hover over any row to pause.
        </p>
      </div>

      <div className="space-y-5">
        {/* Layer 1: First 8 images, Right to Left */}
        <Marquee
          direction="left"
          speed={38}
          autoFill
          gradient
          gradientColor="#0B4A38"
          gradientWidth={70}
          
        >
          {firstLayerImages.map((item) => (
            <GalleryCard key={item.id} item={item} />
          ))}
        </Marquee>

        {/* Layer 2: Next 8 images, Left to Right */}
        <Marquee
          direction="right"
          speed={38}
          autoFill
          gradient
          gradientColor="#0B4A38"
          gradientWidth={70}
        >
          {secondLayerImages.map((item) => (
            <GalleryCard key={item.id} item={item} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
