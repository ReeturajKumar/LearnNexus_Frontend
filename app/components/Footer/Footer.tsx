"use client";
import Link from "next/link";
import React from "react";
import { FiArrowUpRight } from "react-icons/fi";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-white text-black font-sans border-t border-gray-200 select-none">
      
      {/* SECTION 1: Top Callout Banner - Empowering Learners & Instructors */}
      <div className="w-full border-b border-gray-100 py-4 sm:py-5 bg-gray-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <div className="space-y-1">
            <h3 className="text-sm sm:text-base font-bold text-black tracking-tight leading-snug">
              Accelerate your tech career with <span className="text-brand-sage">LearnNexus</span>
            </h3>
            <p className="text-xs text-gray-500 font-medium leading-normal">
              Explore top-rated courses, master in-demand industry skills, and build real-world portfolio projects.
            </p>
          </div>
          <Link
            href="/courses"
            className="w-full sm:w-auto shrink-0 bg-brand-sage hover:bg-sage-hover text-white font-bold px-4 py-2 rounded-xl text-xs transition-all duration-300 flex items-center justify-center gap-1.5 shadow-xs"
          >
            Explore All Courses
            <FiArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* SECTION 2: Enterprise & Community Trust Row */}
      <div className="w-full border-b border-gray-100 py-3 sm:py-4 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-2.5 sm:gap-4">
          <p className="text-xs font-bold text-black leading-tight">
            Expanding skill partnerships with leading global tech organizations.
          </p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-7 opacity-75 pt-0.5 sm:pt-0">
            <span className="text-[11px] font-black tracking-widest text-gray-500 font-mono">NASDAQ</span>
            <span className="text-[11px] font-black tracking-wider text-gray-500">VOLKSWAGEN</span>
            <span className="text-[11px] font-black tracking-widest text-gray-500">NetApp</span>
            <span className="text-[11px] font-black tracking-wider text-gray-500">eventbrite</span>
            <span className="text-[11px] font-black tracking-widest text-gray-500">box</span>
          </div>
        </div>
      </div>

      {/* SECTION 3: Essential Student Learning & Career Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9 bg-white">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
          
          {/* Column 1: Learn & Skill Up */}
          <div className="space-y-2">
            <h5 className="text-xs sm:text-sm font-bold text-black tracking-wide">Enhance Skills</h5>
            <ul className="space-y-1.5 text-xs text-gray-500 font-medium leading-normal">
              <li><Link href="/courses" className="hover:text-brand-sage transition duration-200">Web &amp; Full Stack</Link></li>
              <li><Link href="/courses" className="hover:text-brand-sage transition duration-200">Data Science &amp; AI</Link></li>
              <li><Link href="/courses" className="hover:text-brand-sage transition duration-200">Cloud &amp; DevOps</Link></li>
              <li><Link href="/courses" className="hover:text-brand-sage transition duration-200">Cybersecurity &amp; IT</Link></li>
              <li><Link href="/courses" className="hover:text-brand-sage transition duration-200">Mobile App Dev</Link></li>
            </ul>
          </div>

          {/* Column 2: Career & Certifications */}
          <div className="space-y-2">
            <h5 className="text-xs sm:text-sm font-bold text-black tracking-wide">Career Growth</h5>
            <ul className="space-y-1.5 text-xs text-gray-500 font-medium leading-normal">
              <li><Link href="/profile" className="hover:text-brand-sage transition duration-200">Verified Certificates</Link></li>
              <li><Link href="/courses" className="hover:text-brand-sage transition duration-200">Real-World Projects</Link></li>
              <li><Link href="https://hiretrack.vercel.app/" className="hover:text-brand-sage transition duration-200">HireTrack Jobs</Link></li>
              <li><Link href="https://hiretrack.vercel.app/" className="hover:text-brand-sage transition duration-200">Resume &amp; Prep</Link></li>
              <li><Link href="/courses" className="text-brand-sage font-semibold hover:underline">Career Accelerators</Link></li>
            </ul>
          </div>

          {/* Column 3: Student Support & Community */}
          <div className="space-y-2">
            <h5 className="text-xs sm:text-sm font-bold text-black tracking-wide">Student Support</h5>
            <ul className="space-y-1.5 text-xs text-gray-500 font-medium leading-normal">
              <li><Link href="/profile" className="hover:text-brand-sage transition duration-200">Student Dashboard</Link></li>
              <li><Link href="/faq" className="hover:text-brand-sage transition duration-200">Help &amp; Knowledge</Link></li>
              <li><Link href="/faq" className="hover:text-brand-sage transition duration-200">Community Forum</Link></li>
              <li><Link href="/contact" className="hover:text-brand-sage transition duration-200">Mentor Assistance</Link></li>
            </ul>
          </div>

          {/* Column 4: Platform & Legal */}
          <div className="space-y-2">
            <h5 className="text-xs sm:text-sm font-bold text-black tracking-wide">About &amp; Policies</h5>
            <ul className="space-y-1.5 text-xs text-gray-500 font-medium leading-normal">
              <li><Link href="/about" className="hover:text-brand-sage transition duration-200">About LearnNexus</Link></li>
              <li><Link href="https://hiretrack.vercel.app/" className="hover:text-brand-sage transition duration-200">Teach on LearnNexus</Link></li>
              <li><Link href="/policy" className="hover:text-brand-sage transition duration-200">Privacy Policy</Link></li>
              <li><Link href="/policy" className="hover:text-brand-sage transition duration-200">Terms of Service</Link></li>
            </ul>
          </div>

        </div>
      </div>

      {/* SECTION 4: Bottom Copyright Bar */}
      <div className="w-full bg-gray-50 py-3.5 sm:py-4 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4 text-center sm:text-left">
          
          {/* Brand Logo & Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2.5">
            <Link href="/" className="text-sm font-black tracking-tight text-black hover:text-brand-sage transition duration-200">
              LearnNexus
            </Link>
            <span className="text-xs text-gray-400">&copy; {currentYear} LearnNexus, Inc. All rights reserved.</span>
          </div>

          {/* Policy Links */}
          <div className="flex items-center gap-3 text-xs text-gray-400 font-medium">
            <Link href="/policy" className="hover:text-brand-sage transition duration-200">Cookie Settings</Link>
            <span>&bull;</span>
            <Link href="/policy" className="hover:text-brand-sage transition duration-200">Security</Link>
            <span>&bull;</span>
            <Link href="/policy" className="hover:text-brand-sage transition duration-200">Privacy Policy</Link>
          </div>

        </div>
      </div>

    </footer>
  );
};

export default Footer;
