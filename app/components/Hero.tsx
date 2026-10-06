/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Image from "next/image";
import React, { FC, useMemo, useState } from "react";
import bannerImage from "../../public/assets/Banner.png";
import { FiSearch, FiBookOpen, FiTrendingUp, FiCheckCircle, FiAward, FiShield } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { useGetCategoriesQuery } from "@/redux/features/categories/categoriesApi";

const MAX_TOPIC_CHIPS = 6;

const Hero: FC = () => {
  const [search, setSearch] = useState("");
  const router = useRouter();

  // The API already returns categories newest-first (sort createdAt -1),
  // so the most recently created are simply the first MAX_TOPIC_CHIPS.
  const { data } = useGetCategoriesQuery({});
  const topics = useMemo<string[]>(
    () =>
      (data?.categories || [])
        .map((category: any) => category.title)
        .filter(Boolean)
        .slice(0, MAX_TOPIC_CHIPS),
    [data]
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/courses?title=${encodeURIComponent(search.trim())}`);
    } else {
      router.push('/courses');
    }
  };

  return (
    <section className="w-full max-w-7xl mx-auto bg-white text-black pt-[60px] min-[768px]:pt-22 lg:pt-20 xl:pt-20 pb-6 min-[768px]:pb-2 md:pb-6 lg:pb-8 px-4 sm:px-6 lg:px-8 grid grid-cols-1 min-[768px]:grid-cols-12 gap-6 min-[768px]:gap-6 lg:gap-12 items-start">
      {/* LEFT COLUMN: Text Content & Actions (6/12 ratio on 768px, 7/12 ratio on desktop) */}
      <div className="col-span-1 min-[768px]:col-span-6 md:col-span-7 flex flex-col items-start space-y-3 sm:space-y-3.5 min-[768px]:space-y-3 md:space-y-6 pt-1 sm:pt-2 md:pt-3 lg:pt-4">

        {/* Main Title Headline */}
        <h1 className="text-xl sm:text-[22px] min-[768px]:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-extrabold text-black tracking-tight leading-tight w-full">
          Master Skills. Build Career.{" "}
          <span className="block sm:block min-[768px]:inline lg:block xl:inline">
            Succeed with <span className="text-brand-sage">LearnNexus</span>
          </span>
        </h1>

        {/* Subheading Paragraph */}
        <p className="text-xs sm:text-[11.5px] md:text-xs lg:text-sm xl:text-base text-slate-custom font-medium leading-relaxed max-w-xl">
          Advance your career through accessible, flexible, and industry-focused education. Master new skills at your own pace with expert guidance.
        </p>

        {/* Fully Functional Single-Pill Search Form */}
        <form onSubmit={handleSearchSubmit} className="w-full max-w-xl flex items-center bg-white border border-gray-300 rounded-full p-1 sm:p-[3px] shadow-sm focus-within:border-gray-400 transition-all duration-200">
          <div className="pl-3 sm:pl-3.5 text-gray-400 flex items-center justify-center shrink-0">
            <FiSearch size={17} />
          </div>
          <input
            type="text"
            placeholder="Search courses, skills..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-2 sm:px-2.5 py-1.5 sm:py-2 bg-transparent text-xs sm:text-[11.5px] md:text-base text-black outline-none border-none focus:outline-none focus:ring-0 placeholder-gray-400 min-w-0 flex-1"
          />
          <button
            type="submit"
            className="bg-black hover:bg-brand-sage text-white font-semibold px-4 sm:px-5 md:px-8 py-2 sm:py-2 md:py-3 rounded-full text-xs sm:text-[11.5px] md:text-sm transition-all duration-300 shrink-0 cursor-pointer shadow-md active:scale-95 flex items-center justify-center gap-1 sm:gap-2"
          >
            Search
          </button>
        </form>

        {/* Popular Topic Quick Chips -- the 6 newest categories. The row
            keeps its height while loading / when empty so nothing shifts. */}
        <div className="w-full flex items-center gap-1.5 sm:gap-2 text-xs pt-0.5 overflow-x-auto no-scrollbar pb-1 min-h-[26px]">
          {topics.length > 0 && (
            <span className="font-bold text-black/60 mr-1 text-[11px] sm:text-[11px] shrink-0">Popular:</span>
          )}
          {topics.map((topic) => (
            <button
              key={topic}
              type="button"
              // Opens the catalog with this category's filter applied (the
              // same ?categories= param the catalog's own filter panel uses).
              onClick={() => router.push(`/courses?categories=${encodeURIComponent(topic)}`)}
              className="bg-cream hover:bg-black hover:text-white text-gray-700 px-2.5 sm:px-2.5 py-1 sm:py-0.5 rounded-full text-[11px] sm:text-[10.5px] md:text-xs font-medium transition duration-200 cursor-pointer border border-black/5 shrink-0 whitespace-nowrap"
            >
              {topic}
            </button>
          ))}
        </div>

        {/* Brand-Aligned Platform Highlights (Visible on all media screens) */}
        <div className="flex items-center justify-between overflow-x-auto no-scrollbar w-full max-w-xl bg-gradient-to-r from-cream via-white to-cream p-2 sm:p-2.5 md:p-3 rounded-2xl border border-black/5 text-xs text-gray-700 font-medium gap-2 mt-2 sm:mt-3 md:mt-4 lg:mt-5">
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div className="w-6 h-6 sm:w-6.5 sm:h-6.5 md:w-8 md:h-8 rounded-xl bg-black text-white flex items-center justify-center shrink-0">
              <FiCheckCircle className="text-white text-[11px] sm:text-[12px] md:text-[15px]" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-black text-[10px] sm:text-[10.5px] md:text-[12px] whitespace-nowrap">Self-Paced</span>
              <span className="text-[8px] sm:text-[8.5px] md:text-[10px] text-slate-custom whitespace-nowrap">Learn anytime</span>
            </div>
          </div>

          <div className="w-px h-6 bg-black/10 shrink-0" />

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div className="w-6 h-6 sm:w-6.5 sm:h-6.5 md:w-8 md:h-8 rounded-xl bg-brand-sage text-white flex items-center justify-center shrink-0">
              <FiAward className="text-white text-[11px] sm:text-[12px] md:text-[15px]" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-black text-[10px] sm:text-[10.5px] md:text-[12px] whitespace-nowrap">Certificates</span>
              <span className="text-[8px] sm:text-[8.5px] md:text-[10px] text-slate-custom whitespace-nowrap">Recognized</span>
            </div>
          </div>

          <div className="w-px h-6 bg-black/10 shrink-0" />

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div className="w-6 h-6 sm:w-6.5 sm:h-6.5 md:w-8 md:h-8 rounded-xl bg-black text-white flex items-center justify-center shrink-0">
              <FiShield className="text-white text-[11px] sm:text-[12px] md:text-[15px]" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-black text-[10px] sm:text-[10.5px] md:text-[12px] whitespace-nowrap">Expert-Led</span>
              <span className="text-[8px] sm:text-[8.5px] md:text-[10px] text-slate-custom whitespace-nowrap">Top mentors</span>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Showcase Image + Feature Callouts (6/12 ratio on 768px, 5/12 ratio on desktop) */}
      <div className="col-span-1 min-[768px]:col-span-6 md:col-span-5 flex flex-col items-start gap-3 min-[768px]:gap-3 md:gap-5 w-full">
        {/* Banner Image Showcase */}
        <div className="w-full h-[240px] sm:h-[260px] min-[768px]:h-[260px] lg:h-[320px] xl:h-[380px] relative rounded-3xl overflow-hidden bg-white">
          <Image
            src={bannerImage}
            alt="LearnNexus Showcase Banner"
            fill
            priority
            className="object-contain object-top rounded-3xl"
          />
        </div>

        {/* Feature Callouts directly under Right Image */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 min-[768px]:gap-3.5 md:gap-6 pt-1 w-full">
          {/* Feature 1: Explore Courses */}
          <div className="flex flex-col items-start space-y-1 sm:space-y-1.5 w-full">
            <div className="flex items-center gap-2 sm:gap-2.5">
              <div className="w-7 h-7 sm:w-7.5 sm:h-7.5 md:w-10 md:h-10 rounded-full border border-black flex items-center justify-center text-black shrink-0">
                <FiBookOpen size={14} className="sm:w-3.5 sm:h-3.5 md:w-[18px] md:h-[18px]" />
              </div>
              <h3 className="text-xs sm:text-[13px] min-[768px]:text-[13px] lg:text-[15px] xl:text-lg font-bold text-black whitespace-nowrap">
                Explore Courses
              </h3>
            </div>
            <p className="text-xs sm:text-[10.5px] min-[768px]:text-[10.5px] lg:text-xs md:text-sm text-gray-600 font-medium leading-snug">
              Browse 1,200+ expert-led courses across tech, business, design, and more.
            </p>
          </div>

          {/* Feature 2: Grow Your Skills */}
          <div className="flex flex-col items-start space-y-1 sm:space-y-1.5 w-full">
            <div className="flex items-center gap-2 sm:gap-2.5">
              <div className="w-7 h-7 sm:w-7.5 sm:h-7.5 md:w-10 md:h-10 rounded-full border border-black flex items-center justify-center text-black shrink-0">
                <FiTrendingUp size={14} className="sm:w-3.5 sm:h-3.5 md:w-[18px] md:h-[18px]" />
              </div>
              <h3 className="text-xs sm:text-[13px] min-[768px]:text-[13px] lg:text-[15px] xl:text-lg font-bold text-black whitespace-nowrap">
                Grow Your Skills
              </h3>
            </div>
            <p className="text-xs sm:text-[10.5px] min-[768px]:text-[10.5px] lg:text-xs md:text-sm text-gray-600 font-medium leading-snug">
              Learn at your own pace, track your progress, earn certificates, and advance your career.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
