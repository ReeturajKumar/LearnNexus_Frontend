/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Image from "next/image";
import React, { FC, useState } from "react";
import avatarDefault from "../../../public/assets/avatar.webp";
import { AiOutlineLogout } from "react-icons/ai";
import { MdAdminPanelSettings } from "react-icons/md";
import {
  FiUser,
  FiBookOpen,
  FiList,
  FiHeart,
  FiArchive,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import Link from "next/link";

type Props = {
  user: any;
  active: number;
  avatar: string | null;
  setActive: (active: number) => void;
  logOutHandler: any;
};

// ids are not renumbered on removal (5 and 7 were Certifications/Learning
// Tools) so old ?tab= links and any saved state don't silently jump to a
// different tab than intended.
//
// All Courses / My Lists / Wishlist / Archived are enrollment-driven
// concepts -- they only mean anything for a learner (see the same
// reasoning in Profile.tsx's `isLearner` gate). `learnerOnly` marks the
// ones hidden for admin/educator accounts, leaving just My Profile.
const navItems = [
  { id: 1,  label: "My Profile",      icon: FiUser,     learnerOnly: false },
  { id: 2,  label: "All Courses",     icon: FiBookOpen, learnerOnly: true  },
  { id: 3,  label: "My Lists",        icon: FiList,     learnerOnly: true  },
  { id: 4,  label: "Wishlist",        icon: FiHeart,    learnerOnly: true  },
  { id: 6,  label: "Archived",        icon: FiArchive,  learnerOnly: true  },
];


const SidebarProfile: FC<Props> = ({
  user,
  active,
  setActive,
  avatar,
  logOutHandler,
}) => {
  const avatarSrc = user?.avatar?.url || avatar || avatarDefault;
  // Collapsed (icon rail) by default; expands to show labels on toggle.
  const [isCollapsed, setIsCollapsed] = useState(true);
  const isLearner = user?.role === "learner";
  const visibleNavItems = navItems.filter((item) => !item.learnerOnly || isLearner);

  const navItemClass = (isActive: boolean) =>
    `flex items-center rounded-xl cursor-pointer transition-all duration-200 group border ${
      isCollapsed ? "w-10 h-10 justify-center" : "w-full h-10 px-3 gap-3"
    } ${
      isActive
        ? "bg-brand-sage/10 border-brand-sage/25"
        : "border-transparent hover:bg-gray-50"
    }`;

  return (
    <aside
      className={`h-full flex flex-col font-sans select-none bg-white border-r border-gray-100 transition-all duration-300 ${
        isCollapsed ? "w-16" : "w-56"
      }`}
    >

      {/* ── Brand + Collapse Toggle ── */}
      <div className="flex items-center justify-between py-4 px-3 border-b border-gray-100">
        <Link
          href="/"
          title="Go to home page"
          aria-label="Go to home page"
          className={`text-brand-sage font-extrabold tracking-tight hover:text-[#7a8271] transition-colors ${
            isCollapsed ? "text-2xl mx-auto" : "text-xl"
          }`}
        >
          {isCollapsed ? "LN" : "LearnNexus"}
        </Link>
        {!isCollapsed && (
          <button
            onClick={() => setIsCollapsed(true)}
            title="Collapse sidebar"
            aria-label="Collapse sidebar"
            className="text-gray-400 hover:text-black p-1 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <FiChevronLeft size={16} />
          </button>
        )}
      </div>
      {isCollapsed && (
        <button
          onClick={() => setIsCollapsed(false)}
          title="Expand sidebar"
          aria-label="Expand sidebar"
          className="flex items-center justify-center py-1.5 text-gray-400 hover:text-black hover:bg-gray-50 transition-colors cursor-pointer border-b border-gray-100"
        >
          <FiChevronRight size={14} />
        </button>
      )}

      {/* ── Navigation Items ── */}
      <nav
        className={`flex-1 flex flex-col pt-4 pb-2 gap-1 overflow-y-auto overflow-x-hidden ${
          isCollapsed ? "items-center" : "items-stretch px-2"
        }`}
      >

        {visibleNavItems.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => setActive(id)}
              title={label}
              aria-label={label}
              className={navItemClass(isActive)}
            >
              <Icon
                size={18}
                className={`flex-shrink-0 transition-colors ${
                  isActive ? "text-brand-sage" : "text-black"
                }`}
              />
              {!isCollapsed && (
                <span
                  className={`text-xs font-semibold truncate ${
                    isActive ? "text-brand-sage" : "text-black"
                  }`}
                >
                  {label}
                </span>
              )}
            </button>
          );
        })}

        {/* Admin Panel — a page navigation, not a dashboard tab, so it never
               keys off `active` (id 6 is the real "Archived" tab below;
               reusing it here used to make this link falsely light up
               whenever a learner opened Archived). */}
        {(user?.role === "admin" || user?.role === "educator") && (
          <Link
            href="/admin"
            title="Admin Panel"
            aria-label="Admin Panel"
            className={navItemClass(false)}
          >
            <MdAdminPanelSettings size={18} className="flex-shrink-0 text-black" />
            {!isCollapsed && (
              <span className="text-xs font-semibold truncate text-black">
                Admin Panel
              </span>
            )}
          </Link>
        )}

        {/* Divider */}
        <div className={`my-2 border-t border-gray-200 ${isCollapsed ? "w-6" : "w-full"}`} />

        {/* Logout */}
        <button
          onClick={() => logOutHandler()}
          title="Logout"
          aria-label="Logout"
          className={`flex items-center rounded-xl cursor-pointer transition-all duration-200 border border-transparent hover:bg-red-50 hover:border-red-100 group ${
            isCollapsed ? "w-10 h-10 justify-center" : "w-full h-10 px-3 gap-3"
          }`}
        >
          <AiOutlineLogout size={18} className="flex-shrink-0 text-black group-hover:text-red-500 transition-colors" />
          {!isCollapsed && (
            <span className="text-xs font-semibold text-black group-hover:text-red-500 transition-colors truncate">
              Logout
            </span>
          )}
        </button>

      </nav>

      {/* ── Avatar — pinned to bottom ── */}
      <div
        className={`flex items-center py-4 border-t border-gray-100 ${
          isCollapsed ? "justify-center" : "px-3 gap-2.5"
        }`}
      >
        <button
          onClick={() => setActive(1)}
          title={user?.name || "Profile"}
          aria-label="My Profile"
          className="relative group flex-shrink-0"
        >
          <Image
            src={avatarSrc}
            alt="User Avatar"
            width={36}
            height={36}
            className="w-9 h-9 rounded-full object-cover ring-2 ring-brand-sage/40 group-hover:ring-brand-sage/70 transition-all duration-200"
          />
          {/* Online dot */}
          <span className="absolute bottom-0 right-0 w-2 h-2 bg-green-400 rounded-full ring-1 ring-white" />
        </button>
        {!isCollapsed && (
          <span className="text-xs font-bold text-black truncate">
            {user?.name || "Profile"}
          </span>
        )}
      </div>

    </aside>
  );
};

export default SidebarProfile;
