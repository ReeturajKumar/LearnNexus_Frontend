"use client";

import React from "react";
import {
  SiGoogle,
  SiMeta,
  SiApple,
  SiNvidia,
} from "react-icons/si";
import { FaAmazon } from "react-icons/fa";
import { FiGlobe, FiUsers, FiBookOpen, FiStar } from "react-icons/fi";

const AboutPartners: React.FC = () => {
  const universityPartners = [
    {
      name: "Illinois",
      logo: (
        <span className="font-extrabold tracking-tighter text-base sm:text-lg font-serif text-[#1E3865] flex items-center gap-0.5 whitespace-nowrap">
          <span className="text-[#E84A27] font-black text-lg sm:text-xl">I</span> ILLINOIS
        </span>
      ),
    },
    {
      name: "Duke University",
      logo: (
        <span className="font-serif font-bold text-sm sm:text-base text-[#001A57] tracking-tight leading-none text-center whitespace-nowrap">
          Duke <span className="text-[8px] uppercase tracking-widest block font-sans font-semibold text-gray-500">UNIVERSITY</span>
        </span>
      ),
    },
    {
      name: "University of Michigan",
      logo: (
        <div className="flex items-center gap-1.5 font-bold text-xs sm:text-sm text-[#00274C] whitespace-nowrap">
          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded bg-[#00274C] text-[#FFCB05] flex items-center justify-center font-black text-sm font-serif">
            M
          </span>
          <span className="font-serif font-bold text-[#00274C]">MICHIGAN</span>
        </div>
      ),
    },
    {
      name: "Penn",
      logo: (
        <div className="flex items-center gap-1 font-serif font-bold text-sm sm:text-base text-[#011F5B] whitespace-nowrap">
          <span className="w-4 h-4 rounded bg-[#990000] text-white flex items-center justify-center text-[8px] font-bold">Penn</span>
          <span>Penn</span>
        </div>
      ),
    },
    {
      name: "Stanford",
      logo: (
        <span className="font-serif font-extrabold text-base sm:text-lg text-[#8C1515] tracking-tight whitespace-nowrap">
          Stanford
        </span>
      ),
    },
    {
      name: "Harvard",
      logo: (
        <span className="font-serif font-extrabold text-base sm:text-lg text-[#A51C30] tracking-tight whitespace-nowrap">
          HARVARD
        </span>
      ),
    },
    {
      name: "MIT",
      logo: (
        <span className="font-mono font-black text-base sm:text-lg text-[#A31F34] tracking-widest whitespace-nowrap">
          M.I.T.
        </span>
      ),
    },
  ];

  const companyPartners = [
    {
      name: "Google",
      logo: (
        <div className="flex items-center gap-1.5 font-bold text-base sm:text-lg text-gray-800 whitespace-nowrap">
          <SiGoogle className="w-4 h-4 sm:w-5 sm:h-5 text-[#4285F4]" />
          <span className="tracking-tight font-sans">Google</span>
        </div>
      ),
    },
    {
      name: "Meta",
      logo: (
        <div className="flex items-center gap-1.5 font-bold text-base sm:text-lg text-[#0668E1] whitespace-nowrap">
          <SiMeta className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="tracking-tight font-sans text-gray-900">Meta</span>
        </div>
      ),
    },
    {
      name: "Microsoft",
      logo: (
        <div className="flex items-center gap-1.5 font-bold text-sm sm:text-base text-gray-800 whitespace-nowrap">
          <svg className="w-4 h-4 sm:w-4 sm:h-4 shrink-0" viewBox="0 0 23 23">
            <path fill="#f35325" d="M1 1h10v10H1z" />
            <path fill="#81bc06" d="M12 1h10v10H12z" />
            <path fill="#05a6f0" d="M1 12h10v10H1z" />
            <path fill="#ffba08" d="M12 12h10v12H12z" />
          </svg>
          <span className="tracking-tight font-sans">Microsoft</span>
        </div>
      ),
    },
    {
      name: "Amazon AWS",
      logo: (
        <div className="flex items-center gap-1.5 font-bold text-base sm:text-lg text-gray-900 whitespace-nowrap">
          <FaAmazon className="w-4 h-4 sm:w-5 sm:h-5 text-[#FF9900]" />
          <span className="tracking-tight font-sans">AWS</span>
        </div>
      ),
    },
    {
      name: "NVIDIA",
      logo: (
        <div className="flex items-center gap-1.5 font-extrabold text-xs sm:text-sm text-[#76B900] tracking-wider whitespace-nowrap">
          <SiNvidia className="w-4 h-4 sm:w-5 sm:h-5 text-[#76B900]" />
          <span className="font-sans text-black">NVIDIA</span>
        </div>
      ),
    },
    {
      name: "Apple",
      logo: (
        <div className="flex items-center gap-1 font-bold text-sm sm:text-base text-black whitespace-nowrap">
          <SiApple className="w-4 h-4 sm:w-5 sm:h-5 text-black" />
          <span className="font-sans">Apple</span>
        </div>
      ),
    },
    {
      name: "IBM",
      logo: (
        <div className="flex items-center font-black text-lg sm:text-xl text-[#052FAD] tracking-widest font-mono whitespace-nowrap">
          <span className="border-y-2 border-[#052FAD] px-1 py-0.5 leading-none">IBM</span>
        </div>
      ),
    },
  ];

  const metrics = [
    {
      icon: FiUsers,
      value: "50,000+",
      label: "Active Learners",
      subText: "Developers worldwide",
    },
    {
      icon: FiBookOpen,
      value: "100+",
      label: "Hands-on Courses",
      subText: "Projects & roadmaps",
    },
    {
      icon: FiGlobe,
      value: "15+",
      label: "Top Partners",
      subText: "Universities & tech leaders",
    },
    {
      icon: FiStar,
      value: "4.9★",
      label: "Community Rating",
      subText: "10,000+ verified reviews",
    },
  ];

  return (
    <section className="w-full bg-white pt-3 sm:pt-6 md:pt-8 pb-3 sm:pb-6 select-none overflow-hidden text-black font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-10">

        {/* CENTERED HEADER */}
        <div className="text-center space-y-2 sm:space-y-2.5 max-w-3xl mx-auto">

          {/* Main Title */}
          <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-black tracking-tight leading-tight">
            Learn from leading <span className="text-brand-sage">universities</span> and <span className="text-brand-sage">companies</span>
          </h2>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm md:text-base text-slate-custom font-medium leading-relaxed max-w-2xl mx-auto">
            LearnNexus partners with leading tech universities, industry leaders, and global companies to bring flexible, affordable, job-relevant online learning to developers worldwide.
          </p>
        </div>

        {/* CONTINUOUS DUAL MARQUEE TICKER STRIPS */}
        <div className="space-y-3 sm:space-y-4 overflow-hidden relative py-1.5 sm:py-2">
          
          {/* Fade Edge Gradients */}
          <div className="absolute left-0 top-0 bottom-0 w-6 sm:w-20 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-6 sm:w-20 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

          {/* Row 1: Universities Marquee */}
          <div className="flex overflow-hidden group">
            <div className="flex gap-6 sm:gap-12 animate-marquee group-hover:[animation-play-state:paused] shrink-0 items-center">
              {[...universityPartners, ...universityPartners, ...universityPartners].map((partner, index) => (
                <div
                  key={`u-${index}`}
                  className="opacity-100 hover:opacity-100 transition-all duration-300 transform hover:scale-110 shrink-0 cursor-pointer flex items-center justify-center p-1.5 sm:p-2"
                  title={partner.name}
                >
                  {partner.logo}
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Companies Marquee */}
          <div className="flex overflow-hidden group">
            <div className="flex gap-6 sm:gap-12 animate-marquee-reverse group-hover:[animation-play-state:paused] shrink-0 items-center">
              {[...companyPartners, ...companyPartners, ...companyPartners].map((partner, index) => (
                <div
                  key={`c-${index}`}
                  className="opacity-100 hover:opacity-100 transition-all duration-300 transform hover:scale-110 shrink-0 cursor-pointer flex items-center justify-center p-1.5 sm:p-2"
                  title={partner.name}
                >
                  {partner.logo}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* 4 STAT & METRIC CARDS GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-5 pt-2">
          {metrics.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-cream/40 border border-black/5 hover:border-brand-sage/40 rounded-2xl sm:rounded-3xl p-3 sm:p-5 text-center space-y-1 sm:space-y-1.5 transition duration-300 shadow-2xs hover:shadow-xs group"
              >
                <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl sm:rounded-2xl bg-brand-sage/10 border border-brand-sage/20 group-hover:bg-black group-hover:border-black flex items-center justify-center mx-auto transition duration-300 shadow-2xs">
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-sage group-hover:text-white transition duration-300" />
                </div>
                <div className="text-lg sm:text-2xl md:text-3xl font-black text-black tracking-tight group-hover:text-brand-sage transition duration-200">
                  {item.value}
                </div>
                <div className="text-[11px] sm:text-sm font-bold text-gray-800 leading-tight">
                  {item.label}
                </div>
                <div className="text-[10px] sm:text-[11px] text-slate-custom font-medium leading-tight">
                  {item.subText}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default AboutPartners;
