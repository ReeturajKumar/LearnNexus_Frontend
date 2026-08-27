/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Image from "next/image";
import React, { FC } from "react";
import avatarDefault from "../../../public/assets/avatar.webp";
import { AiOutlineLogout } from "react-icons/ai";
import { MdAdminPanelSettings } from "react-icons/md";
import { FiUser, FiBookOpen, FiList, FiHeart, FiAward, FiArchive, FiZap } from "react-icons/fi";
import Link from "next/link";

type Props = {
  user: any;
  active: number;
  avatar: string | null;
  setActive: (active: number) => void;
  logOutHandler: any;
};

const navItems = [
  { id: 1,  label: "My Profile",      icon: FiUser     },
  { id: 2,  label: "All Courses",     icon: FiBookOpen },
  { id: 3,  label: "My Lists",        icon: FiList     },
  { id: 4,  label: "Wishlist",        icon: FiHeart    },
  { id: 5,  label: "Certifications",  icon: FiAward    },
  { id: 6,  label: "Archived",        icon: FiArchive  },
  { id: 7,  label: "Learning Tools",  icon: FiZap      },
];


const SidebarProfile: FC<Props> = ({
  user,
  active,
  setActive,
  avatar,
  logOutHandler,
}) => {
  const avatarSrc = user?.avatar?.url || avatar || avatarDefault;

  return (
    <aside className="w-full h-full flex flex-col font-sans select-none bg-white border-r border-gray-100">

      {/* ── Brand Icon at top ── */}
      <div className="flex items-center justify-center py-5 border-b border-gray-100">
        <span className="text-brand-sage text-2xl font-extrabold tracking-tight">LN</span>
      </div>

      {/* ── Navigation Items — icons only ── */}
      <nav className="flex-1 flex flex-col items-center pt-4 pb-2 gap-1 overflow-y-auto">

        {navItems.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => setActive(id)}
              title={label}
              aria-label={label}
              className={`w-10 h-10 flex items-center justify-center rounded-xl cursor-pointer transition-all duration-200 group
                ${
                  isActive
                    ? "bg-brand-sage/10 border border-brand-sage/25"
                    : "border border-transparent hover:bg-gray-50"
                }`}
            >
              <Icon
                size={18}
                className={`transition-colors ${
                  isActive ? "text-brand-sage" : "text-black"
                }`}
              />
            </button>
          );
        })}

        {/* Admin Panel — only for admins */}
        {user?.role === "admin" && (
          <Link
            href="/admin"
            title="Admin Panel"
            aria-label="Admin Panel"
            className={`w-10 h-10 flex items-center justify-center rounded-xl cursor-pointer transition-all duration-200 group border
              ${
                active === 6
                  ? "bg-brand-sage/10 border-brand-sage/25"
                  : "border-transparent hover:bg-gray-50"
              }`}
          >
            <MdAdminPanelSettings
              size={18}
              className={`${
                active === 6 ? "text-brand-sage" : "text-black"
              }`}
            />
          </Link>
        )}

        {/* Divider */}
        <div className="w-6 my-2 border-t border-gray-200" />

        {/* Logout */}
        <button
          onClick={() => logOutHandler()}
          title="Logout"
          aria-label="Logout"
          className="w-10 h-10 flex items-center justify-center rounded-xl cursor-pointer transition-all duration-200 border border-transparent hover:bg-red-50 hover:border-red-100 group"
        >
          <AiOutlineLogout size={18} className="text-black group-hover:text-red-500 transition-colors" />
        </button>

      </nav>

      {/* ── Avatar only — pinned to bottom ── */}
      <div className="flex items-center justify-center py-4 border-t border-gray-100">
        <button
          onClick={() => setActive(1)}
          title={user?.name || "Profile"}
          aria-label="My Profile"
          className="relative group"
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
      </div>

    </aside>
  );
};

export default SidebarProfile;
