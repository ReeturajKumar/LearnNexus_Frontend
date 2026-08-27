/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { useGetAlllUserCoursesQuery } from "@/redux/features/courses/coursesApi";
import React, { useEffect, useState } from "react";
import CourseCard from "../Course/CourseCard";
import SectionSkeleton from "../Loader/SectionSkeleton";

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
  {
    _id: "fallback-7",
    name: "Cybersecurity & Ethical Hacking Masterclass 2026",
    subTag: "Security & Hacking",
    subHeading: "Learn network security, penetration testing, vulnerability assessment & defense strategy.",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=80",
    },
    ratings: 4.8,
    purchased: 740,
    price: 450,
    estimatedPrice: 1799,
    courseData: new Array(35).fill(null),
  },
  {
    _id: "fallback-8",
    name: "iOS & Android Mobile App Development with React Native",
    subTag: "Cross-Platform Mobile",
    subHeading: "Build native iOS & Android applications from a single codebase using React Native & Expo.",
    thumbnail: {
      url: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&auto=format&fit=crop&q=80",
    },
    ratings: 4.9,
    purchased: 1290,
    price: 499,
    estimatedPrice: 1999,
    courseData: new Array(38).fill(null),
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
    <section className="w-full max-w-7xl mx-auto px-3 max-[360px]:px-2.5 sm:px-6 lg:px-8 mt-6 sm:mt-14 pt-4 sm:pt-8 pb-2 sm:pb-4">
      {/* Section Header */}
      <div className="w-full mb-3 text-left">
        <h2 className="text-xl max-[360px]:text-lg sm:text-3xl lg:text-4xl font-extrabold text-black tracking-tight leading-tight">
          Explore Popular <span className="text-brand-sage">Courses</span>
        </h2>
        <p className="text-xs sm:text-base text-gray-600 font-medium mt-0.5 leading-normal">
          Choose from top-rated programs designed to accelerate your career.
        </p>
      </div>

      {/* Course Cards Grid (1 column on mobile, 2 on tablet 768px+, 3 on desktop 1000px+) */}
      <div className="grid grid-cols-1 min-[768px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-5 sm:gap-6 items-stretch">
        {courses &&
          courses.slice(0, 6).map((item: any, index: number) => (
            <CourseCard key={item._id || index} item={item} />
          ))}
      </div>
    </section>
  );
};

export default Courses;