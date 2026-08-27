"use client";

import React, { FC } from "react";
import {
  SiGoogle,
  SiStripe,
  SiNetflix,
  SiSpotify,
  SiFigma,
  SiAirbnb,
  SiMeta,
  SiUber,
  SiApple,
  SiCoinbase,
  SiDropbox,
} from "react-icons/si";
import { FaAmazon, FaSlack } from "react-icons/fa";
import { TbBrandAdobe } from "react-icons/tb";
import { FiCheckCircle } from "react-icons/fi";

const Marquee: FC = () => {
  const logos = [
    { name: "Google", icon: SiGoogle, color: "#4285F4" },
    { name: "Stripe", icon: SiStripe, color: "#635BFF" },
    { name: "Slack", icon: FaSlack, color: "#4A154B" },
    { name: "Amazon", icon: FaAmazon, color: "#FF9900" },
    { name: "Netflix", icon: SiNetflix, color: "#E50914" },
    { name: "Spotify", icon: SiSpotify, color: "#1DB954" },
    { name: "Figma", icon: SiFigma, color: "#F24E1E" },
    { name: "Airbnb", icon: SiAirbnb, color: "#FF5A5F" },
    { name: "Meta", icon: SiMeta, color: "#0668E1" },
    { name: "Adobe", icon: TbBrandAdobe, color: "#FF0000" },
    { name: "Uber", icon: SiUber, color: "#000000" },
    { name: "Apple", icon: SiApple, color: "#000000" },
    { name: "Coinbase", icon: SiCoinbase, color: "#0052FF" },
    { name: "Dropbox", icon: SiDropbox, color: "#0061FF" },
  ];

  // Repeat logos to ensure seamless infinite looping animation
  const scrollingLogos = [...logos, ...logos];

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-0 pb-2 sm:pb-3">
      <div className="w-full grid grid-cols-1 min-[768px]:grid-cols-12 gap-3 min-[768px]:gap-4 lg:gap-6 items-center">
        
        {/* LEFT COLUMN: Section Name Title & Verification Badge */}
        <div className="col-span-1 min-[768px]:col-span-5 lg:col-span-4 flex flex-col items-start space-y-1 sm:space-y-1.5">
          {/* Main Section Name Title */}
          <h2 className="text-base sm:text-lg min-[768px]:text-[15px] lg:text-xl font-extrabold text-black tracking-tight leading-snug">
            Expanding Partnerships with Industry Leaders
          </h2>

          {/* Trust Verification Note */}
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-gray-500 font-semibold">
            <FiCheckCircle className="text-brand-sage text-xs sm:text-sm shrink-0" />
            <span className="whitespace-nowrap">Growing enterprise hiring network</span>
          </div>
        </div>

        {/* RIGHT COLUMN: Infinite Dual-Row Logo Marquee Carousel */}
        <div className="col-span-1 min-[768px]:col-span-7 lg:col-span-8 w-full relative flex flex-col justify-center overflow-hidden py-1">
          {/* Soft fading left & right edges */}
          <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-12 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-12 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

          {/* Top Marquee Row */}
          <div className="animate-marquee flex gap-3 sm:gap-4 items-center whitespace-nowrap py-1">
            {scrollingLogos.map((logo, index) => {
              const Icon = logo.icon;
              return (
                <div
                  key={`${logo.name}-top-${index}`}
                  className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-black/5 transition-transform duration-200 hover:scale-105 shrink-0"
                >
                  <Icon size={18} style={{ color: logo.color }} className="w-4 h-4 sm:w-4.5 sm:h-4.5 shrink-0" />
                  <span className="text-xs font-bold text-gray-800">{logo.name}</span>
                </div>
              );
            })}
          </div>

          {/* Bottom Reverse Marquee Row */}
          <div className="animate-marquee-reverse flex gap-3 sm:gap-4 items-center whitespace-nowrap py-1 mt-1.5">
            {[...scrollingLogos].reverse().map((logo, index) => {
              const Icon = logo.icon;
              return (
                <div
                  key={`${logo.name}-bot-${index}`}
                  className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-black/5 transition-transform duration-200 hover:scale-105 shrink-0"
                >
                  <Icon size={18} style={{ color: logo.color }} className="w-4 h-4 sm:w-4.5 sm:h-4.5 shrink-0" />
                  <span className="text-xs font-bold text-gray-800">{logo.name}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Marquee;
