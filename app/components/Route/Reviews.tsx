/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useMemo } from "react";
import Link from "next/link";
import { FiArrowUpRight, FiMessageSquare } from "react-icons/fi";
import ReviewsCard from "./ReviewsCard";
import Image from "next/image";
import { useGetPlatformReviewsQuery } from "@/redux/features/platformReview/platformReviewApi";
import staticReviews from "./staticReviews";

const roleLabel = (role: string) => {
  if (role === "educator") return "Educator";
  if (role === "admin") return "Admin";
  return "Student";
};

// "Sep 2026" -- fills the card's secondary footer slot, which for course
// reviews holds the course name (a platform review isn't tied to one).
const monthLabel = (date: string) =>
  date
    ? new Date(date).toLocaleDateString("en-US", { month: "short", year: "numeric" })
    : "";

// Enough to fill all three marquee columns; the endpoint caps limit at 50.
const REVIEWS_LIMIT = 50;

const Reviews = () => {
  // Public platform reviews -- what people say about LearnNexus itself,
  // left via the floating "Give Us Rating" button. No auth needed to read.
  const { data } = useGetPlatformReviewsQuery({ limit: REVIEWS_LIMIT });

  // Reshaped into the fields ReviewsCard renders, then followed by the
  // seed testimonials -- real reviews lead, the static set keeps the
  // marquee full behind them.
  const reviews = useMemo(() => {
    const rawReviews: any[] = data?.reviews || [];
    const liveReviews = rawReviews.map((review) => ({
      name: review.name,
      avatar: review.avatar,
      profession: roleLabel(review.role),
      company: monthLabel(review.createdAt),
      comment: review.comment,
      rating: review.rating,
    }));
    return [...liveReviews, ...staticReviews];
  }, [data]);

  // Spread reviews across 3 columns round-robin so each marquee shows a
  // different mix rather than repeating the same slice.
  const columns = useMemo(() => {
    const cols: any[][] = [[], [], []];
    reviews.forEach((review, index) => cols[index % 3].push(review));
    return cols;
  }, [reviews]);

  return (
    <section className="w-full max-w-7xl mx-auto px-3 max-[360px]:px-2.5 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-8 sm:pb-14 lg:pb-16">
      {/* Header Container: Stacked on mobile (<768px), Side-by-Side on Tablet/Desktop (768px+) */}
      <div className="flex flex-col min-[768px]:flex-row items-center justify-between gap-6 sm:gap-8 lg:gap-12 mb-2 sm:mb-4">

        {/* Left Side (768px+): Title & Subtitle Header */}
        <div className="w-full min-[768px]:w-1/2 text-center min-[768px]:text-left font-sans">
          <h2 className="text-base sm:text-lg min-[768px]:text-2xl lg:text-4xl font-extrabold text-black tracking-tight leading-tight">
            Our Students Are <span className="text-brand-sage">Our Strength </span>
            <span className="block min-[640px]:inline min-[768px]:block lg:inline mt-0 min-[640px]:ml-1">
              See What They Say About Us
            </span>
          </h2>
          <p className="mt-2 sm:mt-3 text-slate-custom text-xs sm:text-sm md:text-base font-medium leading-relaxed">
            We take pride in the impact we make. Our students&apos; success speaks for itself,
            with real testimonials showcasing how our platform has transformed their learning journey.
          </p>

          {/* Action Buttons Row - Both buttons in 1 single line across all screen ratios */}
          <div className="mt-3 sm:mt-5 flex items-center justify-center min-[768px]:justify-start gap-2 sm:gap-3 w-full">
            <Link
              href="/courses"
              className="flex-1 sm:flex-none bg-black hover:bg-brand-sage text-white font-bold px-2.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-sm transition-all duration-300 flex items-center justify-center gap-1 sm:gap-2 shadow-sm cursor-pointer whitespace-nowrap text-center"
            >
              Explore All Courses
              <FiArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
            </Link>
            <Link
              href="/about"
              className="flex-1 sm:flex-none bg-white hover:bg-black hover:text-white text-black font-bold px-2.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm border border-gray-300 transition-all duration-300 flex items-center justify-center gap-1 sm:gap-2 cursor-pointer shadow-sm whitespace-nowrap text-center"
            >
              Learn About Us
              <FiMessageSquare className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
            </Link>
          </div>
        </div>

        {/* Right Side (768px+): Image Banner */}
        <div className="w-full min-[768px]:w-1/2 flex justify-center min-[768px]:justify-end">
          <Image
            src={require("../../../public/assets/Business.png")}
            width={600}
            height={600}
            alt="Reviews"
            className="rounded-2xl w-full max-w-[260px] sm:max-w-[420px] min-[768px]:max-w-[480px] lg:max-w-[540px] object-cover"
          />
        </div>
      </div>

      {/* No loading or empty state: the seed testimonials mean there is
          always something to show, and live reviews slot in above them
          once the request resolves. */}
      {/* Vertical Marquee Grid Container (Straight Alignment) */}
      <div className="relative w-full max-w-7xl mx-auto h-[380px] sm:h-[430px] lg:h-[470px] overflow-hidden py-0">

        {/* Subtle fading top and bottom gradient masks */}
        <div className="absolute top-0 left-0 right-0 h-6 sm:h-8 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-10 sm:h-14 bg-gradient-to-t from-white via-white/80 to-transparent z-10 pointer-events-none" />

        {/* Straight Vertical Marquee Grid */}
        <div className="w-full h-full mx-auto px-2 sm:px-4">
          <div className="grid grid-cols-1 min-[768px]:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 items-start h-full">

            {/* Column 1: Upward Infinite Marquee */}
            {columns[0].length > 0 && (
              <div className="overflow-hidden h-full">
                <div className="animate-vertical-marquee-up gap-4 sm:gap-6 py-2">
                  {[...columns[0], ...columns[0]].map((item, idx) => (
                    <ReviewsCard item={item} key={`col1-${idx}`} />
                  ))}
                </div>
              </div>
            )}

            {/* Column 2: Downward Infinite Marquee */}
            {columns[1].length > 0 && (
              <div className="overflow-hidden h-full hidden min-[768px]:block">
                <div className="animate-vertical-marquee-down gap-4 sm:gap-6 py-2">
                  {[...columns[1], ...columns[1]].map((item, idx) => (
                    <ReviewsCard item={item} key={`col2-${idx}`} />
                  ))}
                </div>
              </div>
            )}

            {/* Column 3: Upward Infinite Marquee */}
            {columns[2].length > 0 && (
              <div className="overflow-hidden h-full hidden lg:block">
                <div className="animate-vertical-marquee-up gap-4 sm:gap-6 py-2">
                  {[...columns[2], ...columns[2]].map((item, idx) => (
                    <ReviewsCard item={item} key={`col3-${idx}`} />
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
