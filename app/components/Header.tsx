/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Link from "next/link";
import React, { FC, useEffect, useState } from "react";
import NavItem from "../components/NavItem";
import { HiOutlineUserCircle } from "react-icons/hi";
import { FiSearch, FiX, FiHome, FiBookOpen, FiInfo, FiShield } from "react-icons/fi";
import Image from "next/image";
import avatar from "../../public/assets/avatar.webp";
import logo from "@/app/logo.png";
import { Show, SignInButton, useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useGetMeQuery } from "@/redux/features/user/userApi";

type Props = {
  open: boolean;
  setOpen: (open: boolean) => void;
  activeItem: number;
  route: string;
  setRoute: (route: string) => void;
};

const Header: FC<Props> = ({ activeItem }) => {
  const [active, setActive] = useState(false);
  const [openSideBar, setOpenSideBar] = useState(false);
  const [search, setSearch] = useState("");
  const [searchExpanded, setSearchExpanded] = useState(false);
  const currentYear = new Date().getFullYear();
  const router = useRouter();
  const { user, isLoaded, isSignedIn } = useUser();
  // Our own profile record is the source of truth for avatar/name once it
  // exists (that's what the profile page edits), so prefer it here too —
  // otherwise avatar/name changes never show up in the nav. Clerk's own
  // user object is just the fallback until this loads.
  const { data: meData } = useGetMeQuery(undefined, { skip: !isLoaded || !isSignedIn });
  const profileAvatar = meData?.user?.avatar?.url || user?.imageUrl;
  const profileName = meData?.user?.name || user?.fullName || user?.username;
  // Admins have no use for the learner profile dashboard behind this icon
  // (see Profile.tsx/SidebarProfile.tsx) -- send them straight to the Admin
  // Panel instead. Educators still land on /profile, same as learners.
  const profileHref = meData?.user?.role === "admin" ? "/admin" : "/profile";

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

  useEffect(() => {
    if (openSideBar) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [openSideBar]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/courses?title=${encodeURIComponent(search.trim())}`);
      setSearchExpanded(false);
    }
  };

  return (
    <>
      <div
        className={`w-full fixed top-0 left-0 z-50 transition-all duration-300 ${
          active
            ? "bg-white/95 backdrop-blur-md border-b border-gray-100"
            : "bg-white text-black border-none shadow-none"
        }`}
      >
        <div className="w-full max-w-7xl mx-auto h-[60px] flex items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* Left: Brand Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center select-none">
              <Image
                src={logo}
                alt="LearnNexus"
                width={95}
                height={24}
                priority
                className="h-5 sm:h-6 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Center: Desktop Navigation */}
          <div className="hidden min-[768px]:flex items-center justify-center flex-1 mx-2 lg:mx-6">
            <NavItem activeItem={activeItem} isMobile={false} isHeaderActive={true} />
          </div>

          {/* Right: Actions (Search, User Profile/Auth Button) */}
          <div className="flex items-center gap-2 sm:gap-4">

            {/* Animated Expanding Search Button (Desktop & Tablet) */}
            <div className="hidden sm:block">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                <div
                  className={`flex items-center transition-all duration-300 ease-in-out ${
                    searchExpanded
                      ? "w-[160px] sm:w-[200px] md:w-[240px] px-3 py-1.5 bg-white rounded-full border border-gray-300 shadow-sm"
                      : "w-9 h-9 sm:w-10 sm:h-10 justify-center bg-white border border-gray-200 hover:bg-gray-100 rounded-full"
                  } cursor-pointer`}
                >
                  <FiSearch
                    size={17}
                    className="text-black flex-shrink-0"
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
                      className="ml-2 w-full bg-transparent text-[13px] sm:text-[14px] text-black outline-none border-none placeholder-gray-500"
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
                      className="text-gray-500 hover:text-black ml-1 cursor-pointer flex-shrink-0"
                      onClick={() => {
                        setSearch("");
                        setSearchExpanded(false);
                      }}
                    />
                  )}
                </div>
              </form>
            </div>

            {/* Desktop Auth Controls (Clerk) */}
            <div className="hidden min-[768px]:flex items-center gap-3">
              <Show when="signed-out">
                <SignInButton mode="modal">
                  <button className="text-sm font-bold text-white bg-[#8f9785] hover:bg-[#7a8271] px-4 py-1.5 rounded-full transition duration-200 cursor-pointer">
                    Sign In
                  </button>
                </SignInButton>
              </Show>
              <Show when="signed-in">
                <Link href={profileHref} aria-label="Go to profile">
                  <Image
                    src={profileAvatar || avatar}
                    alt="Profile"
                    width={30}
                    height={30}
                    className={`cursor-pointer rounded-full w-[30px] h-[30px] object-cover ring-2 transition duration-200 ${activeItem === 5 ? "ring-brand-sage" : "ring-transparent hover:ring-brand-sage"}`}
                  />
                </Link>
              </Show>
            </div>

            {/* Mobile Specific Controls (<768px) */}
            <div className="min-[768px]:hidden flex items-center gap-2 sm:gap-3">
              <Show when="signed-out">
                <SignInButton mode="modal">
                  <HiOutlineUserCircle
                    size={25}
                    className="cursor-pointer text-black hover:text-brand-sage transition duration-200"
                  />
                </SignInButton>
              </Show>
              <Show when="signed-in">
                <Link href={profileHref} aria-label="Go to profile">
                  <Image
                    src={profileAvatar || avatar}
                    alt="Profile"
                    width={30}
                    height={30}
                    className="cursor-pointer rounded-full w-[30px] h-[30px] object-cover ring-1 ring-gray-300"
                  />
                </Link>
              </Show>
              <button
                onClick={() => {
                  const chatBtn = document.querySelector(".chat-button") as HTMLElement;
                  if (chatBtn) chatBtn.click();
                }}
                className="cursor-pointer rounded-full w-[30px] h-[30px] flex items-center justify-center overflow-hidden transition duration-200 hover:opacity-85 active:scale-95 shrink-0 ring-1 ring-gray-300"
                aria-label="Open Chatbot"
              >
                <Image
                  src="/assets/nexgenie.png"
                  alt="Chatbot"
                  width={30}
                  height={30}
                  className="w-[30px] h-[30px] rounded-full object-cover scale-110"
                />
              </button>
            </div>

          </div>
        </div>

        {/* Full Screen Mobile Navigation Overlay */}
        {openSideBar && (
          <div className="fixed inset-0 z-50 bg-white w-full h-full p-6 flex flex-col justify-between transition-all duration-300 overflow-y-auto">
            <div>
              {/* Top Bar: Logo & Close Button */}
              <div className="flex items-center justify-between pb-6 border-b border-gray-200">
                <Link href="/" className="flex items-center select-none" onClick={() => setOpenSideBar(false)}>
                  <Image
                    src={logo}
                    alt="LearnNexus"
                    width={90}
                    height={22}
                    className="h-5 w-auto object-contain"
                  />
                </Link>
                <button
                  onClick={() => setOpenSideBar(false)}
                  className="p-2 rounded-full bg-gray-100 text-black hover:bg-gray-200 transition duration-200"
                  aria-label="Close mobile menu"
                >
                  <FiX size={22} />
                </button>
              </div>

              {/* Mobile Navigation Links */}
              <div className="mt-6">
                <NavItem activeItem={activeItem} isMobile={true} />
              </div>
            </div>

            {/* Bottom Profile / Auth Action */}
            <div className="pt-6 border-t border-gray-200">
              <Show when="signed-out">
                <SignInButton mode="modal">
                  <button
                    onClick={() => setOpenSideBar(false)}
                    className="w-full bg-black hover:bg-brand-sage text-white transition duration-200 py-3.5 rounded-2xl font-bold text-base shadow-md"
                  >
                    Sign In
                  </button>
                </SignInButton>
              </Show>
              <Show when="signed-in">
                <Link
                  href={profileHref}
                  onClick={() => setOpenSideBar(false)}
                  className="flex items-center gap-3 w-full p-3 rounded-2xl bg-gray-50 hover:bg-gray-100 transition duration-200"
                >
                  <Image
                    src={profileAvatar || avatar}
                    alt="Profile"
                    width={48}
                    height={48}
                    className="rounded-full w-[48px] h-[48px] object-cover ring-2 ring-brand-sage"
                  />
                  <span className="text-base font-semibold text-black truncate max-w-[200px]">
                    {profileName || "My Account"}
                  </span>
                </Link>
              </Show>
              <p className="text-center text-xs text-gray-400 mt-6">&copy; {currentYear} LearnNexus.</p>
            </div>
          </div>
        )}
      </div>

      {/* Floating Bottom Mobile Capsule Menubar (<768px) - Independent Viewport Fixed Portal */}
      <div className="min-[768px]:hidden fixed bottom-4 left-1/2 -translate-x-1/2 !z-[99999] pointer-events-auto bg-black/95 backdrop-blur-md p-1.5 rounded-full shadow-2xl flex items-center gap-1.5 border border-white/10 select-none">

        {/* Home */}
        {activeItem === 0 ? (
          <Link
            href="/"
            className="bg-brand-sage text-white font-extrabold text-xs px-4 h-10 rounded-full flex items-center gap-1.5 shadow-md transition-all duration-300 active:scale-95"
          >
            <FiHome className="w-4 h-4" />
            <span>Home</span>
          </Link>
        ) : (
          <Link
            href="/"
            aria-label="Home"
            className="w-10 h-10 rounded-full bg-white text-black hover:bg-cream/80 flex items-center justify-center shadow-sm transition-all duration-300 active:scale-95"
          >
            <FiHome className="w-4 h-4 text-black" />
          </Link>
        )}

        {/* Courses */}
        {activeItem === 1 ? (
          <Link
            href="/courses"
            className="bg-brand-sage text-white font-extrabold text-xs px-4 h-10 rounded-full flex items-center gap-1.5 shadow-md transition-all duration-300 active:scale-95"
          >
            <FiBookOpen className="w-4 h-4" />
            <span>Courses</span>
          </Link>
        ) : (
          <Link
            href="/courses"
            aria-label="Courses"
            className="w-10 h-10 rounded-full bg-white text-black hover:bg-cream/80 flex items-center justify-center shadow-sm transition-all duration-300 active:scale-95"
          >
            <FiBookOpen className="w-4 h-4 text-black" />
          </Link>
        )}

        {/* About */}
        {activeItem === 2 ? (
          <Link
            href="/about"
            className="bg-brand-sage text-white font-extrabold text-xs px-4 h-10 rounded-full flex items-center gap-1.5 shadow-md transition-all duration-300 active:scale-95"
          >
            <FiInfo className="w-4 h-4" />
            <span>About</span>
          </Link>
        ) : (
          <Link
            href="/about"
            aria-label="About"
            className="w-10 h-10 rounded-full bg-white text-black hover:bg-cream/80 flex items-center justify-center shadow-sm transition-all duration-300 active:scale-95"
          >
            <FiInfo className="w-4 h-4 text-black" />
          </Link>
        )}

        {/* Policy */}
        {activeItem === 3 ? (
          <Link
            href="/policy"
            className="bg-brand-sage text-white font-extrabold text-xs px-4 h-10 rounded-full flex items-center gap-1.5 shadow-md transition-all duration-300 active:scale-95"
          >
            <FiShield className="w-4 h-4" />
            <span>Policy</span>
          </Link>
        ) : (
          <Link
            href="/policy"
            aria-label="Policy"
            className="w-10 h-10 rounded-full bg-white text-black hover:bg-cream/80 flex items-center justify-center shadow-sm transition-all duration-300 active:scale-95"
          >
            <FiShield className="w-4 h-4 text-black" />
          </Link>
        )}

      </div>
    </>
  );
};

export default Header;
