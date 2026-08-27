"use client";

import React from "react";
import "./loader.css";

type LoaderProps = {
  label?: string;
  fullScreen?: boolean;
};

const Loader = ({ fullScreen = true }: LoaderProps) => {
  if (fullScreen) {
    return (
      <div className="w-full min-h-screen bg-white font-sans animate-pulse">
        {/* Header Skeleton */}
        <div className="w-full h-20 bg-white border-b border-gray-200 flex items-center justify-between px-6 md:px-12">
          <div className="w-36 h-8 bg-gray-200 rounded-lg" />
          <div className="hidden md:flex items-center space-x-6">
            <div className="w-16 h-5 bg-gray-200 rounded-md" />
            <div className="w-16 h-5 bg-gray-200 rounded-md" />
            <div className="w-16 h-5 bg-gray-200 rounded-md" />
            <div className="w-16 h-5 bg-gray-200 rounded-md" />
          </div>
          <div className="w-10 h-10 bg-gray-200 rounded-full" />
        </div>

        {/* Content Skeleton */}
        <div className="max-w-6xl mx-auto px-4 pt-12 pb-16 space-y-8">
          <div className="space-y-3 flex flex-col items-center">
            <div className="w-3/4 max-w-md h-10 bg-gray-200 rounded-xl" />
            <div className="w-1/2 max-w-xs h-6 bg-gray-200 rounded-lg" />
          </div>
          <div className="w-full h-64 sm:h-80 md:h-96 bg-gray-200 rounded-2xl border border-gray-100" />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 pt-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl p-4 space-y-4"
              >
                <div className="w-full h-44 bg-gray-200 rounded-xl" />
                <div className="w-3/4 h-6 bg-gray-200 rounded-lg" />
                <div className="w-1/2 h-4 bg-gray-200 rounded-md" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full py-12 animate-pulse font-sans">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-2xl p-4 space-y-4"
          >
            <div className="w-full h-44 bg-gray-200 rounded-xl" />
            <div className="w-3/4 h-6 bg-gray-200 rounded-lg" />
            <div className="w-1/2 h-4 bg-gray-200 rounded-md" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Loader;
