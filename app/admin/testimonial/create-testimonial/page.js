"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FaUser,
  FaBriefcase,
  FaCommentDots,
  FaImage,
  FaUpload,
  FaArrowLeft,
} from "react-icons/fa";

export default function CreateTestimonial() {
  const API_URL = "https://ljk-limited-server.vercel.app/api/testimonial";
  const IMGBB_API_KEY = "1c8679e7843dd7b657ae26999c2f9d9b";

  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle Image Selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];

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

  // Submit Testimonial
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !service.trim() || !message.trim()) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      setLoading(true);

      let imageUrl = "";

      // Upload Image to ImgBB
      if (image) {
        const imageData = new FormData();
        imageData.append("image", image);

        const imgBBResponse = await fetch(
          `https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`,
          {
            method: "POST",
            body: imageData,
          },
        );

        const imgBBResult = await imgBBResponse.json();

        if (!imgBBResponse.ok || !imgBBResult.success) {
          throw new Error("Image upload failed. Please try again.");
        }

        imageUrl = imgBBResult.data.medium?.url || imgBBResult.data.url;
      }

      // Save Data to MongoDB
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          service: service.trim(),
          message: message.trim(),
          imageUrl,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to add testimonial.");
      }

      alert("Testimonial added successfully!");

      // Reset Form
      setName("");
      setService("");
      setMessage("");
      setImage(null);
      setPreview("");
      e.target.reset();
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      {/* Header */}
      <div className="mb-8 flex items-center gap-4">
        <Link
          href="/admin/testimonial"
          className="rounded-lg bg-white p-3 text-gray-600 shadow-sm transition hover:bg-gray-100"
        >
          <FaArrowLeft />
        </Link>

        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Add New Testimonial
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Add a client review to your website.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow-sm md:p-8">
        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="mb-6">
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
              <FaUser className="text-gray-400" />
              Client Name *
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter client name"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500"
            />
          </div>

          {/* Service */}
          <div className="mb-6">
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
              <FaBriefcase className="text-gray-400" />
              Service *
            </label>

            <input
              type="text"
              value={service}
              onChange={(e) => setService(e.target.value)}
              placeholder="e.g. Dental Implant, Teeth Whitening"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500"
            />
          </div>

          {/* Message */}
          <div className="mb-6">
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
              <FaCommentDots className="text-gray-400" />
              Testimonial Message *
            </label>

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write the client's testimonial..."
              rows={5}
              required
              className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500"
            />
          </div>

          {/* Client Image */}
          <div className="mb-8">
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
              <FaImage className="text-gray-400" />
              Client Image (Optional)
            </label>

            {preview && (
              <div className="mb-4">
                <img
                  src={preview}
                  alt="Client preview"
                  className="h-32 w-32 rounded-xl border object-cover"
                />
              </div>
            )}

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 p-8 transition hover:border-blue-500 hover:bg-blue-50">
              <FaUpload className="mb-3 text-2xl text-gray-400" />

              <span className="text-sm font-medium text-gray-700">
                Click to upload client image
              </span>

              <span className="mt-1 text-xs text-gray-400">
                PNG, JPG or WEBP (Maximum 5MB)
              </span>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FaUpload />
            {loading ? "Uploading & Saving..." : "Add Testimonial"}
          </button>
        </form>
      </div>
    </div>
  );
}
