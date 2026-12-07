// components/static/gallery-section.js
"use client";

import React, { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";

const API_URL = "https://ljk-limited-server.vercel.app/api/gallery";

function GalleryCard({ item }) {
  const imageSrc = item.imageUrl || item.image || item.src || item.url;
  const imageAlt =
    item.alt || item.title || item.caption || "Japan Dental Care clinic";

  return (
    <div className="group relative mr-4 h-52 w-72 shrink-0 overflow-hidden rounded-2xl border border-emerald-300/20 bg-[#073628] shadow-lg sm:h-56 sm:w-80 lg:h-60 lg:w-[340px]">
      <img
        src={imageSrc}
        alt={imageAlt}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
    </div>
  );
}

export default function GallerySection() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGallery() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(API_URL, {
          signal: controller.signal,
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error(`Failed to fetch gallery images (${res.status})`);
        }

        const data = await res.json();
        const list = Array.isArray(data)
          ? data
          : data.gallery || data.images || data.data || [];

        setImages(list);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Could not load clinic gallery.");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchGallery();
    return () => controller.abort();
  }, []);

  // First 8 images -> Layer 1 (Right to Left), remaining images -> Layer 2 (Left to Right)
  const firstLayerImages = images.slice(0, 8);
  const secondLayerImages = images.slice(8);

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
          and calm patient-first environment.
        </p>
      </div>

      {/* Loading Skeletons */}
      {loading && (
        <div className="space-y-5 px-4 sm:px-6 lg:px-8">
          <div className="flex gap-4 overflow-hidden">
            {Array.from({ length: 5 }).map((_, idx) => (
              <div
                key={idx}
                className="h-52 w-72 shrink-0 animate-pulse rounded-2xl bg-[#073628] sm:h-56 sm:w-80 lg:h-60 lg:w-[340px]"
              />
            ))}
          </div>
          <div className="flex gap-4 overflow-hidden">
            {Array.from({ length: 5 }).map((_, idx) => (
              <div
                key={idx}
                className="h-52 w-72 shrink-0 animate-pulse rounded-2xl bg-[#073628] sm:h-56 sm:w-80 lg:h-60 lg:w-[340px]"
              />
            ))}
          </div>
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-red-300/30 bg-red-950/40 p-6 text-center text-sm text-red-100">
            {error}
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && images.length === 0 && (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-emerald-300/20 bg-[#073628]/70 p-8 text-center text-sm text-emerald-100/80">
            No gallery images available right now.
          </div>
        </div>
      )}

      {/* Dual-Layer Marquee */}
      {!loading && !error && images.length > 0 && (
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
            {firstLayerImages.map((item, idx) => (
              <GalleryCard key={item._id || item.id || idx} item={item} />
            ))}
          </Marquee>

          {/* Layer 2: Remaining images (from 9th onward), Left to Right */}
          {secondLayerImages.length > 0 && (
            <Marquee
              direction="right"
              speed={38}
              autoFill
              gradient
              gradientColor="#0B4A38"
              gradientWidth={70}
            >
              {secondLayerImages.map((item, idx) => (
                <GalleryCard key={item._id || item.id || idx} item={item} />
              ))}
            </Marquee>
          )}
        </div>
      )}
    </section>
  );
}
