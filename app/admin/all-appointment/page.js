"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  FiCalendar,
  FiClock,
  FiPhone,
  FiUser,
  FiTrash2,
  FiBriefcase,
  FiRefreshCw,
} from "react-icons/fi";

const API_URL = "https://ljk-limited-server.vercel.app/api/appointment";

export default function AllAppointmentPage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  // Fetch appointments
  const fetchAppointments = async () => {
    try {
      setLoading(true);

      const response = await fetch(API_URL);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to fetch appointments");
      }

      setAppointments(result.data || []);
    } catch (error) {
      toast.error(error.message || "Could not load appointments");
    } finally {
      setLoading(false);
    }
  };

  // Initial data loading
  useEffect(() => {
    const loadAppointments = async () => {
      try {
        const response = await fetch(API_URL);
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to fetch appointments");
        }

        setAppointments(result.data || []);
      } catch (error) {
        toast.error(error.message || "Could not load appointments");
      } finally {
        setLoading(false);
      }
    };

    loadAppointments();
  }, []);

  // Delete appointment
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this appointment?",
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to delete appointment");
      }

      setAppointments((prev) =>
        prev.filter((appointment) => appointment._id !== id),
      );

      toast.success("Appointment deleted successfully!");
    } catch (error) {
      toast.error(error.message || "Failed to delete appointment");
    } finally {
      setDeletingId(null);
    }
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return "Not provided";

    const parsedDate = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#f3faf8] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-1 text-sm font-semibold uppercase tracking-wider text-[#078f75]">
              Japan Dental Care
            </p>

            <h1 className="text-2xl font-bold text-[#114d41] sm:text-3xl">
              All Appointments
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage and monitor patient appointment requests.
            </p>
          </div>

          <button
            onClick={fetchAppointments}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-lg border border-[#cde3da] bg-white px-4 py-2.5 text-sm font-semibold text-[#114d41] transition hover:bg-[#e6f5f1] disabled:opacity-60"
          >
            <FiRefreshCw className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {/* Total Appointments */}
        <div className="mb-7 rounded-xl border border-[#dcebe5] bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">
            Total Appointments
          </p>

          <h2 className="mt-2 text-3xl font-bold text-[#114d41]">
            {appointments.length}
          </h2>
        </div>

        {/* Appointment Cards */}
        {loading ? (
          <div className="rounded-xl border border-[#e1eee9] bg-white py-20 text-center">
            <FiRefreshCw className="mx-auto mb-3 animate-spin text-2xl text-[#078f75]" />
            <p className="text-sm text-gray-500">Loading appointments...</p>
          </div>
        ) : appointments.length === 0 ? (
          <div className="rounded-xl border border-[#e1eee9] bg-white px-5 py-20 text-center">
            <FiCalendar className="mx-auto mb-3 text-4xl text-[#078f75]/50" />

            <h3 className="text-lg font-semibold text-[#114d41]">
              No Appointments Found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              No appointment requests have been received yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {appointments.map((appointment) => (
              <div
                key={appointment._id}
                className="overflow-hidden rounded-xl border border-[#dcebe5] bg-white shadow-sm transition duration-300 hover:shadow-md"
              >
                {/* Card Header */}
                <div className="border-b border-[#e8f0ec] px-5 py-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                    Appointment
                  </p>

                  <p className="mt-1 text-sm font-semibold text-[#114d41]">
                    #{appointment._id.slice(-6).toUpperCase()}
                  </p>
                </div>

                {/* Card Body */}
                <div className="space-y-5 p-5">
                  {/* Patient Name */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d9f2e9] text-[#078f75]">
                      <FiUser size={20} />
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Patient Name</p>

                      <h3 className="text-base font-bold text-[#114d41]">
                        {appointment.name}
                      </h3>
                    </div>
                  </div>

                  {/* Appointment Details */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex items-start gap-3">
                      <FiPhone className="mt-0.5 text-[#078f75]" size={17} />

                      <div>
                        <p className="text-xs text-gray-400">Phone Number</p>

                        <p className="mt-1 text-sm font-medium text-[#1c2926]">
                          {appointment.phone || "Not provided"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <FiBriefcase
                        className="mt-0.5 text-[#078f75]"
                        size={17}
                      />

                      <div>
                        <p className="text-xs text-gray-400">Service</p>

                        <p className="mt-1 text-sm font-medium text-[#1c2926]">
                          {appointment.service || "Not selected"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <FiUser className="mt-0.5 text-[#078f75]" size={17} />

                      <div>
                        <p className="text-xs text-gray-400">Doctor</p>

                        <p className="mt-1 text-sm font-medium text-[#1c2926]">
                          {appointment.doctor || "Not selected"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <FiCalendar className="mt-0.5 text-[#078f75]" size={17} />

                      <div>
                        <p className="text-xs text-gray-400">
                          Appointment Date
                        </p>

                        <p className="mt-1 text-sm font-medium text-[#1c2926]">
                          {formatDate(appointment.date)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <FiClock className="mt-0.5 text-[#078f75]" size={17} />

                      <div>
                        <p className="text-xs text-gray-400">
                          Appointment Time
                        </p>

                        <p className="mt-1 text-sm font-medium text-[#1c2926]">
                          {appointment.time || "Not provided"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Additional Message */}
                  {appointment.message && (
                    <div className="rounded-lg bg-[#f3faf8] p-4">
                      <p className="mb-1 text-xs font-semibold text-[#078f75]">
                        Additional Message
                      </p>

                      <p className="text-sm leading-6 text-[#52665e]">
                        {appointment.message}
                      </p>
                    </div>
                  )}
                </div>

                {/* Delete Button */}
                <div className="border-t border-[#e8f0ec] px-5 py-4">
                  <button
                    onClick={() => handleDelete(appointment._id)}
                    disabled={deletingId === appointment._id}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <FiTrash2 size={16} />

                    {deletingId === appointment._id
                      ? "Deleting..."
                      : "Delete Appointment"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
