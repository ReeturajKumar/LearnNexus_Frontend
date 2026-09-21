/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { FC } from "react";
import CoursePlayer from "../../../utils/CoursePlayer";
import { IoMdCheckmark } from "react-icons/io";
type Props = {
  active: number;
  setActive: (active: number) => void;
  courseData: any;
  handleCourseCreate: any;
  isEdit?: boolean;
  hideNavButtons?: boolean;
};

const CoursePreview: FC<Props> = ({
  active,
  setActive,
  courseData,
  handleCourseCreate,
  isEdit,
  hideNavButtons,

}) => {
  // Only a genuine discount (estimated price strictly above the selling
  // price) counts - anything else (equal, reversed, or missing estimated
  // price) has no valid % off to show, and the result is clamped to
  // 0-100 so a bad price combo can never render something like "428% off".
  const hasDiscount =
    courseData?.estimatedPrice > 0 &&
    courseData?.price >= 0 &&
    courseData.estimatedPrice > courseData.price;

  const discountPercentage = hasDiscount
    ? ((courseData.estimatedPrice - courseData.price) / courseData.estimatedPrice) * 100
    : 0;

  const discountPercentagePrice = Math.min(100, Math.max(0, discountPercentage)).toFixed(0);

  const prevButton = () => {
    setActive(active - 1);
  };

  const createCourse = () => {
    handleCourseCreate();
  };

  return (
    <div className={`${hideNavButtons ? "w-full" : "w-[90%]"} m-auto`}>
      <div className="grid grid-cols-1 lg:grid-cols-[6fr_4fr] gap-6 items-start">
        {/* Left column (~60%): course content */}
        <div className="min-w-0">
          <h1 className="text-lg font-bold text-[#1c1b1b] font-sans">
            {courseData?.name}
          </h1>

          <div className="mt-4">
            <h2 className="text-xs sm:text-sm font-bold text-[#1c1b1b] font-sans mb-2">
              What you will learn from this course
            </h2>
            <div className="space-y-1.5">
              {courseData?.benefits?.map((benefit: any, index: number) => (
                <div className="flex items-start gap-2" key={index}>
                  <IoMdCheckmark className="text-[#8f9785] mt-0.5 shrink-0" size={15} />
                  <span className="text-xs text-gray-700">{benefit.title}</span>
                </div>
              ))}
            </div>
          </div>

          <hr className="border-gray-100 my-4" />

          <div>
            <h2 className="text-xs sm:text-sm font-bold text-[#1c1b1b] font-sans mb-2">
              Prerequisites for starting this course
            </h2>
            <div className="space-y-1.5">
              {courseData?.prereqisites?.map((item: any, index: number) => (
                <div className="flex items-start gap-2" key={index}>
                  <IoMdCheckmark className="text-[#8f9785] mt-0.5 shrink-0" size={15} />
                  <span className="text-xs text-gray-700">{item.title}</span>
                </div>
              ))}
            </div>
          </div>

          <hr className="border-gray-100 my-4" />

          <div>
            <h2 className="text-xs sm:text-sm font-bold text-[#1c1b1b] font-sans mb-1.5">Description</h2>
            <p className="text-xs text-gray-700 whitespace-pre-line leading-relaxed">
              {courseData?.description}
            </p>
          </div>
        </div>

        {/* Right column (~40%): video preview + purchase card */}
        <div className="w-full">
          <div className="lg:sticky lg:top-3 space-y-3">
            <CoursePlayer
              videoUrl={courseData?.demoUrl}
              title={courseData?.name}
            />

            <div className="border border-gray-200 rounded-xl p-3 space-y-2.5">
              <span className="text-[10px] font-bold uppercase tracking-wide text-gray-400">
                Pricing preview (how students will see it)
              </span>

              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-[#1c1b1b]">
                  {courseData?.price === 0 ? "Free" : "₹" + courseData?.price}
                </span>
                {hasDiscount && (
                  <>
                    <span className="text-xs text-gray-400 line-through">
                      ₹{courseData?.estimatedPrice}
                    </span>
                    <span className="text-xs font-bold text-[#7a8271]">
                      {discountPercentagePrice}% off
                    </span>
                  </>
                )}
              </div>

              <hr className="border-gray-100" />

              <div className="space-y-1 text-xs text-gray-600">
                <p>Source code included</p>
                <p>Full lifetime access</p>
                <p>Access on mobile and desktop</p>
                <p>Certificate of completion</p>
                <p>Premium support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {!hideNavButtons && (
        <div className="w-full flex justify-between items-center font-sans">
          <div
            className="w-full md:w-[180px] h-[45px] bg-white border border-gray-300 text-center text-black rounded-xl mt-8 cursor-pointer flex items-center justify-center font-bold hover:bg-gray-100 transition-all"
            onClick={() => prevButton()}
          >
            Previous
          </div>
          <div
            className="w-full md:w-[180px] h-[45px] bg-[#8f9785] hover:bg-[#7a8271] text-center text-white font-bold rounded-xl mt-8 cursor-pointer flex items-center justify-center transition-all"
            onClick={() => createCourse()}
          >
            {
              isEdit
                ? "Update Course"
                : "Create Course"
            }
          </div>
        </div>
      )}
    </div>
  );
};

export default CoursePreview;
