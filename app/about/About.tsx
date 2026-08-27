"use client";

import React from "react";
import AboutHero from "./AboutHero";
import AboutPartners from "./AboutPartners";
import AboutStory from "./AboutStory";

const About: React.FC = () => {
  return (
    <div className="w-full bg-white text-black font-sans min-h-screen">
      {/* SECTION 1: Dedicated Hero Section Component */}
      <AboutHero />

      {/* SECTION 2: Leading Universities and Companies Partners Showcase */}
      <AboutPartners />

      {/* SECTION 3: Dedicated Our Story & Philosophy Component */}
      <AboutStory />
    </div>
  );
};

export default About;
