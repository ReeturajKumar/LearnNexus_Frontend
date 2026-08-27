"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import aboutImg from "@/public/assets/About.png";
import {
  FiArrowUpRight,
  FiBookOpen,
  FiAward,
  FiBriefcase,
  FiTerminal,
  FiUsers,
  FiZap,
  FiTarget,
  FiShield,
  FiHeart,
  FiGlobe,
} from "react-icons/fi";

const AboutHero: React.FC = () => {
  const features = [
    { title: "Real-world projects to build your portfolio", icon: FiBriefcase },
    { title: "Lifetime access to all enrolled courses", icon: FiBookOpen },
    { title: "Live coding workshops and hackathons", icon: FiTerminal },
    { title: "Supportive community of learners & mentors", icon: FiUsers },
    { title: "Resume building and career prep tools", icon: FiAward },
    { title: "Real-time coding help with NexGenie", icon: FiZap },
    { title: "Goal-based learning roadmaps by NexGenie", icon: FiTarget },
    { title: "Certificates on course completion", icon: FiShield },
    { title: "Affordable pricing – no hidden fees", icon: FiHeart },
    { title: "Learn at your own pace – 24/7 access", icon: FiGlobe },
    { title: "Exclusive internship & job opportunities", icon: FiArrowUpRight },
    { title: "NexGenie: Instant AI query assistance", icon: FiZap },
  ];

  const bannerItems = [
    { text: "HUNGRY FOR IMPACT", highlight: true },
    { text: "EXPERT MENTORSHIP", highlight: true },
    { text: "PURE PASSION & GRIT", highlight: false },
    { text: "LIMITLESS GROWTH", highlight: false },
    { text: "REAL-WORLD PROJECTS", highlight: true },
    { text: "CAREER DRIVEN EDUCATION", highlight: false },
  ];

  return (
    <section className="w-full bg-white text-black pt-[70px] sm:pt-[76px] min-[768px]:pt-22 lg:pt-20 xl:pt-20 pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 min-[768px]:grid-cols-12 gap-6 min-[768px]:gap-8 lg:gap-12 items-start pb-1 sm:pb-2">

        {/* LEFT COLUMN: Text Content & Actions & Unlock Benefits */}
        <div className="col-span-1 min-[768px]:col-span-6 md:col-span-7 flex flex-col items-start space-y-3.5 sm:space-y-4 min-[768px]:space-y-4 md:space-y-5 pt-1 sm:pt-2 lg:pt-2 xl:pt-2">

          {/* Main Title Headline */}
          <h1 className="text-xl max-[480px]:text-[20px] sm:text-[22px] min-[768px]:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-extrabold text-black tracking-tight leading-snug w-full select-none">
            Democratizing Quality Tech Education for{" "}
            <span className="text-brand-sage">Everyone</span>
          </h1>

          {/* Subheading Paragraph */}
          <p className="text-xs sm:text-[11.5px] md:text-xs lg:text-sm xl:text-base text-slate-custom font-medium leading-relaxed max-w-xl">
            LearnNexus is built on a simple belief: world-class programming education should be accessible, flexible, and affordable for every aspiring developer globally.
          </p>

          {/* Action Buttons Row */}
          <div className="flex flex-row items-center justify-start gap-2.5 sm:gap-3 pt-0.5 w-full sm:w-auto">
            <Link
              href="/courses"
              className="bg-black hover:bg-brand-sage text-white font-semibold px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-[11.5px] md:text-sm transition-all duration-300 shrink-0 cursor-pointer shadow-md active:scale-95 flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
            >
              Explore All Courses
              <FiArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            </Link>
            <button
              type="button"
              className="bg-white hover:bg-black hover:text-white text-black font-semibold px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-[11.5px] md:text-sm border border-gray-300 transition-all duration-300 shrink-0 cursor-pointer shadow-sm active:scale-95 flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
            >
              Our Story
              <FiBookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            </button>
          </div>

          {/* Unlock Benefits Heading & Marquee Ticker */}
          <div className="w-full max-w-xl space-y-2 pt-2 select-none">
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-black tracking-tight">
                Unlock Benefits With <span className="text-brand-sage">LearnNexus</span>
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-custom font-medium">
                Explore everything included in your learning membership
              </p>
            </div>

            {/* Continuous Auto-Scrolling Marquee Ticker Strip */}
            <div className="w-full space-y-2 overflow-hidden relative py-1.5">

              {/* Fade Gradients at Left & Right Edges */}
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

              {/* Row 1: Forward Marquee Ticker */}
              <div className="flex overflow-hidden group">
                <div className="flex gap-2.5 animate-marquee group-hover:[animation-play-state:paused] shrink-0">
                  {[...features, ...features].map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={`r1-${index}`}
                        className="bg-cream/70 hover:bg-black hover:text-white border border-black/5 rounded-full px-3.5 py-1.5 flex items-center gap-2 transition duration-200 shadow-2xs group/item cursor-default shrink-0 whitespace-nowrap"
                      >
                        <div className="w-5 h-5 rounded-full bg-white text-brand-sage group-hover/item:bg-white group-hover/item:text-black flex items-center justify-center shrink-0 transition duration-200">
                          <Icon className="w-3 h-3" />
                        </div>
                        <span className="text-[11px] sm:text-xs font-semibold text-gray-800 group-hover/item:text-white">
                          {item.title}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Row 2: Reverse Marquee Ticker */}
              <div className="flex overflow-hidden group">
                <div className="flex gap-2.5 animate-marquee-reverse group-hover:[animation-play-state:paused] shrink-0">
                  {[...features, ...features].reverse().map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={`r2-${index}`}
                        className="bg-cream/70 hover:bg-black hover:text-white border border-black/5 rounded-full px-3.5 py-1.5 flex items-center gap-2 transition duration-200 shadow-2xs group/item cursor-default shrink-0 whitespace-nowrap"
                      >
                        <div className="w-5 h-5 rounded-full bg-white text-brand-sage group-hover/item:bg-white group-hover/item:text-black flex items-center justify-center shrink-0 transition duration-200">
                          <Icon className="w-3 h-3" />
                        </div>
                        <span className="text-[11px] sm:text-xs font-semibold text-gray-800 group-hover/item:text-white">
                          {item.title}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Showcase Image */}
        <div className="col-span-1 min-[768px]:col-span-6 md:col-span-5 flex flex-col items-center justify-center w-full sticky top-24">
          <div className="w-full h-[260px] sm:h-[300px] min-[768px]:h-[360px] lg:h-[460px] xl:h-[500px] relative rounded-3xl overflow-hidden bg-white">
            <Image
              src={aboutImg}
              alt="About LearnNexus Showcase"
              fill
              priority
              className="object-contain object-top rounded-3xl select-none"
            />
          </div>
        </div>
      </div>

      {/* Diagonally Tilted Black Brand Banner (Single Continuous Line Marquee Ticker) */}
      <div className="w-full overflow-hidden select-none py-3 sm:py-5 -mt-1 sm:-mt-4">
        <div className="w-[125%] -ml-[12.5%] bg-black text-white py-3 sm:py-4 border-y border-black transform rotate-2 scale-105 shadow-md flex overflow-hidden">
          <div className="flex gap-6 sm:gap-10 animate-marquee shrink-0 items-center whitespace-nowrap text-[11px] sm:text-xs md:text-sm font-black tracking-widest uppercase">
            {[...bannerItems, ...bannerItems, ...bannerItems].map((item, idx) => (
              <div key={idx} className="flex items-center gap-6 sm:gap-10 shrink-0">
                <span className={item.highlight ? "text-brand-sage font-extrabold" : "text-white"}>
                  {item.text}
                </span>
                <span className="text-brand-sage text-xs sm:text-base">✦</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};

export default AboutHero;
