"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FaArrowLeft,
  FaUserMd,
  FaBriefcase,
  FaClock,
  FaImage,
  FaUpload,
} from "react-icons/fa";

const API_URL = "https://ljk-limited-server.vercel.app/api/doctor";
const IMGBB_API_KEY = "1c8679e7843dd7b657ae26999c2f9d9b";

export default function CreateDoctor() {
  const [position, setPosition] = useState("");
  const [name, setName] = useState("");
  const [experience, setExperience] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5MB.");
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // Submit Doctor
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image || !position.trim() || !name.trim() || !experience.trim()) {
      alert("Please fill in all fields and select a doctor image.");
      return;
    }

    try {
      setLoading(true);

      // Upload image to ImgBB
      const formData = new FormData();
      formData.append("image", image);

      const uploadResponse = await fetch(
        `https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`,
        {
          method: "POST",
          body: formData,
        },
      );

      const uploadResult = await uploadResponse.json();

      if (!uploadResponse.ok || !uploadResult.success) {
        throw new Error("Image upload failed.");
      }

      const imageUrl = uploadResult.data.medium?.url || uploadResult.data.url;

      // Save doctor information
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          imageUrl,
          position: position.trim(),
          name: name.trim(),
          experience: experience.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to create doctor.");
      }

      alert("Doctor added successfully!");

      // Reset form
      setPosition("");
      setName("");
      setExperience("");
      setImage(null);
      setPreview("");
      e.target.reset();
    } catch (error) {
      console.error("Create doctor error:", error);
      alert(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7F6] p-4 md:p-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/admin/doctor"
            className="mb-4 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#04A85B]"
          >
            <FaArrowLeft />
            Back to Doctors
          </Link>

          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
            Add New Doctor
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Add doctor information to your dental care website.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-8"
        >
          {/* Doctor Image */}
          <div>
            <label className="mb-3 block text-sm font-semibold text-gray-700">
              Doctor Image *
            </label>

            <label className="flex min-h-52 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-5 transition hover:border-[#04A85B]">
              {preview ? (
                <img
                  src={preview}
                  alt="Doctor preview"
                  className="h-48 w-48 rounded-xl object-cover"
                />
              ) : (
                <>
                  <FaImage className="mb-3 text-4xl text-gray-300" />

                  <span className="font-semibold text-gray-600">
                    Upload Doctor Image
                  </span>

                  <span className="mt-1 text-xs text-gray-400">
                    PNG, JPG or JPEG (Maximum 5MB)
                  </span>

                  <span className="mt-4 flex items-center gap-2 rounded-lg bg-[#04A85B] px-5 py-2.5 text-sm font-semibold text-white">
                    <FaUpload />
                    Choose Image
                  </span>
                </>
              )}

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            {preview && (
              <div className="mt-3 flex items-center gap-3">
                <span className="text-xs text-gray-500">{image?.name}</span>

                <button
                  type="button"
                  onClick={() => {
                    setImage(null);
                    setPreview("");
                  }}
                  className="text-xs font-semibold text-red-500 hover:underline"
                >
                  Remove Image
                </button>
              </div>
            )}
          </div>

          {/* Position */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Doctor Position *
            </label>

            <div className="relative">
              <FaBriefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="text"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                placeholder="e.g. LEAD IMPLANT & RESTORATIVE DENTIST"
                required
                className="w-full rounded-lg border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#04A85B]"
              />
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Doctor Name *
            </label>

            <div className="relative">
              <FaUserMd className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Dr. Kenji Sato, BDS, DDS"
                required
                className="w-full rounded-lg border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#04A85B]"
              />
            </div>
          </div>

          {/* Experience */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Experience *
            </label>

            <div className="relative">
              <FaClock className="absolute left-4 top-4 text-gray-400" />

              <textarea
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                placeholder="12+ years of clinical experience in dental implants, ceramic crowns, and full-mouth bite restoration with a calm chairside manner."
                rows={5}
                required
                className="w-full resize-none rounded-lg border border-gray-200 py-3 pl-11 pr-4 text-sm leading-6 outline-none transition focus:border-[#04A85B]"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="border-t border-gray-100 pt-5">
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#04A85B] px-6 py-3.5 font-semibold text-white transition hover:bg-[#038b4b] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Uploading & Saving..." : "Add Doctor"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
