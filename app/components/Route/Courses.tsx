/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { useGetAlllUserCoursesQuery } from "@/redux/features/courses/coursesApi";
import React, { useEffect, useState } from "react";
import CourseCard from "../Course/CourseCard";
import SectionSkeleton from "../Loader/SectionSkeleton";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

type Props = {};

const Courses = (props: Props) => {
  const { data, isLoading } = useGetAlllUserCoursesQuery({});
  const [courses, setCourses] = useState<any[]>([]);

  useEffect(() => {
    if (data?.courses) {
      setCourses(data.courses);
    }
  }, [data]);

  if (isLoading) {
    return <SectionSkeleton rows={4} />;
  }

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 font-sans select-none">
      
      {/* Section Header with View All Link */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-black tracking-tight leading-tight">
            Explore Popular <span className="text-[#8f9785]">Courses</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-medium mt-0.5">
            Choose from top-rated programs designed to accelerate your career.
          </p>
        </div>

        <Link
          href="/courses"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#8f9785] hover:text-[#7a8271] transition-colors group flex-shrink-0"
        >
          View All Courses
          <FiArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Responsive Course Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 items-stretch">
        {courses &&
          courses.slice(0, 8).map((item: any, index: number) => (
            <CourseCard key={item._id || index} item={item} />
          ))}
      </div>
    </section>
  );
};

export default Courses;