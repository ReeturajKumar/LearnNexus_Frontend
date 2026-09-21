/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useGetAlllUserCoursesQuery } from "@/redux/features/courses/coursesApi";
import { useGetCategoriesQuery } from "@/redux/features/categories/categoriesApi";
import { useSearchParams, useRouter } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
import Loader from "../components/Loader/Loader";
import Header from "../components/Header";
import Heading from "../utils/Heading";
import CourseCard from "../components/Course/CourseCard";
import Footer from "../components/Footer/Footer";
import { FiBookOpen, FiSearch, FiX, FiFilter } from "react-icons/fi";
import CourseFilters, {
  applyCourseFilters,
  defaultCourseFilters,
  hasActiveCourseFilters,
  parseCourseFiltersFromParams,
  writeCourseFiltersToParams,
  CourseFilterState,
} from "../components/Course/CourseFilters";

const CoursesClientPage = () => {
  const searchParams = useSearchParams();
  const search = searchParams?.get("title");
  const router = useRouter();

  const { data, isLoading } = useGetAlllUserCoursesQuery(undefined, {});
  const { data: categoriesData } = useGetCategoriesQuery({});

  const [route, setRoute] = useState("Login");
  const [open, setOpen] = useState(false);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  // Filters (rating, duration, topic, subcategory, level, price) all live
  // in the URL, the same way `search` already did -- a reload, a shared
  // link, or the browser's back/forward button land on the same result set.
  const filters = useMemo(
    () => parseCourseFiltersFromParams(new URLSearchParams(searchParams?.toString())),
    [searchParams]
  );

  // Search and the Courses quick-pills are mutually exclusive, same as
  // before: typing a search clears the category pick. Everything else
  // (rating/duration/level/price, and Courses when there's no active
  // search) narrows down from there.
  const baseCourses = useMemo(() => {
    if (!data?.courses) return [];
    if (search) {
      return data.courses.filter((item: any) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    return data.courses;
  }, [data, search]);

  const courses = useMemo(
    () => applyCourseFilters(baseCourses, filters, null),
    [baseCourses, filters]
  );

  const categories = categoriesData?.categories || [];
  const activeFilterCount =
    filters.durations.length +
    filters.categories.length +
    filters.levels.length +
    filters.price.length +
    (filters.rating ? 1 : 0);

  // Close the mobile drawer automatically if the URL changes from under it
  // (e.g. back button) so it never gets stuck open on a stale filter set.
  useEffect(() => {
    setFilterDrawerOpen(false);
  }, [searchParams]);

  const handleClearSearch = () => {
    router.push("/courses");
  };

  const handleCategoryClick = (title: string) => {
    const params = new URLSearchParams(searchParams?.toString());
    params.delete("title");
    const nextFilters: CourseFilterState = {
      ...filters,
      categories: title === "All" ? [] : [title],
    };
    const updated = writeCourseFiltersToParams(params, nextFilters);
    const queryString = updated.toString();
    router.push(queryString ? `/courses?${queryString}` : "/courses", { scroll: false });
  };

  const handleFiltersChange = (next: CourseFilterState) => {
    const params = new URLSearchParams(searchParams?.toString());
    const updated = writeCourseFiltersToParams(params, next);
    const queryString = updated.toString();
    router.push(queryString ? `/courses?${queryString}` : "/courses", { scroll: false });
  };

  const handleClearFilters = () => handleFiltersChange(defaultCourseFilters);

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

          {/* ── Two-pane layout: a full-height filter rail alongside the
              course grid, the whole thing capped to a comfortable 7xl
              reading width instead of stretching edge-to-edge. ── */}
          <div className="pt-20 max-w-7xl mx-auto flex">
            <aside className="hidden lg:flex lg:flex-col w-72 flex-shrink-0 border-r border-gray-200 bg-white sticky top-20 h-[calc(100vh-5rem)] pl-5 pr-6 pt-1 pb-4">
              <CourseFilters
                baseCourses={baseCourses}
                filters={filters}
                onChange={handleFiltersChange}
              />
            </aside>

            <div className="flex-1 min-w-0 px-[4%] sm:px-6 lg:px-8 pb-10 space-y-3.5">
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

              {/* ── Category Filter Pills Bar + Mobile Filter Trigger ── */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none select-none flex-1">
                  <button
                    type="button"
                    onClick={() => handleCategoryClick("All")}
                    className={`h-8 px-3.5 rounded-full text-xs font-bold transition-all flex items-center justify-center flex-shrink-0 cursor-pointer ${
                      filters.categories.length === 0
                        ? "bg-[#8f9785] text-white shadow-sm"
                        : "bg-white text-gray-600 border border-gray-200 hover:border-brand-sage/40 hover:bg-gray-50"
                    }`}
                  >
                    All
                  </button>

                  {categories.map((item: any, index: number) => {
                    const isSelected =
                      filters.categories.length === 1 && filters.categories[0] === item.title;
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

                {/* Filters trigger -- sidebar is static on lg+, this opens
                    the same filter set as a slide-over drawer below lg. */}
                <button
                  type="button"
                  onClick={() => setFilterDrawerOpen(true)}
                  className="lg:hidden relative h-8 px-3 rounded-full text-xs font-bold flex items-center gap-1.5 flex-shrink-0 bg-white text-gray-600 border border-gray-200 hover:border-brand-sage/40 hover:bg-gray-50 cursor-pointer"
                >
                  <FiFilter size={12} />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="min-w-[16px] h-4 px-1 rounded-full bg-[#8f9785] text-white text-[9px] font-bold flex items-center justify-center">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
              </div>

              {/* ── Courses grid ── */}
              {courses && courses.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center bg-gray-50/50 border border-dashed border-gray-200 rounded-2xl space-y-2.5">
                  <div className="w-12 h-12 rounded-full bg-brand-sage/10 text-brand-sage flex items-center justify-center">
                    <FiBookOpen size={20} />
                  </div>
                  <h3 className="text-sm font-bold text-black">No courses found</h3>
                  <p className="text-xs text-gray-500 max-w-sm leading-relaxed">
                    {search
                      ? `No course matched "${search}". Try searching for something else or clear your query.`
                      : hasActiveCourseFilters(filters)
                      ? "No course matches the selected filters. Try clearing a few."
                      : "No course found in this category. Please choose another category."}
                  </p>
                  {search ? (
                    <button
                      onClick={handleClearSearch}
                      className="px-4 py-1.5 rounded-xl bg-[#8f9785] hover:bg-[#7a8271] text-white text-xs font-bold shadow-sm transition-all"
                    >
                      Clear Search
                    </button>
                  ) : hasActiveCourseFilters(filters) ? (
                    <button
                      onClick={handleClearFilters}
                      className="px-4 py-1.5 rounded-xl bg-[#8f9785] hover:bg-[#7a8271] text-white text-xs font-bold shadow-sm transition-all"
                    >
                      Clear Filters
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
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
                  {courses.map((item: any, index: number) => (
                    <CourseCard key={index} item={item} />
                  ))}
                </div>
              )}
            </div>
          </div>

          <Footer />

          {/* ── Mobile filter drawer ── */}
          {filterDrawerOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div
                className="absolute inset-0 bg-black/40"
                onClick={() => setFilterDrawerOpen(false)}
              />
              <div className="absolute inset-y-0 left-0 w-[86%] max-w-sm bg-white shadow-xl flex flex-col">
                <div className="flex items-center justify-end px-3 pt-3 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => setFilterDrawerOpen(false)}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100"
                  >
                    <FiX size={18} />
                  </button>
                </div>
                {/* CourseFilters lays itself out as title / scrollable
                    options / pinned Clear + Apply buttons -- applying (or
                    clearing) also closes the drawer via onApplied. */}
                <div className="flex-1 min-h-0 px-3 pb-3">
                  <CourseFilters
                    baseCourses={baseCourses}
                    filters={filters}
                    onChange={handleFiltersChange}
                    onApplied={() => setFilterDrawerOpen(false)}
                  />
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default CoursesClientPage;
