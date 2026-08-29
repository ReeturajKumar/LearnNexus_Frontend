/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { FC } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiBookOpen, FiClock, FiStar, FiArrowRight } from "react-icons/fi";
import { FaHtml5, FaDraftingCompass, FaReact, FaPlay } from "react-icons/fa";

type Props = {
  avatar: string | null;
  user: any;
  courses?: any[];
};

// Fallback Continue Learning items (3 items for 3-column layout)
const CONTINUE_LEARNING_ITEMS = [
  {
    id: "1",
    title: "Advance UI/UX Design",
    category: "DESIGN",
    lessonsCompleted: 18,
    totalLessons: 40,
    progressPercent: 45,
    timeLeft: "2 hours left",
    icon: FaDraftingCompass,
  },
  {
    id: "2",
    title: "Basic Web Development",
    category: "DEVELOPMENT",
    lessonsCompleted: 18,
    totalLessons: 40,
    progressPercent: 45,
    timeLeft: "2 hours left",
    icon: FaHtml5,
  },
  {
    id: "3",
    title: "React & Next.js Masterclass",
    category: "FRONTEND",
    lessonsCompleted: 24,
    totalLessons: 30,
    progressPercent: 80,
    timeLeft: "1 hour left",
    icon: FaReact,
  },
];

// Fallback Recommended Courses (3 items for 3-column layout)
const RECOMMENDED_COURSES = [
  {
    id: "rec-1",
    title: "Webflow Tutorial: Build Your First Portfolio Website In a Minute",
    instructor: "Adam Smith",
    rating: 4.7,
    reviewsCount: 32,
    price: "$12.99",
    isNew: true,
    thumbnail: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80",
    duration: "9:32",
  },
  {
    id: "rec-2",
    title: "Basic To Advance Design System With UX Strategies",
    instructor: "Scott Warden",
    rating: 4.7,
    reviewsCount: 540,
    price: "$49.99",
    isNew: false,
    thumbnail: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80",
    duration: "9:32",
  },
  {
    id: "rec-3",
    title: "Fullstack Next.js & React Developer Masterclass",
    instructor: "Reeturaj Kumar",
    rating: 4.9,
    reviewsCount: 1280,
    price: "$29.99",
    isNew: true,
    thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80",
    duration: "14:20",
  },
];

const ProfileInfo: FC<Props> = ({ courses = [] }) => {
  // If user has real enrolled courses, map them to continue learning format
  const activeContinueCourses =
    courses.length > 0
      ? courses.slice(0, 3).map((c: any, index: number) => ({
          id: c._id || index.toString(),
          title: c.name || "Enrolled Course",
          category: c.categories || c.tags || "LEARNING",
          lessonsCompleted: c.courseData?.length ? Math.floor(c.courseData.length / 2) : 18,
          totalLessons: c.courseData?.length || 40,
          progressPercent: 50,
          timeLeft: "2 hours left",
          icon: index % 2 === 0 ? FaDraftingCompass : FaHtml5,
        }))
      : CONTINUE_LEARNING_ITEMS;

  return (
    <div className="w-full space-y-7 font-sans">

      {/* ── 1. Continue Learning ── */}
      <section className="space-y-3.5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-black text-black tracking-tight">
            Continue Learning
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
          {activeContinueCourses.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-brand-sage/30 transition-all duration-200 flex flex-col justify-between space-y-3"
              >
                {/* Icon + Title Header */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-sage/10 text-brand-sage flex items-center justify-center flex-shrink-0 shadow-sm border border-brand-sage/15">
                    <IconComp size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xs sm:text-sm font-bold text-black truncate leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">
                      {item.category}
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1.5">
                  <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="h-full bg-[#8f9785] rounded-full transition-all duration-500"
                      style={{ width: `${item.progressPercent}%` }}
                    />
                  </div>

                  {/* Meta info row */}
                  <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-gray-500 font-medium">
                    <span className="flex items-center gap-1">
                      <FiBookOpen size={12} className="text-gray-400" />
                      {item.lessonsCompleted}/{item.totalLessons} Lessons
                    </span>
                    <span className="flex items-center gap-1">
                      <FiClock size={12} className="text-gray-400" />
                      {item.timeLeft}
                    </span>
                  </div>
                </div>

                {/* Action CTA Link */}
                <div className="pt-1.5 border-t border-gray-50">
                  <Link
                    href={`/course-access/${item.id}`}
                    className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold text-brand-sage hover:text-[#7a8271] transition-colors group"
                  >
                    Resume Course
                    <FiArrowRight
                      size={13}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── 2. Recommended Courses For You ── */}
      <section className="space-y-3.5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-black text-black tracking-tight">
            Recommended Courses For You
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
          {RECOMMENDED_COURSES.map((course) => (
            <div
              key={course.id}
              className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-brand-sage/30 transition-all duration-200 group flex flex-col justify-between"
            >
              {/* Thumbnail Container with Video Overlay */}
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                <Image
                  src={course.thumbnail}
                  alt={course.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                />

                {/* Badge */}
                {course.isNew && (
                  <span className="absolute top-2.5 left-2.5 bg-brand-sage text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
                    New
                  </span>
                )}

                {/* Play bar overlay */}
                <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between text-white text-[10px] font-bold bg-black/50 backdrop-blur-md rounded-xl px-2.5 py-1 border border-white/10">
                  <div className="flex items-center gap-1.5">
                    <div className="w-4 h-4 rounded-full bg-white/25 flex items-center justify-center">
                      <FaPlay size={7} className="text-white ml-0.5" />
                    </div>
                    <span>3:50</span>
                  </div>
                  {/* Progress Line */}
                  <div className="flex-1 mx-2 bg-white/30 h-1 rounded-full overflow-hidden">
                    <div className="bg-white h-full w-1/3 rounded-full" />
                  </div>
                  <span>{course.duration}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between space-y-2.5">
                <div className="space-y-1">
                  <h3 className="text-xs sm:text-sm font-bold text-black leading-snug line-clamp-2 min-h-[36px] group-hover:text-brand-sage transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-[11px] text-gray-400 font-medium">
                    {course.instructor}
                  </p>
                </div>

                {/* Footer Rating & Price */}
                <div className="flex items-center justify-between pt-2 border-t border-gray-100 mt-auto">
                  <div className="flex items-center gap-1">
                    <FiStar size={13} className="text-amber-500 fill-amber-500" />
                    <span className="text-xs font-bold text-black">{course.rating}</span>
                    <span className="text-[11px] text-gray-400">({course.reviewsCount})</span>
                  </div>

                  <span className="text-xs sm:text-sm font-extrabold text-black">
                    {course.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default ProfileInfo;
