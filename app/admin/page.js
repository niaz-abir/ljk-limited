"use client";

import Link from "next/link";
import {
  FaCommentDots,
  FaImages,
  FaUserMd,
  FaPlus,
  FaCalendarCheck,
} from "react-icons/fa";

const sections = [
  {
    title: "Appointments",
    description: "View and manage patient appointments.",
    icon: FaCalendarCheck,
    allLink: "/admin/all-appointment",
    allText: "All Appointments",
  },
  {
    title: "Testimonials",
    description: "Manage client testimonials.",
    icon: FaCommentDots,
    createLink: "/admin/testimonial/create-testimonial",
    allLink: "/admin/testimonial/all-testimonial",
    createText: "Create Testimonial",
    allText: "All Testimonials",
  },
  {
    title: "Gallery",
    description: "Manage dental clinic gallery images.",
    icon: FaImages,
    createLink: "/admin/gallery/create-gallery",
    allLink: "/admin/gallery/all-gallery",
    createText: "Create Gallery",
    allText: "All Gallery",
  },
  {
    title: "Doctors",
    description: "Manage doctors and their information.",
    icon: FaUserMd,
    createLink: "/admin/doctor/create-doctor",
    allLink: "/admin/doctor/all-doctor",
    createText: "Create Doctor",
    allText: "All Doctors",
  },
];

export default function Admin() {
  return (
    <section>
      <div className="mb-6 lg:mb-8">
        <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
          Welcome to Admin Dashboard
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Manage your Japan Dental Care website from here.
        </p>
      </div>

      {/* Mobile Quick Navigation */}
      <div className="mb-6 rounded-xl border border-gray-200 bg-white p-4 shadow-sm lg:hidden">
        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
          Quick Navigation
        </p>

        <div className="grid grid-cols-2 gap-2.5">
          {sections.flatMap((item) => [
            item.createLink && (
              <Link
                key={`${item.title}-create`}
                href={item.createLink}
                className="flex items-center justify-center gap-1.5 rounded-lg bg-[#04F06A] px-3 py-2.5 text-xs font-semibold text-black transition hover:bg-[#03d65e]"
              >
                <FaPlus className="text-[11px]" />
                <span>{item.createText}</span>
              </Link>
            ),

            <Link
              key={`${item.title}-all`}
              href={item.allLink}
              className="flex items-center justify-center rounded-lg border border-gray-200 px-3 py-2.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              {item.allText}
            </Link>,
          ])}
        </div>
      </div>

      {/* Section Management Cards */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {sections.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
            >
              <div className="mb-5 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#04F06A]/15 text-2xl text-[#038b4b]">
                  <Icon />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    {item.title}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {item.createLink && (
                  <Link
                    href={item.createLink}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#04F06A] px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-[#03d65e]"
                  >
                    <FaPlus />
                    {item.createText}
                  </Link>
                )}

                <Link
                  href={item.allLink}
                  className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  {item.allText}
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
