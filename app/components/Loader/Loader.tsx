"use client";

import React from "react";
import "./loader.css";

type LoaderProps = {
  label?: string;
  fullScreen?: boolean;
};

const Loader = ({ label = "Loading LearnNexus", fullScreen = true }: LoaderProps) => {
  return (
    <div
      className={
        fullScreen
          ? "fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gray-900/95 backdrop-blur-sm"
          : "flex flex-col items-center justify-center py-16 w-full"
      }
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div className="loader-brand">
        <div className="loader-ring" />
        <div className="loader-core">LN</div>
      </div>

      <p className="mt-6 text-sm font-medium tracking-wide text-gray-200">
        {label}
      </p>

      <div className="loader-progress mt-4">
        <span className="loader-progress-bar" />
      </div>
    </div>
  );
};

export default Loader;
