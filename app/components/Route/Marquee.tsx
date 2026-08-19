"use client";

import React, { FC } from "react";
import {
  SiCoinbase,
  SiStripe,
  SiSlack,
  SiGoogle,
  SiZapier,
  SiDropbox,
  SiWebflow,
  SiZoom,
} from "react-icons/si";

const Marquee: FC = () => {
  const logos = [
    { name: "Coinbase", icon: SiCoinbase },
    { name: "Stripe", icon: SiStripe },
    { name: "Slack", icon: SiSlack },
    { name: "Google", icon: SiGoogle },
    { name: "Zapier", icon: SiZapier },
    { name: "Dropbox", icon: SiDropbox },
    { name: "Webflow", icon: SiWebflow },
    { name: "Zoom", icon: SiZoom },
  ];

  // Repeat logos twice to ensure seamless infinite looping animation
  const scrollingLogos = [...logos, ...logos];

  return (
    <div className="w-full bg-black py-10 flex flex-col items-center justify-center overflow-hidden">
      <div className="text-center px-4 mb-10 max-w-2xl">
        <p className="text-xs font-bold tracking-widest text-gray-300 uppercase font-poppins">
          JOIN 120,000+ CUSTOMERS THAT
        </p>
        <p className="text-sm text-gray-500 font-poppins mt-1">
          already love collaborative learning
        </p>
      </div>

      <div className="w-full relative flex items-center overflow-hidden h-16">
        {/* Soft fading edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-36 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-36 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee flex gap-16 md:gap-24 items-center whitespace-nowrap">
          {scrollingLogos.map((logo, index) => {
            const Icon = logo.icon;
            return (
              <div
                key={`${logo.name}-${index}`}
                className="flex items-center justify-center text-gray-600 hover:text-gray-400 transition-colors duration-300"
              >
                <Icon size={36} className="md:w-12 md:h-12 w-9 h-9" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
