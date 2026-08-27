/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Ratings from "@/app/utils/Ratings";
import Image from "next/image";
import Link from "next/link";
import React, { FC } from "react";

type Props = {
  item: any;
  isProfile?: boolean;
};

const CourseCard: FC<Props> = ({ item, isProfile }) => {
  const subTag = item.subTag || item.category || "Full-Stack";
  const subHeading =
    item.subHeading ||
    item.description ||
    "Master hands-on projects, real-world tools & architecture.";

  return (
    <Link
      href={!isProfile ? `/course/${item._id}` : `course-access/${item._id}`}
      className="block h-full"
    >
      <div className="w-full h-full bg-white border border-gray-200 rounded-2xl p-3 sm:p-3.5 transition-all duration-300 group flex flex-col justify-between">
        <div>
          {/* Image Thumbnail */}
          <div className="overflow-hidden rounded-xl bg-gray-100 relative">
            <Image
              src={item.thumbnail?.url || "/assets/avatar.webp"}
              width={500}
              height={300}
              className="w-full h-[120px] sm:h-[135px] lg:h-[155px] object-cover rounded-xl"
              alt={item.name || "Course thumbnail"}
            />
          </div>

          {/* Sub Tag Badge */}
          <div className="mt-2">
            <span className="inline-block bg-brand-sage/15 text-brand-sage text-[9.5px] sm:text-[10.5px] font-bold px-2 py-0.5 rounded-md">
              {subTag}
            </span>
          </div>

          {/* Course Title */}
          <h1 className="font-sans font-bold text-xs sm:text-sm text-black mt-1 leading-snug line-clamp-2 min-h-[32px]">
            {item.name}
          </h1>

          {/* Subheading Content */}
          <p className="text-[10.5px] sm:text-xs text-gray-500 font-normal mt-0.5 line-clamp-1">
            {subHeading}
          </p>

          {/* Rating & Enrolled Students */}
          <div className="w-full flex items-center justify-between pt-1.5 gap-0.5 overflow-hidden">
            <div className="shrink-0 scale-[0.70] sm:scale-80 lg:scale-100 origin-left -mr-6 sm:-mr-3 lg:mr-0">
              <Ratings rating={item.ratings} />
            </div>
            <h5
              className={`text-[#474545] font-sans text-[10px] sm:text-[11px] font-medium whitespace-nowrap shrink-0 ${
                isProfile && "hidden 800px:inline"
              }`}
            >
              {item.purchased} Students
            </h5>
          </div>
        </div>

        {/* Footer Row */}
        <div className="w-full flex items-center justify-between pt-2 border-t border-gray-100 mt-2">
          <div className="flex items-center gap-1 sm:gap-1.5">
            <h3 className="text-brand-sage font-sans text-xs sm:text-sm font-bold">
              {item.price === 0 ? "Free" : `₹${item.price}`}
            </h3>
            {item.estimatedPrice && (
              <h5 className="line-through text-gray-400 font-sans text-[9.5px] sm:text-[10.5px] font-normal">
                ₹{item.estimatedPrice}
              </h5>
            )}
          </div>
          <div className="flex items-center text-[#474545]">
            <h5 className="text-[#474545] font-sans text-[10px] sm:text-[11px] font-medium">
              {item.courseData?.length || 0} Lessons
            </h5>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
