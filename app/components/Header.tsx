/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Link from "next/link";
import React, { FC, useEffect, useState } from "react";
import NavItem from "../components/NavItem";
import { HiOutlineMenuAlt3, HiOutlineUserCircle } from "react-icons/hi";
import { FiSearch, FiX } from "react-icons/fi";
import CustomeModal from "../components/CustomModal";
import Login from "../components/Auth/Login";
import SignUp from "../components/Auth/SignUp";
import Verification from "../components/Auth/Verification";
import { useSelector } from "react-redux";
import Image from "next/image";
import avatar from "../../public/assets/avatar.webp";
import { useSession } from "next-auth/react";
import { useLogOutQuery, useSocialAuthMutation } from "@/redux/features/auth/authApi";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

type Props = {
  open: boolean;
  setOpen: (open: boolean) => void;
  activeItem: number;
  route: string;
  setRoute: (route: string) => void;
};

const Header: FC<Props> = ({ activeItem, setOpen, route, open, setRoute }) => {
  const [active, setActive] = useState(false);
  const [openSideBar, setOpenSideBar] = useState(false);
  const [search, setSearch] = useState("");
  const [searchExpanded, setSearchExpanded] = useState(false);
  const { user } = useSelector((state: any) => state.auth);
  const { data } = useSession();
  const [socialAuth, { isSuccess, error }] = useSocialAuthMutation();
  const [logOut, setLogOut] = useState(false);
  const [prevSession, setPrevSession] = useState(data);
  const currentYear = new Date().getFullYear();
  const router = useRouter();

  useLogOutQuery(undefined, {
    skip: !logOut,
  });

  useEffect(() => {
    if (!user && data) {
      socialAuth({
        email: data?.user?.email,
        name: data?.user?.name,
        avatar: data?.user?.image,
      });
    }

    if (data === null && isSuccess) {
      toast.success("Login successful!");
      setOpen(false);
    }

    if (error && "data" in error) {
      const errorData = error as any;
      toast.error(errorData.data.message);
    }

    // Only log out if session was previously present but now is null
    if (prevSession && data === null) {
      setLogOut(true);
    }

    setPrevSession(data);
  }, [user, data, prevSession, isSuccess, error, socialAuth, setOpen]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setActive(true);
      } else {
        setActive(false);
      }
    };

    if (typeof window !== "undefined") {
      window.addEventListener("scroll", handleScroll);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleClose = (e: any) => {
    if (e.target.id === "screen") {
      setOpenSideBar(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/courses?title=${encodeURIComponent(search.trim())}`);
      setSearchExpanded(false);
    }
  };

  return (
    <div
      className={`w-full fixed top-0 left-0 z-50 transition-all duration-300 ${
        active
          ? "bg-gray-900/90 backdrop-blur-md"
          : "bg-gray-900"
      }`}
    >
      <div className="w-full h-[60px] flex items-center justify-between px-6 md:px-12 lg:px-16">

        {/* Left: Brand Logo & Title */}
        <div className="flex items-center">
          <Link href="/" className="text-2xl font-bold font-josefin text-white hover:opacity-90 transition duration-200">
            LearnNexus
          </Link>
        </div>

        {/* Center: Desktop Navigation */}
        <div className="hidden md:flex items-center justify-center flex-1 mx-4">
          <NavItem activeItem={activeItem} isMobile={false} />
        </div>

        {/* Right: Actions (Search, Theme switcher, User Profile/Auth Button) */}
        <div className="flex items-center gap-4">
          
          {/* Animated Expanding Search Button (Desktop) */}
          <div className="hidden sm:block">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <div
                className={`flex items-center transition-all duration-300 ease-in-out ${
                  searchExpanded
                    ? "w-[200px] md:w-[240px] px-3.5 py-2 bg-gray-800 rounded-full border border-gray-700"
                    : "w-10 h-10 justify-center bg-gray-800 hover:bg-gray-700 rounded-full"
                } cursor-pointer`}
              >
                <FiSearch
                  size={18}
                  className="text-gray-300 flex-shrink-0"
                  onClick={() => {
                    if (!searchExpanded) {
                      setSearchExpanded(true);
                    }
                  }}
                />
                {searchExpanded && (
                  <input
                    type="text"
                    placeholder="Search courses..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="ml-2 w-full bg-transparent text-[14px] text-white outline-none border-none placeholder-gray-500"
                    autoFocus
                    onBlur={() => {
                      if (!search) {
                        setSearchExpanded(false);
                      }
                    }}
                  />
                )}
                {searchExpanded && search && (
                  <FiX
                    size={14}
                    className="text-gray-400 hover:text-gray-200 ml-1 cursor-pointer flex-shrink-0"
                    onClick={() => {
                      setSearch("");
                      setSearchExpanded(false);
                    }}
                  />
                )}
              </div>
            </form>
          </div>

          {/* User authenticated avatar OR Profile user icon (HiOutlineUserCircle) */}
          <div className="hidden md:block">
            {user ? (
              <Link href={"/profile"}>
                <Image
                  src={user.avatar ? user.avatar.url : avatar}
                  alt="User avatar"
                  width={30}
                  height={30}
                  className="cursor-pointer rounded-full w-[30px] h-[30px] object-cover ring-2 ring-transparent hover:ring-cyan-500 transition duration-200"
                  style={{ border: activeItem === 5 ? "2px solid #37a39a" : "none" }}
                />
              </Link>
            ) : (
              <HiOutlineUserCircle
                size={25}
                className="cursor-pointer text-white hover:opacity-80 transition duration-200"
                onClick={() => {
                  setRoute("Login");
                  setOpen(true);
                }}
              />
            )}
          </div>

          {/* Mobile Specific Controls */}
          <div className="md:hidden flex items-center gap-3">
            {user ? (
              <Link href={"/profile"}>
                <Image
                  src={user.avatar ? user.avatar.url : avatar}
                  alt="User"
                  width={32}
                  height={32}
                  className="cursor-pointer rounded-full w-[32px] h-[32px] object-cover ring-1 ring-gray-700"
                />
              </Link>
            ) : (
              <HiOutlineUserCircle
                size={25}
                className="cursor-pointer text-white hover:opacity-80 transition duration-200"
                onClick={() => {
                  setRoute("Login");
                  setOpen(true);
                }}
              />
            )}
            <HiOutlineMenuAlt3
              size={25}
              className="cursor-pointer text-white hover:opacity-80 transition duration-200"
              onClick={() => setOpenSideBar(true)}
            />
          </div>

        </div>
      </div>

      {/* Modern sliding sidebar drawer */}
      {openSideBar && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
          onClick={handleClose}
          id="screen"
        >
          <div className="w-[80%] max-w-[320px] h-full bg-gray-900 fixed top-0 right-0 p-6 shadow-2xl flex flex-col justify-between transition-transform duration-300 border-l border-gray-800">
            <div>
              {/* Sidebar Header */}
              <div className="flex items-center justify-between pb-6 border-b border-gray-850">
                <Link href="/" className="text-xl font-bold font-josefin text-white" onClick={() => setOpenSideBar(false)}>
                  LearnNexus
                </Link>
                <button
                  onClick={() => setOpenSideBar(false)}
                  className="p-1.5 rounded-full bg-gray-850 text-gray-300 hover:bg-gray-800 transition duration-200"
                >
                  <FiX size={18} />
                </button>
              </div>

              {/* Mobile Search input inside drawer */}
              <div className="mt-6 px-1">
                <form onSubmit={handleSearchSubmit} className="flex items-center bg-gray-800 px-3.5 py-2.5 rounded-xl border border-gray-700">
                  <FiSearch size={18} className="text-gray-400 mr-2 flex-shrink-0" />
                  <input
                    type="text"
                    placeholder="Search courses..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-transparent text-sm text-white outline-none placeholder-gray-400"
                  />
                </form>
              </div>

              {/* Mobile Navigation Links */}
              <div className="mt-4">
                <NavItem activeItem={activeItem} isMobile={true} />
              </div>
            </div>

            {/* Sidebar Bottom Profile/Sign In Button */}
            <div className="pt-6 border-t border-gray-800">
              {user ? (
                <div className="flex items-center gap-3">
                  <Link href="/profile" onClick={() => setOpenSideBar(false)} className="flex items-center gap-3 w-full">
                    <Image
                      src={user.avatar ? user.avatar.url : avatar}
                      alt="User avatar"
                      width={42}
                      height={42}
                      className="rounded-full w-[42px] h-[42px] object-cover ring-2 ring-gray-800"
                    />
                    <div className="flex flex-col min-w-0">
                      <span className="text-sm font-semibold text-white truncate max-w-[150px]">
                        {user.name}
                      </span>
                      <span className="text-xs text-gray-400">View Profile</span>
                    </div>
                  </Link>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setOpenSideBar(false);
                    setRoute("Login");
                    setOpen(true);
                  }}
                  className="w-full bg-white text-black hover:bg-gray-150 transition duration-200 py-3 rounded-xl font-medium text-sm font-poppins shadow-sm"
                >
                  Sign In
                </button>
              )}
              <p className="text-center text-xs text-gray-500 mt-6">&copy; {currentYear} LearnNexus.</p>
            </div>
          </div>
        </div>
      )}

      {/* Modals for Auth */}
      {route === "Login" && open && (
        <CustomeModal open={open} setOpen={setOpen} setRoute={setRoute} activeItem={activeItem} component={Login} />
      )}

      {route === "Sign-up" && open && (
        <CustomeModal open={open} setOpen={setOpen} setRoute={setRoute} activeItem={activeItem} component={SignUp} />
      )}

      {route === "Verification" && open && (
        <CustomeModal open={open} setOpen={setOpen} setRoute={setRoute} activeItem={activeItem} component={Verification} />
      )}
    </div>
  );
};

export default Header;
