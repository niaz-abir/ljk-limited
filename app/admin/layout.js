"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaTachometerAlt,
  FaImages,
  FaUserMd,
  FaPlus,
  FaList,
  FaHospital,
  FaArrowLeft,
  FaCalendarCheck,
} from "react-icons/fa";

const menuGroups = [
  {
    title: "Appointments",
    items: [
      {
        name: "All Appointments",
        href: "/admin/all-appointment",
        icon: FaCalendarCheck,
      },
    ],
  },
  {
    title: "Dashboard",
    items: [
      {
        name: "Overview",
        href: "/admin",
        icon: FaTachometerAlt,
      },
    ],
  },
  {
    title: "Testimonials",
    items: [
      {
        name: "Create Testimonial",
        href: "/admin/testimonial/create-testimonial",
        icon: FaPlus,
      },
      {
        name: "All Testimonial",
        href: "/admin/testimonial/all-testimonial",
        icon: FaList,
      },
    ],
  },
  {
    title: "Gallery",
    items: [
      {
        name: "Create Gallery",
        href: "/admin/gallery/create-gallery",
        icon: FaPlus,
      },
      {
        name: "All Gallery",
        href: "/admin/gallery/all-gallery",
        icon: FaImages,
      },
    ],
  },
  {
    title: "Doctors",
    items: [
      {
        name: "Create Doctor",
        href: "/admin/doctor/create-doctor",
        icon: FaPlus,
      },
      {
        name: "All Doctors",
        href: "/admin/doctor/all-doctor",
        icon: FaUserMd,
      },
    ],
  },
];

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const isSubPage = pathname !== "/admin";

  return (
    <div className="min-h-screen bg-[#F5F7F6] lg:grid lg:grid-cols-[30%_70%]">
      {/* LEFT SIDEBAR */}
      <aside className="hidden min-h-screen border-r border-gray-200 bg-[#151515] text-white lg:block">
        <div className="border-b border-white/10 px-6 py-7">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#04F06A] text-xl text-black">
              <FaHospital />
            </div>

            <div>
              <h1 className="text-xl font-bold">Japan Dental Care</h1>
              <p className="mt-1 text-xs text-gray-400">Administration Panel</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-7 px-4 py-7">
          {menuGroups.map((group) => (
            <div key={group.title}>
              <h2 className="mb-3 px-3 text-xs font-bold uppercase tracking-widest text-gray-500">
                {group.title}
              </h2>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;

                  const isActive =
                    pathname === item.href ||
                    (item.href !== "/admin" &&
                      pathname.startsWith(item.href + "/"));

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                        isActive
                          ? "bg-[#04F06A] text-black"
                          : "text-gray-300 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <Icon className="text-base" />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="mt-8 border-t border-white/10 px-6 py-5">
          <p className="text-xs text-gray-500">Japan Dental Care</p>
          <p className="mt-1 text-xs text-gray-400">Admin Dashboard</p>
        </div>
      </aside>

      {/* RIGHT MAIN CONTENT */}
      <main className="min-w-0 bg-[#F5F7F6]">
        {/* Mobile Back-to-Menu Bar */}
        {isSubPage && (
          <div className="border-b border-gray-200 bg-white px-4 py-3 lg:hidden">
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gray-800 transition hover:text-[#038b4b]"
            >
              <FaArrowLeft className="text-xs" />
              <span>Back to Admin Menu</span>
            </Link>
          </div>
        )}

        <div className="min-h-screen p-4 md:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
