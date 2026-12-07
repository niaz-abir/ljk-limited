"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaTimes,
  FaUser,
  FaBriefcase,
  FaCommentDots,
  FaImage,
  FaUpload,
  FaArrowLeft,
} from "react-icons/fa";

const API_URL = "https://ljk-limited-server.vercel.app/api/testimonial";
const IMGBB_API_KEY = "YOUR_IMGBB_API_KEY";

export default function AllTestimonial() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTestimonial, setEditingTestimonial] = useState(null);
  const [updating, setUpdating] = useState(false);

  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  // Fetch all testimonials
  const fetchTestimonials = async () => {
    try {
      const response = await fetch(API_URL);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to fetch testimonials");
      }

      setTestimonials(result.data || []);
    } catch (error) {
      console.error("Fetch error:", error);
      alert(error.message || "Failed to load testimonials");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;

    const getTestimonials = async () => {
      try {
        const response = await fetch(API_URL);
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to fetch testimonials");
        }

        if (!ignore) {
          setTestimonials(result.data || []);
        }
      } catch (error) {
        if (!ignore) {
          console.error("Fetch error:", error);
          alert(error.message || "Failed to load testimonials");
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    getTestimonials();

    return () => {
      ignore = true;
    };
  }, []);

  // Open edit modal
  const handleEdit = (testimonial) => {
    setEditingTestimonial(testimonial);
    setName(testimonial.name || "");
    setService(testimonial.service || "");
    setMessage(testimonial.message || "");
    setImage(null);
    setPreview(testimonial.imageUrl || "");
  };

  // Image selection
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

  // Update testimonial
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!name.trim() || !service.trim() || !message.trim()) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      setUpdating(true);

      let imageUrl = editingTestimonial.imageUrl || "";

      // Upload new image to ImgBB if selected
      if (image) {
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

        imageUrl = uploadResult.data.medium?.url || uploadResult.data.url;
      }

      const response = await fetch(`${API_URL}/${editingTestimonial._id}`, {
        method: "PUT",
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
        throw new Error(result.message || "Failed to update testimonial");
      }

      // Update local state
      setTestimonials((prev) =>
        prev.map((item) =>
          item._id === editingTestimonial._id
            ? {
                ...item,
                name: name.trim(),
                service: service.trim(),
                message: message.trim(),
                imageUrl,
                updatedAt: new Date().toISOString(),
              }
            : item,
        ),
      );

      alert("Testimonial updated successfully!");
      closeEditModal();
    } catch (error) {
      console.error("Update error:", error);
      alert(error.message || "Something went wrong.");
    } finally {
      setUpdating(false);
    }
  };

  // Delete testimonial
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this testimonial?",
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to delete testimonial");
      }

      setTestimonials((prev) => prev.filter((item) => item._id !== id));

      alert("Testimonial deleted successfully!");
    } catch (error) {
      console.error("Delete error:", error);
      alert(error.message || "Something went wrong.");
    }
  };

  // Close edit modal
  const closeEditModal = () => {
    setEditingTestimonial(null);
    setName("");
    setService("");
    setMessage("");
    setImage(null);
    setPreview("");
  };

  return (
    <div className="min-h-screen bg-[#F5F7F6] p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <Link
              href="/admin"
              className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#04A85B]"
            >
              <FaArrowLeft />
              Back to Dashboard
            </Link>

            <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
              All Testimonials
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage all client testimonials.
            </p>
          </div>

          <Link
            href="/admin/testimonial/create-testimonial"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#04A85B] px-5 py-3 font-semibold text-white transition hover:bg-[#038b4b]"
          >
            <FaPlus />
            Add Testimonial
          </Link>
        </div>

        {/* Count */}
        <div className="mb-6 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Testimonials</p>
          <h2 className="mt-1 text-3xl font-bold text-gray-900">
            {testimonials.length}
          </h2>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="py-20 text-center text-gray-500">
            Loading testimonials...
          </div>
        ) : testimonials.length === 0 ? (
          <div className="rounded-xl border border-gray-100 bg-white py-20 text-center">
            <FaCommentDots className="mx-auto mb-4 text-4xl text-gray-300" />
            <h3 className="text-lg font-semibold text-gray-700">
              No testimonials found
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Add your first testimonial to get started.
            </p>
          </div>
        ) : (
          /* Testimonial Cards */
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {testimonials.map((item) => (
              <div
                key={item._id}
                className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md"
              >
                {/* Image */}
                <div className="flex h-48 items-center justify-center bg-gray-100">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <FaImage className="text-4xl text-gray-300" />
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="mb-3">
                    <h3 className="text-lg font-bold text-gray-900">
                      {item.name}
                    </h3>

                    <p className="mt-1 flex items-center gap-2 text-sm font-medium text-[#04A85B]">
                      <FaBriefcase />
                      {item.service}
                    </p>
                  </div>

                  <p className="mb-5 line-clamp-4 min-h-20 text-sm leading-6 text-gray-600">
                    {item.message}
                  </p>

                  <div className="flex gap-3 border-t border-gray-100 pt-4">
                    <button
                      onClick={() => handleEdit(item)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-100"
                    >
                      <FaEdit />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(item._id)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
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
      </div>

      {/* Edit Modal */}
      {editingTestimonial && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-8 w-full max-w-2xl rounded-2xl bg-white shadow-xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Edit Testimonial
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Update testimonial information.
                </p>
              </div>

              <button
                type="button"
                onClick={closeEditModal}
                className="rounded-full bg-gray-100 p-2 text-gray-600 hover:bg-gray-200"
              >
                <FaTimes />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleUpdate} className="space-y-5 p-6">
              {/* Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Name *
                </label>
                <div className="relative">
                  <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter client name"
                    required
                    className="w-full rounded-lg border border-gray-200 py-3 pl-11 pr-4 outline-none transition focus:border-[#04A85B]"
                  />
                </div>
              </div>

              {/* Service */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Service *
                </label>
                <div className="relative">
                  <FaBriefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    placeholder="Enter service"
                    required
                    className="w-full rounded-lg border border-gray-200 py-3 pl-11 pr-4 outline-none transition focus:border-[#04A85B]"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Message *
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Enter testimonial message"
                  rows={5}
                  required
                  className="w-full resize-none rounded-lg border border-gray-200 p-4 outline-none transition focus:border-[#04A85B]"
                />
              </div>

              {/* Image */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Client Image (Optional)
                </label>

                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 p-5 text-sm text-gray-500 transition hover:border-[#04A85B] hover:text-[#04A85B]">
                  <FaUpload />
                  {image ? image.name : "Choose a new image"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>

                {preview && (
                  <div className="mt-4">
                    <img
                      src={preview}
                      alt="Testimonial preview"
                      className="h-36 w-36 rounded-lg border object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setImage(null);
                        setPreview(editingTestimonial.imageUrl || "");
                      }}
                      className="mt-2 text-sm text-red-500 hover:underline"
                    >
                      Cancel new image
                    </button>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeEditModal}
                  disabled={updating}
                  className="rounded-lg border border-gray-200 px-6 py-3 font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={updating}
                  className="rounded-lg bg-[#04A85B] px-6 py-3 font-semibold text-white transition hover:bg-[#038b4b] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {updating ? "Updating..." : "Update Testimonial"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
