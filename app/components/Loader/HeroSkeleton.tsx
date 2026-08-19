"use client";

const HeroSkeleton = () => {
  return (
    <div className="w-full min-h-screen flex flex-col lg:flex-row items-center justify-between px-4 sm:px-8 md:px-12 lg:px-16 lg:gap-16 animate-pulse">
      <div className="w-full lg:w-1/2 flex items-center justify-center pt-20 sm:pt-24 lg:pt-0">
        <div className="w-[70%] max-w-[500px] aspect-square rounded-3xl bg-gray-800" />
      </div>

      <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start gap-4 mt-10 lg:mt-0">
        <div className="h-10 w-4/5 max-w-lg rounded-lg bg-gray-800" />
        <div className="h-10 w-3/5 max-w-md rounded-lg bg-gray-800" />
        <div className="h-4 w-full max-w-md rounded bg-gray-800" />
        <div className="h-4 w-5/6 max-w-sm rounded bg-gray-800" />
        <div className="h-11 w-full max-w-md rounded-md bg-gray-800 mt-2" />
        <div className="flex items-center gap-3 mt-4">
          <div className="h-10 w-24 rounded-full bg-gray-800" />
          <div className="h-4 w-40 rounded bg-gray-800" />
        </div>
      </div>
    </div>
  );
};

export default HeroSkeleton;
