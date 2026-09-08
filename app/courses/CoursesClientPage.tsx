/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useGetAlllUserCoursesQuery } from "@/redux/features/courses/coursesApi";
import { useGetHeroDataQuery } from "@/redux/features/layout/layoutApi";
import { useSearchParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import Loader from "../components/Loader/Loader";
import Header from "../components/Header";
import Heading from "../utils/Heading";
import CourseCard from "../components/Course/CourseCard";
import Footer from "../components/Footer/Footer";
import { FiBookOpen, FiSearch, FiX, FiFilter } from "react-icons/fi";

const CoursesClientPage = () => {
  const searchParams = useSearchParams();
  const search = searchParams?.get("title");
  // Category is derived straight from the URL (?category=...), the same
  // way `search` already is -- no local state, so a reload, a shared
  // link, or the browser's back/forward button all land on the same
  // selected category and filtered results instead of resetting to "All".
  const category = searchParams?.get("category") || "All";
  const router = useRouter();

  const { data, isLoading } = useGetAlllUserCoursesQuery(undefined, {});
  const { data: categoriesData } = useGetHeroDataQuery("Categories", {});

  const [route, setRoute] = useState("Login");
  const [open, setOpen] = useState(false);
  const [courses, setCourses] = useState<any[]>([]);

  useEffect(() => {
    if (!data?.courses) return;

    let filteredCourses = data.courses;

    if (search) {
      filteredCourses = filteredCourses.filter((item: any) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    } else if (category !== "All") {
      filteredCourses = filteredCourses.filter(
        (item: any) => item.categories === category
      );
    }

    setCourses(filteredCourses);
  }, [category, data, search]);

  const categories = categoriesData?.layout?.categories || [];

  const handleClearSearch = () => {
    router.push("/courses");
  };

  // Picking a category pushes ?category=<title> onto the URL (dropping
  // "All" back to a clean /courses) and clears any active text search --
  // the two filters are mutually exclusive, same as before, just URL-driven
  // now instead of local state. `scroll: false` keeps the page from
  // jumping to top on every pill click.
  const handleCategoryClick = (title: string) => {
    const params = new URLSearchParams(searchParams?.toString());
    params.delete("title");
    if (title === "All") {
      params.delete("category");
    } else {
      params.set("category", title);
    }
    const queryString = params.toString();
    router.push(queryString ? `/courses?${queryString}` : "/courses", {
      scroll: false,
    });
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <Header
            route={route}
            setRoute={setRoute}
            open={open}
            setOpen={setOpen}
            activeItem={1}
          />

          <div className="pt-20 pb-10">
            <div className="w-[92%] max-w-7xl mx-auto space-y-3.5">
              <Heading
                title={"All Courses - LearnNexus"}
                description={
                  "LearnNexus is a platform that provides a wide range of courses and resources for learning and self-improvement."
                }
                keywords={
                  "Programming,MERN,Redux,React,Nextjs,Machine learning,Data science"
                }
              />

              {/* ── Catalog Header ── */}
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-black tracking-tight">
                  Explore Courses
                </h1>
                <p className="text-xs text-gray-400 font-medium mt-0.5">
                  Discover expert-led courses across development, data science, AI &amp; design.
                </p>
              </div>

              {/* Search Active Alert Banner */}
              {search && (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-brand-sage/10 text-brand-sage border border-brand-sage/20 text-xs font-bold">
                  <FiSearch size={12} />
                  <span>Results for &quot;{search}&quot;</span>
                  <button
                    onClick={handleClearSearch}
                    className="ml-1 hover:text-black transition-colors p-0.5 rounded"
                  >
                    <FiX size={12} />
                  </button>
                </div>
              )}

              {/* ── Category Filter Pills Bar ── */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none select-none">
                <button
                  type="button"
                  onClick={() => handleCategoryClick("All")}
                  className={`h-8 px-3.5 rounded-full text-xs font-bold transition-all flex items-center justify-center flex-shrink-0 cursor-pointer ${
                    category === "All"
                      ? "bg-[#8f9785] text-white shadow-sm"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-brand-sage/40 hover:bg-gray-50"
                  }`}
                >
                  All
                </button>

                {categories.map((item: any, index: number) => {
                  const isSelected = category === item.title;
                  return (
                    <button
                      type="button"
                      key={index}
                      onClick={() => handleCategoryClick(item.title)}
                      className={`h-8 px-3.5 rounded-full text-xs font-bold transition-all flex items-center justify-center flex-shrink-0 cursor-pointer ${
                        isSelected
                          ? "bg-[#8f9785] text-white shadow-sm"
                          : "bg-white text-gray-600 border border-gray-200 hover:border-brand-sage/40 hover:bg-gray-50"
                      }`}
                    >
                      {item.title}
                    </button>
                  );
                })}
              </div>

              {/* ── Courses Grid ── */}
              {courses && courses.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center bg-gray-50/50 border border-dashed border-gray-200 rounded-2xl space-y-2.5">
                  <div className="w-12 h-12 rounded-full bg-brand-sage/10 text-brand-sage flex items-center justify-center">
                    <FiBookOpen size={20} />
                  </div>
                  <h3 className="text-sm font-bold text-black">No courses found</h3>
                  <p className="text-xs text-gray-500 max-w-sm leading-relaxed">
                    {search
                      ? `No course matched "${search}". Try searching for something else or clear your query.`
                      : "No course found in this category. Please choose another category."}
                  </p>
                  {search ? (
                    <button
                      onClick={handleClearSearch}
                      className="px-4 py-1.5 rounded-xl bg-[#8f9785] hover:bg-[#7a8271] text-white text-xs font-bold shadow-sm transition-all"
                    >
                      Clear Search
                    </button>
                  ) : (
                    <button
                      onClick={() => handleCategoryClick("All")}
                      className="px-4 py-1.5 rounded-xl bg-[#8f9785] hover:bg-[#7a8271] text-white text-xs font-bold shadow-sm transition-all"
                    >
                      View All Courses
                    </button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 pt-0">
                  {courses.map((item: any, index: number) => (
                    <CourseCard key={index} item={item} />
                  ))}
                </div>
              )}

            </div>
          </div>

          <Footer />
        </>
      )}
    </div>
  );
};

export default CoursesClientPage;
