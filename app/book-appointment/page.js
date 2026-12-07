"use client";

import { useEffect, useState } from "react";
import { FiCheckCircle, FiAlertCircle, FiX } from "react-icons/fi";

export default function AppointmentPage() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    doctor: "",
    date: "",
    time: "",
    message: "",
  });

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  // Fetch doctors
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch(
          "https://ljk-limited-server.vercel.app/api/doctor",
        );
        const result = await response.json();

        if (response.ok && result.success) {
          setDoctors(result.data || []);
        }
      } catch (error) {
        console.error("Failed to load doctors:", error);
      }
    };

    fetchDoctors();
  }, []);

  // Automatically hide toast
  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast(null);
    }, 4000);

    return () => clearTimeout(timer);
  }, [toast]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setToast(null);

    try {
      const response = await fetch(
        "https://ljk-limited-server.vercel.app/api/appointment",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Appointment booking failed.");
      }

      setToast({
        type: "success",
        text: "Your appointment has been booked successfully!",
      });

      setFormData({
        name: "",
        phone: "",
        service: "",
        doctor: "",
        date: "",
        time: "",
        message: "",
      });
    } catch (error) {
      setToast({
        type: "error",
        text: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-[#c8ded5] bg-white px-4 py-3.5 text-sm text-[#1c2926] outline-none transition-all duration-300 placeholder:text-gray-400 hover:border-[#078f75] focus:border-[#078f75] focus:ring-2 focus:ring-[#078f75]/20";

  const labelClass = "mb-2 block text-sm font-semibold text-[#114d41]";

  return (
    <main className="relative min-h-screen bg-[#0F5B47]/90 px-4 py-14 sm:px-6">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed right-5 top-5 z-50 flex w-[calc(100%-40px)] max-w-sm items-center gap-3 rounded-xl border bg-white p-4 shadow-2xl animate-in slide-in-from-top-4 duration-300 ${
            toast.type === "success" ? "border-[#078f75]/20" : "border-red-200"
          }`}
        >
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
              toast.type === "success"
                ? "bg-[#d9f2e9] text-[#078f75]"
                : "bg-red-50 text-red-500"
            }`}
          >
            {toast.type === "success" ? (
              <FiCheckCircle size={22} />
            ) : (
              <FiAlertCircle size={22} />
            )}
          </div>

          <div className="flex-1">
            <p className="text-sm font-bold text-[#114d41]">
              {toast.type === "success"
                ? "Booking Successful"
                : "Booking Failed"}
            </p>
            <p className="mt-1 text-xs leading-5 text-gray-500">{toast.text}</p>
          </div>

          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-gray-400 transition hover:text-gray-700"
          >
            <FiX size={19} />
          </button>
        </div>
      )}

      <div className="mx-auto max-w-3xl">
        {/* Heading */}
        <div className="mb-9 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-[#d9f2e9]">
            Japan Dental Care
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Book Your Appointment
          </h1>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-white/75">
            Fill out the form below to request your dental appointment.
          </p>
        </div>

        {/* Appointment Form */}
        <div className="rounded-2xl border border-white/30 bg-[#e6f5f1] p-5 shadow-[0_15px_50px_rgba(0,0,0,0.15)] sm:p-9">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name and Phone */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Full Name <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  Phone Number <span className="text-red-500">*</span>
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className={inputClass}
                  required
                />
              </div>
            </div>

            {/* Service and Doctor */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Select Service</label>

                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Choose a service</option>
                  <option value="General Dentistry">General Dentistry</option>
                  <option value="Teeth Cleaning">Teeth Cleaning</option>
                  <option value="Root Canal Treatment">
                    Root Canal Treatment
                  </option>
                  <option value="Dental Implants">Dental Implants</option>
                  <option value="Orthodontics">Orthodontics</option>
                  <option value="Cosmetic Dentistry">Cosmetic Dentistry</option>
                  <option value="Tooth Extraction">Tooth Extraction</option>
                  <option value="Teeth Whitening">Teeth Whitening</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Select Doctor</label>

                <select
                  name="doctor"
                  value={formData.doctor}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Choose a doctor</option>

                  {doctors.map((doctor) => (
                    <option key={doctor._id} value={doctor.name}>
                      {doctor.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Date and Time */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Appointment Date <span className="text-red-500">*</span>
                </label>

                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={minDate}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  Appointment Time <span className="text-red-500">*</span>
                </label>

                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>
            </div>

            {/* Additional Message */}
            <div>
              <label className={labelClass}>Additional Message</label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write any additional information..."
                rows={4}
                className={`${inputClass} resize-none`}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#114d41] px-6 py-4 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#078f75] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Submitting Your Request..." : "Book Appointment"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
