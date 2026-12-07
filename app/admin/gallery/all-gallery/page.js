"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FaEdit, FaTrash, FaTimes, FaImage, FaSave } from "react-icons/fa";

export default function GalleryPage() {
  const API_URL = "https://ljk-limited-server.vercel.app/api/gallery";
  const IMGBB_API_KEY = "1c8679e7843dd7b657ae26999c2f9d9b";

  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [selectedGallery, setSelectedGallery] = useState(null);
  const [galleryId, setGalleryId] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  // Fetch Gallery Data
  useEffect(() => {
    let ignore = false;

    const getGallery = async () => {
      try {
        const response = await fetch(API_URL);
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to fetch gallery.");
        }

        if (!ignore) {
          setGallery(result.data || []);
        }
      } catch (error) {
        console.error("Gallery fetch error:", error);
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    getGallery();

    return () => {
      ignore = true;
    };
  }, []);

  // Open Edit Modal
  const handleEdit = (item) => {
    setSelectedGallery(item);
    setGalleryId(item.galleryId);
    setPreview(item.imageUrl);
    setImage(null);
  };

  // Select New Image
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

  // Update Gallery
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!galleryId.trim()) {
      alert("Please enter Gallery ID.");
      return;
    }

    try {
      setSaving(true);

      let imageUrl = selectedGallery.imageUrl;

      // Upload New Image to ImgBB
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
          throw new Error("Image upload failed.");
        }

        imageUrl = imgBBResult.data.url;
      }

      // Update MongoDB
      const response = await fetch(`${API_URL}/${selectedGallery._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: galleryId.trim(),
          imageUrl,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to update gallery.");
      }

      alert("Gallery updated successfully!");

      setSelectedGallery(null);
      setImage(null);

      // Refresh Page
      window.location.reload();
    } catch (error) {
      alert(error.message);
    } finally {
      setSaving(false);
    }
  };

  // Delete Gallery
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this gallery image?",
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to delete gallery.");
      }

      setGallery((prev) => prev.filter((item) => item._id !== id));

      alert("Gallery deleted successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Gallery Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage all your gallery images.
          </p>
        </div>

        <div className="rounded-lg bg-white px-4 py-2 shadow-sm">
          <span className="text-sm text-gray-500">Total Images: </span>

          <span className="font-bold text-gray-900">{gallery.length}</span>
        </div>
      </div>

      {/* Gallery Cards */}
      {loading ? (
        <div className="py-20 text-center text-gray-500">
          Loading gallery...
        </div>
      ) : gallery.length === 0 ? (
        <div className="rounded-xl bg-white py-20 text-center shadow-sm">
          <FaImage className="mx-auto mb-3 text-4xl text-gray-300" />

          <p className="text-gray-500">No gallery images found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {gallery.map((item) => (
            <div
              key={item._id}
              className="overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-md"
            >
              {/* Image */}
              <div className="relative h-56 w-full bg-gray-100">
                <Image
                  src={item.imageUrl}
                  alt={item.galleryId}
                  fill
                  unoptimized
                  loading="lazy"
                  placeholder="empty"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>

              {/* Card Content */}
              <div className="p-4">
                <h3 className="mb-4 text-lg font-semibold text-gray-800">
                  {item.galleryId}
                </h3>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleEdit(item)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-100"
                  >
                    <FaEdit />
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(item._id)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100"
                  >
                    <FaTrash />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Modal */}
      {selectedGallery && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            {/* Modal Header */}
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Edit Gallery</h2>

              <button
                type="button"
                onClick={() => setSelectedGallery(null)}
                className="rounded-full bg-gray-100 p-2 text-gray-600 hover:bg-gray-200"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleUpdate}>
              {/* Gallery ID */}
              <div className="mb-5">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Gallery ID
                </label>

                <input
                  type="text"
                  value={galleryId}
                  onChange={(e) => setGalleryId(e.target.value)}
                  placeholder="Enter Gallery ID"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                  required
                />
              </div>

              {/* Image Preview */}
              <div className="mb-5">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Gallery Image
                </label>

                {preview && (
                  <div className="relative mb-3 h-52 w-full overflow-hidden rounded-lg bg-gray-100">
                    <Image
                      src={preview}
                      alt="Gallery preview"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                )}

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full rounded-lg border border-gray-300 p-3 text-sm"
                />

                <p className="mt-2 text-xs text-gray-400">
                  Select a new image only if you want to replace the current
                  one. Maximum 5MB.
                </p>
              </div>

              {/* Modal Buttons */}
              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setSelectedGallery(null)}
                  className="flex-1 rounded-lg border border-gray-300 px-4 py-3 font-medium text-gray-700 transition hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <FaSave />
                  {saving ? "Updating..." : "Update"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
