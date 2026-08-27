"use client";

import React from "react";

import { FiGlobe, FiTarget, FiUsers, FiHeart } from "react-icons/fi";

const AboutStory: React.FC = () => {
  return (
    <section id="our-story" className="w-full bg-white text-black py-6 sm:py-16 select-none scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-12">

        {/* CENTERED SECTION HEADER */}
        <div className="text-center space-y-2 sm:space-y-3 max-w-3xl mx-auto">
          {/* Header Pill */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-sage/10 text-brand-sage border border-brand-sage/20 text-[10px] sm:text-[11px] font-bold tracking-wide uppercase mx-auto">
            <FiHeart className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            Our Story & Philosophy
          </div>

          {/* Main Title */}
          <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-black tracking-tight leading-tight">
            Driven by Passion, Built for <span className="text-brand-sage">Your Success</span>
          </h2>

          {/* Subtitle */}
          <p className="text-[11px] sm:text-sm md:text-base text-slate-custom font-medium leading-relaxed max-w-2xl mx-auto">
            LearnNexus is built on a simple promise: world-class tech education should be accessible, high-quality, and affordable for every aspiring developer.
          </p>
        </div>

        {/* 3 COMPACT STORY FEATURE CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">

          {/* Card 1: What is LearnNexus */}
          <div className="bg-cream/40 border border-black/5 hover:border-brand-sage/50 rounded-2xl sm:rounded-3xl p-4 sm:p-7 space-y-3 sm:space-y-3.5 transition duration-300 shadow-2xs hover:shadow-xs group flex flex-col justify-between">
            <div className="space-y-2.5 sm:space-y-3.5">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-brand-sage/10 border border-brand-sage/20 group-hover:bg-black group-hover:border-black flex items-center justify-center transition duration-300 shadow-2xs">
                <FiGlobe className="w-4 h-4 sm:w-5 sm:h-5 text-brand-sage group-hover:text-white transition duration-200" />
              </div>
              <h3 className="text-base sm:text-xl font-extrabold text-black group-hover:text-brand-sage transition duration-200">
                What is <span className="text-brand-sage group-hover:text-black transition duration-200">LearnNexus?</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-custom font-medium leading-relaxed">
                LearnNexus is a premier programming ecosystem dedicated to empowering ambitious learners to master real-world software engineering skills and achieve their career potential.
              </p>
            </div>
            <div className="pt-2 border-t border-black/5 text-[10px] sm:text-[11px] font-bold text-brand-sage flex items-center gap-1">
              <span>Premier Developer Network</span>
            </div>
          </div>

          {/* Card 2: Mission & Vision */}
          <div className="bg-cream/40 border border-black/5 hover:border-brand-sage/50 rounded-2xl sm:rounded-3xl p-4 sm:p-7 space-y-3 sm:space-y-3.5 transition duration-300 shadow-2xs hover:shadow-xs group flex flex-col justify-between">
            <div className="space-y-2.5 sm:space-y-3.5">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-brand-sage/10 border border-brand-sage/20 group-hover:bg-black group-hover:border-black flex items-center justify-center transition duration-300 shadow-2xs">
                <FiTarget className="w-4 h-4 sm:w-5 sm:h-5 text-brand-sage group-hover:text-white transition duration-200" />
              </div>
              <h3 className="text-base sm:text-xl font-extrabold text-black group-hover:text-brand-sage transition duration-200">
                Accessible & Affordable
              </h3>
              <p className="text-xs sm:text-sm text-slate-custom font-medium leading-relaxed">
                We believe price should never block ambition. Our courses and YouTube ecosystem provide top-tier tutorials — from fundamentals to advanced system design — affordably for all.
              </p>
            </div>
            <div className="pt-2 border-t border-black/5 text-[10px] sm:text-[11px] font-bold text-brand-sage flex items-center gap-1">
              <span>Zero-Barrier Education</span>
            </div>
          </div>

          {/* Card 3: Global Family */}
          <div className="bg-cream/40 border border-black/5 hover:border-brand-sage/50 rounded-2xl sm:rounded-3xl p-4 sm:p-7 space-y-3 sm:space-y-3.5 transition duration-300 shadow-2xs hover:shadow-xs group flex flex-col justify-between">
            <div className="space-y-2.5 sm:space-y-3.5">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-brand-sage/10 border border-brand-sage/20 group-hover:bg-black group-hover:border-black flex items-center justify-center transition duration-300 shadow-2xs">
                <FiUsers className="w-4 h-4 sm:w-5 sm:h-5 text-brand-sage group-hover:text-white transition duration-200" />
              </div>
              <h3 className="text-base sm:text-xl font-extrabold text-black group-hover:text-brand-sage transition duration-200">
                A Global Family
              </h3>
              <p className="text-xs sm:text-sm text-slate-custom font-medium leading-relaxed">
                LearnNexus is more than an app — it&apos;s a supportive family of learners and mentors guiding you every step of the way, from first code line to landing your dream role.
              </p>
            </div>
            <div className="pt-2 border-t border-black/5 text-[10px] sm:text-[11px] font-bold text-brand-sage flex items-center gap-1">
              <span>50,000+ Strong Community</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutStory;
