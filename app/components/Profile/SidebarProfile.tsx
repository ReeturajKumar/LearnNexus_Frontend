/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from "next/image";
import React, { FC } from "react";
import avatarDefault from "../../../public/assets/avatar.webp";
import { RiLockPasswordLine } from "react-icons/ri";
import { SiCoursera } from "react-icons/si";
import { AiOutlineLogout } from "react-icons/ai";
import { MdAdminPanelSettings } from "react-icons/md";
import Link from "next/link";

type Props = {
  user: any;
  active: number;
  avatar: string | null;
  setActive: (active: number) => void;
  logOutHandler: any;
};

const SidebarProfile: FC<Props> = ({
  user,
  active,
  setActive,
  avatar,
  logOutHandler,
}) => {
  return (
    <div className="w-full font-sans space-y-1">
      <div
        className={`w-full flex items-center px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 ${
          active === 1 ? "bg-[#8f9785] text-white font-bold" : "bg-transparent text-black hover:bg-gray-100"
        }`}
        onClick={() => setActive(1)}
      >
        <Image
          src={
            user.avatar || avatar ? user.avatar.url || avatar : avatarDefault
          }
          alt="Avatar"
          width={30}
          height={30}
          className="rounded-full w-[30px] h-[30px] object-cover ring-2 ring-gray-300"
        />
        <h5 className={`pl-4 800px:block font-sans text-sm font-semibold ${active === 1 ? "text-white font-bold" : "text-black"}`}>My Profile</h5>
      </div>

      <div
        className={`w-full flex items-center px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 ${
          active === 2 ? "bg-[#8f9785] text-white font-bold" : "bg-transparent text-black hover:bg-gray-100"
        }`}
        onClick={() => setActive(2)}
      >
        <RiLockPasswordLine
          size={22}
          className={`${active === 2 ? "text-white" : "text-black"}`}
        />
        <h5 className={`pl-4 800px:block font-sans text-sm font-semibold ${active === 2 ? "text-white font-bold" : "text-black"}`}>Change Password</h5>
      </div>

      <div
        className={`w-full flex items-center px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 ${
          active === 3 ? "bg-[#8f9785] text-white font-bold" : "bg-transparent text-black hover:bg-gray-100"
        }`}
        onClick={() => setActive(3)}
      >
        <SiCoursera
          size={22}
          className={`${active === 3 ? "text-white" : "text-black"}`}
        />
        <h5 className={`pl-4 800px:block font-sans text-sm font-semibold ${active === 3 ? "text-white font-bold" : "text-black"}`}>Enrolled Courses</h5>
      </div>

      {
        user.role === "admin" && (
          <Link
            className={`w-full flex items-center px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 ${
              active === 6 ? "bg-[#8f9785] text-white font-bold" : "bg-transparent text-black hover:bg-gray-100"
            }`}
           href={`/admin`}
          >
            <MdAdminPanelSettings
              size={22}
              className={`${active === 6 ? "text-white" : "text-black"}`}
            />
            <h5 className={`pl-4 800px:block font-sans text-sm font-semibold ${active === 6 ? "text-white font-bold" : "text-black"}`}>Admin Panel</h5>
          </Link>
        )
      }

      <div
        className={`w-full flex items-center px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 ${
          active === 4 ? "bg-[#8f9785] text-white font-bold" : "bg-transparent text-black hover:bg-gray-100"
        }`}
        onClick={() => logOutHandler()}
      >
        <AiOutlineLogout
          size={22}
          className={`${active === 4 ? "text-white" : "text-black"}`}
        />
        <h5 className={`pl-4 800px:block font-sans text-sm font-semibold ${active === 4 ? "text-white font-bold" : "text-black"}`}>Logout</h5>
      </div>
    </div>
  );
};

export default SidebarProfile;
