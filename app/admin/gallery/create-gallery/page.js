"use client";

import { useState } from "react";
import { FaImage, FaUpload, FaArrowLeft } from "react-icons/fa";
import Link from "next/link";

export default function CreateGallery() {
  const API_URL = "https://ljk-limited-server.vercel.app/api/gallery";
  const IMGBB_API_KEY = "1c8679e7843dd7b657ae26999c2f9d9b";

  const [galleryId, setGalleryId] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Image selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must be less than 5MB.");
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setMessage("");
  };

  // Submit Gallery
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!galleryId.trim() || !image) {
      setMessage("Please provide Gallery ID and Image.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      // Step 1: Upload image to ImgBB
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

      const imageUrl = imgBBResult.data.medium?.url || imgBBResult.data.url;

      // Step 2: Save Gallery ID and Image URL in MongoDB
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: galleryId.trim(),
          imageUrl: imageUrl,
        }),
      });

      const result = await response.json();
      console.log(result);

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to save gallery.");
      }

      // Success
      setMessage("Gallery image added successfully!");
      setGalleryId("");
      setImage(null);
      setPreview("");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-5 py-10">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/admin/gallery"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#159B83]"
          >
            <FaArrowLeft />
            Back to Gallery
          </Link>

          <h1 className="text-3xl font-bold text-gray-800">Create Gallery</h1>

          <p className="mt-2 text-sm text-gray-500">
            Add a new image to Japan Dental Care gallery.
          </p>
        </div>

        {/* Form */}
        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
          <form onSubmit={handleSubmit}>
            {/* Gallery ID */}
            <div className="mb-6">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Gallery ID
              </label>

              <input
                type="text"
                value={galleryId}
                onChange={(e) => setGalleryId(e.target.value)}
                placeholder="Enter gallery ID"
                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#159B83] focus:ring-2 focus:ring-[#159B83]/10"
                required
              />
            </div>

            {/* Image Upload */}
            <div className="mb-6">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Gallery Image
              </label>

              <label className="flex min-h-[200px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-5 transition hover:border-[#159B83]">
                {preview ? (
                  <img
                    src={preview}
                    alt="Gallery preview"
                    className="h-48 w-full rounded-lg object-cover"
                  />
                ) : (
                  <>
                    <FaImage className="mb-3 text-4xl text-gray-400" />

                    <p className="text-sm font-medium text-gray-600">
                      Click to upload image
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      PNG, JPG, JPEG or WEBP (Max 5MB)
                    </p>
                  </>
                )}

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>

              {image && (
                <p className="mt-2 text-xs text-gray-500">
                  Selected: {image.name}
                </p>
              )}
            </div>

            {/* Message */}
            {message && (
              <div className="mb-5 rounded-lg bg-gray-50 p-3 text-sm text-gray-700">
                {message}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#159B83] px-5 py-3 font-semibold text-white transition hover:bg-[#117D6A] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FaUpload />

              {loading ? "Uploading..." : "Submit Gallery"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
