"use client"
import Image from 'next/image';
import React, { FC } from 'react';
import bannerImage from '../../public/assets/Banner.png';

const Hero: FC = () => {
  return (
    <div className="w-full bg-transparent flex flex-col items-center justify-start pt-[80px] md:pt-[100px] pb-0 px-4">

      {/* Hero Text Section */}
      <div className="text-center mb-8 md:mb-12 max-w-5xl">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-primary-color font-josefin">
          Learn. Grow. Succeed
        </h1>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-primary-color mt-2 font-josefin">
          with <span className="text-brand-green">LearnNexus</span>
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-secondary-color mt-4 md:mt-6 font-poppins font-light max-w-3xl mx-auto">
          Advance your career through accessible and flexible education.
        </p>
      </div>

      <div className="w-full max-w-7xl relative rounded-2xl overflow-hidden flex items-center justify-center z-10">
        <Image
          src={bannerImage}
          alt="LearnNexus Banner"
          priority
          className="w-full h-auto"
        />
      </div>

    </div>
  );
};

export default Hero;
