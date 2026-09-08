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

const fallbackCourses = [
  {
    _id: "fallback-1",
    name: "Full-Stack MERN Web Development Bootcamp",
    subTag: "Full-Stack Web Dev",
    subHeading: "Master React, Node.js, Express & MongoDB by building 5 enterprise production applications.",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=80",
    },
    ratings: 4.9,
    purchased: 1420,
    price: 499,
    estimatedPrice: 1999,
    courseData: new Array(48).fill(null),
  },
  {
    _id: "fallback-2",
    name: "Next.js 14 & React Masterclass with TypeScript",
    subTag: "React & Next.js",
    subHeading: "Build high-performance full-stack web apps with Server Components, App Router & Prisma ORM.",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80",
    },
    ratings: 5.0,
    purchased: 980,
    price: 599,
    estimatedPrice: 2499,
    courseData: new Array(36).fill(null),
  },
  {
    _id: "fallback-3",
    name: "Python for Data Science & Machine Learning",
    subTag: "Data & Machine Learning",
    subHeading: "Learn Pandas, NumPy, Scikit-Learn & PyTorch to solve real data analytics & AI problems.",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80",
    },
    ratings: 4.8,
    purchased: 2150,
    price: 399,
    estimatedPrice: 1499,
    courseData: new Array(52).fill(null),
  },
  {
    _id: "fallback-4",
    name: "UI/UX Design Masterclass: Figma to Real Code",
    subTag: "Product Design",
    subHeading: "Craft modern user interfaces in Figma and translate design systems directly into clean React code.",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&auto=format&fit=crop&q=80",
    },
    ratings: 4.9,
    purchased: 860,
    price: 299,
    estimatedPrice: 1199,
    courseData: new Array(30).fill(null),
  },
  {
    _id: "fallback-5",
    name: "Cloud Engineering & DevOps: Docker, Kubernetes & AWS",
    subTag: "Cloud & DevOps",
    subHeading: "Deploy, scale, and automate cloud infrastructure using Docker, Kubernetes, Terraform & AWS CI/CD.",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&auto=format&fit=crop&q=80",
    },
    ratings: 4.9,
    purchased: 1120,
    price: 699,
    estimatedPrice: 2999,
    courseData: new Array(42).fill(null),
  },
  {
    _id: "fallback-6",
    name: "Generative AI & LLM Engineering Bootcamp",
    subTag: "AI Engineering",
    subHeading: "Build autonomous AI agents, RAG applications & custom fine-tuned LLMs with LangChain & OpenAI.",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&auto=format&fit=crop&q=80",
    },
    ratings: 5.0,
    purchased: 1890,
    price: 799,
    estimatedPrice: 3499,
    courseData: new Array(40).fill(null),
  },
];

const Courses = (props: Props) => {
  const { data, isLoading } = useGetAlllUserCoursesQuery({});
  const [courses, setCourses] = useState<any[]>([]);

  useEffect(() => {
    if (data?.courses && data.courses.length > 0) {
      setCourses(data.courses);
    } else {
      setCourses(fallbackCourses);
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