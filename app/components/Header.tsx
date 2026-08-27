/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Link from "next/link";
import React, { FC, useEffect, useState } from "react";
import NavItem from "../components/NavItem";
import { HiOutlineUserCircle } from "react-icons/hi";
import { FiSearch, FiX, FiHome, FiBookOpen, FiInfo, FiShield } from "react-icons/fi";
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

          {/* Left: Brand Logo & Title */}
          <div className="flex items-center">
            <Link href="/" className="text-xl sm:text-2xl font-extrabold tracking-tight text-black hover:text-brand-sage transition duration-200 select-none">
              LearnNexus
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

            {/* Desktop User authenticated avatar OR Profile user icon */}
            <div className="hidden min-[768px]:flex items-center">
              {user ? (
                <Link href={"/profile"}>
                  <Image
                    src={user.avatar ? user.avatar.url : avatar}
                    alt="User avatar"
                    width={30}
                    height={30}
                    className={`cursor-pointer rounded-full w-[30px] h-[30px] object-cover ring-2 transition duration-200 ${activeItem === 5 ? "ring-brand-sage" : "ring-transparent hover:ring-brand-sage"}`}
                  />
                </Link>
              ) : (
                <HiOutlineUserCircle
                  size={26}
                  className="cursor-pointer text-black hover:text-brand-sage transition duration-200"
                  onClick={() => {
                    setRoute("Login");
                    setOpen(true);
                  }}
                />
              )}
            </div>

            {/* Mobile Specific Controls (<768px) */}
            <div className="min-[768px]:hidden flex items-center gap-2 sm:gap-3">
              {user ? (
                <Link href={"/profile"}>
                  <Image
                    src={user.avatar ? user.avatar.url : avatar}
                    alt="User"
                    width={30}
                    height={30}
                    className="cursor-pointer rounded-full w-[30px] h-[30px] object-cover ring-1 ring-gray-300"
                  />
                </Link>
              ) : (
                <HiOutlineUserCircle
                  size={25}
                  className="cursor-pointer text-black hover:text-brand-sage transition duration-200"
                  onClick={() => {
                    setRoute("Login");
                    setOpen(true);
                  }}
                />
              )}
              <button
                onClick={() => {
                  const chatBtn = document.querySelector(".chat-button") as HTMLElement;
                  if (chatBtn) chatBtn.click();
                }}
                className="p-1 rounded-full hover:bg-gray-100 transition duration-200 flex items-center justify-center"
                aria-label="Open Chatbot"
              >
                <Image
                  src="/assets/nexgenie.png"
                  alt="Chatbot"
                  width={26}
                  height={26}
                  className="w-6 h-6 object-contain"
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
                <Link href="/" className="text-2xl font-extrabold text-black select-none" onClick={() => setOpenSideBar(false)}>
                  LearnNexus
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
              {user ? (
                <div className="flex items-center gap-3">
                  <Link href="/profile" onClick={() => setOpenSideBar(false)} className="flex items-center gap-3 w-full p-3 rounded-2xl bg-gray-50 hover:bg-gray-100 transition duration-200">
                    <Image
                      src={user.avatar ? user.avatar.url : avatar}
                      alt="User avatar"
                      width={48}
                      height={48}
                      className="rounded-full w-[48px] h-[48px] object-cover ring-2 ring-brand-sage"
                    />
                    <div className="flex flex-col min-w-0">
                      <span className="text-base font-semibold text-black truncate max-w-[200px]">
                        {user.name}
                      </span>
                      <span className="text-xs text-brand-sage font-semibold">View Profile</span>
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
                  className="w-full bg-black hover:bg-brand-sage text-white transition duration-200 py-3.5 rounded-2xl font-bold text-base shadow-md"
                >
                  Sign In
                </button>
              )}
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
    </>
  );
};

export default Header;
