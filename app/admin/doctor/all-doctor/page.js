"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaTimes,
  FaUserMd,
  FaBriefcase,
  FaClock,
  FaImage,
  FaUpload,
  FaArrowLeft,
} from "react-icons/fa";

const API_URL = "https://ljk-limited-server.vercel.app/api/doctor";
const IMGBB_API_KEY = "YOUR_IMGBB_API_KEY";

export default function AllDoctor() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [updating, setUpdating] = useState(false);

  const [position, setPosition] = useState("");
  const [name, setName] = useState("");
  const [experience, setExperience] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  // Fetch all doctors
  useEffect(() => {
    let ignore = false;

    const getDoctors = async () => {
      try {
        const response = await fetch(API_URL);
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to fetch doctors.");
        }

        if (!ignore) {
          setDoctors(result.data || []);
        }
      } catch (error) {
        if (!ignore) {
          console.error("Fetch error:", error);
          alert(error.message || "Failed to load doctors.");
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    getDoctors();

    return () => {
      ignore = true;
    };
  }, []);

  // Open edit modal
  const handleEdit = (doctor) => {
    setEditingDoctor(doctor);
    setPosition(doctor.position || "");
    setName(doctor.name || "");
    setExperience(doctor.experience || "");
    setImage(null);
    setPreview(doctor.imageUrl || "");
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

  // Update doctor
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!position.trim() || !name.trim() || !experience.trim()) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      setUpdating(true);

      let imageUrl = editingDoctor.imageUrl || "";

      // Upload new image if selected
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

      // Update doctor in backend
      const response = await fetch(`${API_URL}/${editingDoctor._id}`, {
        method: "PUT",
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
        throw new Error(result.message || "Failed to update doctor.");
      }

      // Update local state
      setDoctors((prev) =>
        prev.map((doctor) =>
          doctor._id === editingDoctor._id
            ? {
                ...doctor,
                imageUrl,
                position: position.trim(),
                name: name.trim(),
                experience: experience.trim(),
                updatedAt: new Date().toISOString(),
              }
            : doctor,
        ),
      );

      alert("Doctor updated successfully!");
      closeEditModal();
    } catch (error) {
      console.error("Update error:", error);
      alert(error.message || "Something went wrong.");
    } finally {
      setUpdating(false);
    }
  };

  // Delete doctor
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this doctor?",
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to delete doctor.");
      }

      setDoctors((prev) => prev.filter((doctor) => doctor._id !== id));

      alert("Doctor deleted successfully!");
    } catch (error) {
      console.error("Delete error:", error);
      alert(error.message || "Something went wrong.");
    }
  };

  // Close edit modal
  const closeEditModal = () => {
    setEditingDoctor(null);
    setPosition("");
    setName("");
    setExperience("");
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
              All Doctors
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage all doctors and their professional information.
            </p>
          </div>

          <Link
            href="/admin/create-doctor"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#04A85B] px-5 py-3 font-semibold text-white transition hover:bg-[#038b4b]"
          >
            <FaPlus />
            Add Doctor
          </Link>
        </div>

        {/* Total Doctors */}
        <div className="mb-6 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Doctors</p>
          <h2 className="mt-1 text-3xl font-bold text-gray-900">
            {doctors.length}
          </h2>
        </div>

        {/* Loading / Empty / Cards */}
        {loading ? (
          <div className="py-20 text-center text-gray-500">
            Loading doctors...
          </div>
        ) : doctors.length === 0 ? (
          <div className="rounded-xl border border-gray-100 bg-white py-20 text-center">
            <FaUserMd className="mx-auto mb-4 text-4xl text-gray-300" />

            <h3 className="text-lg font-semibold text-gray-700">
              No doctors found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Add your first doctor to get started.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {doctors.map((doctor) => (
              <div
                key={doctor._id}
                className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md"
              >
                {/* Doctor Image */}
                <div className="flex h-64 items-center justify-center bg-gray-100">
                  {doctor.imageUrl ? (
                    <img
                      src={doctor.imageUrl}
                      alt={doctor.name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <FaUserMd className="text-5xl text-gray-300" />
                  )}
                </div>

                {/* Doctor Information */}
                <div className="p-5">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#04A85B]">
                    {doctor.position}
                  </p>

                  <h3 className="text-lg font-bold text-gray-900">
                    {doctor.name}
                  </h3>

                  <div className="mt-4 border-t border-gray-100 pt-4">
                    <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                      <FaClock className="text-[#04A85B]" />
                      Experience
                    </p>

                    <p className="line-clamp-4 min-h-20 text-sm leading-6 text-gray-600">
                      {doctor.experience}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 flex gap-3 border-t border-gray-100 pt-4">
                    <button
                      onClick={() => handleEdit(doctor)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-100"
                    >
                      <FaEdit />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(doctor._id)}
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

      {/* Edit Doctor Modal */}
      {editingDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-8 w-full max-w-2xl rounded-2xl bg-white shadow-xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Edit Doctor</h2>

                <p className="mt-1 text-sm text-gray-500">
                  Update doctor information.
                </p>
              </div>

              <button
                type="button"
                onClick={closeEditModal}
                disabled={updating}
                className="rounded-full bg-gray-100 p-2 text-gray-600 hover:bg-gray-200 disabled:opacity-50"
              >
                <FaTimes />
              </button>
            </div>

            {/* Edit Form */}
            <form onSubmit={handleUpdate} className="space-y-5 p-6">
              {/* Image */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Doctor Image *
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
                      alt="Doctor preview"
                      className="h-40 w-40 rounded-lg border object-cover"
                    />

                    {image && (
                      <button
                        type="button"
                        onClick={() => {
                          setImage(null);
                          setPreview(editingDoctor.imageUrl || "");
                        }}
                        className="mt-2 block text-sm text-red-500 hover:underline"
                      >
                        Cancel new image
                      </button>
                    )}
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
                    placeholder="Enter doctor position"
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
                    placeholder="Enter doctor name"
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
                    placeholder="Enter doctor experience"
                    rows={5}
                    required
                    className="w-full resize-none rounded-lg border border-gray-200 py-3 pl-11 pr-4 text-sm leading-6 outline-none transition focus:border-[#04A85B]"
                  />
                </div>
              </div>

              {/* Buttons */}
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
                  {updating ? "Updating..." : "Update Doctor"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
