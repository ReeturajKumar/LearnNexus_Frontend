/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useGetAlllUserCoursesQuery } from "@/redux/features/courses/coursesApi";
import { useGetCategoriesQuery } from "@/redux/features/categories/categoriesApi";
import { useSearchParams, useRouter } from "next/navigation";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Loader from "../components/Loader/Loader";
import Header from "../components/Header";
import Heading from "../utils/Heading";
import CourseCard from "../components/Course/CourseCard";
import Footer from "../components/Footer/Footer";
import { FiBookOpen, FiSearch, FiX, FiMenu, FiMousePointer } from "react-icons/fi";
import {
  COURSE_EXPLORER_HINT_MS,
  COURSE_EXPLORER_OPEN_EVENT,
  COURSE_EXPLORER_PEEK_DELAY_MS,
  COURSE_EXPLORER_PEEK_MS,
  hasSeenCourseExplorerTour,
  hintCourseExplorer,
  markCourseExplorerTourSeen,
} from "../utils/courseExplorerEvents";
import CourseFilters, {
  applyCourseFilters,
  defaultCourseFilters,
  describeActiveCourseFilters,
  hasActiveCourseFilters,
  parseCourseFiltersFromParams,
  removeCourseFilter,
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
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // Mobile-only "click here" pointer; on md+ the FloatingSidebar draws it.
  const [hintVisible, setHintVisible] = useState(false);
  // False once the visitor takes the slider over themselves, which stops
  // the arrival tour from acting on it any further.
  const tourRunningRef = useRef(true);
  const cancelTour = () => {
    tourRunningRef.current = false;
  };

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
  const activeChips = useMemo(() => describeActiveCourseFilters(filters), [filters]);
  const activeFilterCount =
    filters.durations.length +
    filters.categories.length +
    filters.levels.length +
    filters.price.length +
    (filters.rating ? 1 : 0);

  // Close the slider automatically if the URL changes from under it
  // (e.g. back button) so it never gets stuck open on a stale filter set.
  // Compared by value: `searchParams` can come back as a new object with
  // the same query (hydration, re-renders), and that mustn't snap the
  // arrival peek shut.
  const currentQuery = searchParams?.toString() ?? "";
  const lastQueryRef = useRef(currentQuery);
  useEffect(() => {
    if (lastQueryRef.current === currentQuery) return;
    lastQueryRef.current = currentQuery;
    setSidebarOpen(false);
  }, [currentQuery]);

  // The trigger itself lives in the global FloatingSidebar (md and up);
  // it just fires this event, and the slider opens here.
  useEffect(() => {
    const openSidebar = () => {
      cancelTour();
      setSidebarOpen(true);
      setHintVisible(false);
    };
    window.addEventListener(COURSE_EXPLORER_OPEN_EVENT, openSidebar);
    return () => window.removeEventListener(COURSE_EXPLORER_OPEN_EVENT, openSidebar);
  }, []);

  // ── Arrival tour ──
  // Show the slider briefly on landing so its contents are discovered,
  // pull it back, then point at the button that brings it back. Runs once
  // per visit to the page; touching the slider cancels the rest.
  //
  // Only starts once the courses have loaded -- until then the <Loader />
  // is up and the slider isn't even rendered, so a peek fired earlier
  // would play out invisibly and still count as seen.
  useEffect(() => {
    if (isLoading) return;
    // One-time introduction: once it has run in this browser, arriving on
    // the page (or reloading it) is just an ordinary visit.
    if (hasSeenCourseExplorerTour()) {
      tourRunningRef.current = false;
      return;
    }

    let openTimer: ReturnType<typeof setTimeout> | undefined;
    let closeTimer: ReturnType<typeof setTimeout> | undefined;

    const startPeek = () => {
      openTimer = setTimeout(() => {
        if (!tourRunningRef.current) return;
        // Recorded the moment it is actually shown -- not before, so a
        // cancelled run (StrictMode's double effect, leaving the page
        // early) doesn't use it up, but a reload mid-peek won't replay it.
        markCourseExplorerTourSeen();
        setSidebarOpen(true);

        closeTimer = setTimeout(() => {
          // Someone who opened the slider themselves mid-peek shouldn't
          // have it yanked shut under them.
          if (!tourRunningRef.current) return;
          setSidebarOpen(false);
          setHintVisible(true);
          // The md+ pointer is drawn by the FloatingSidebar, next to the
          // button it's pointing at.
          hintCourseExplorer();
        }, COURSE_EXPLORER_PEEK_MS);
      }, COURSE_EXPLORER_PEEK_DELAY_MS);
    };

    // Opened in a background tab: hold the peek until it's looked at.
    const onVisible = () => {
      if (document.visibilityState !== "visible") return;
      document.removeEventListener("visibilitychange", onVisible);
      startPeek();
    };
    if (document.visibilityState === "visible") startPeek();
    else document.addEventListener("visibilitychange", onVisible);

    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      clearTimeout(openTimer);
      clearTimeout(closeTimer);
    };
  }, [isLoading]);

  // The pointer fades out on its own if it goes unclicked.
  useEffect(() => {
    if (!hintVisible) return;
    const timer = setTimeout(() => setHintVisible(false), COURSE_EXPLORER_HINT_MS);
    return () => clearTimeout(timer);
  }, [hintVisible]);

  // The slider sits over the page, so the grid behind it shouldn't scroll
  // while it's open.
  useEffect(() => {
    if (!sidebarOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [sidebarOpen]);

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
    setSidebarOpen(false);
  };

  const handleFiltersChange = (next: CourseFilterState) => {
    const params = new URLSearchParams(searchParams?.toString());
    const updated = writeCourseFiltersToParams(params, next);
    const queryString = updated.toString();
    router.push(queryString ? `/courses?${queryString}` : "/courses", { scroll: false });
  };

  const handleClearFilters = () => handleFiltersChange(defaultCourseFilters);

  const chipClass = (isSelected: boolean) =>
    `h-8 px-3.5 rounded-full text-xs font-bold transition-all flex items-center justify-center cursor-pointer ${
      isSelected
        ? "bg-[#8f9785] text-white shadow-sm"
        : "bg-white text-gray-600 border border-gray-200 hover:border-brand-sage/40 hover:bg-gray-50"
    }`;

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

          {/* ── Single column, capped at 7xl and centred: the filter rail
              is no longer inline, it slides in over the page from the
              left. ── */}
          <div className="pt-[72px] w-full pb-10 max-w-7xl mx-auto px-4 sm:px-6">
            <Heading
              title={"All Courses - LearnNexus"}
              description={
                "LearnNexus is a platform that provides a wide range of courses and resources for learning and self-improvement."
              }
              keywords={
                "Programming,MERN,Redux,React,Nextjs,Machine learning,Data science"
              }
            />

            {/* Kept for SEO and screen readers, but nothing is drawn where
                the catalog title used to sit. */}
            <h1 className="sr-only">Explore All Courses</h1>

            {/* ── Applied filters ──
                Takes the title's place, and only when something is
                actually filtering the grid; each chip drops its own
                selection. */}
            {activeChips.length > 0 && (
              <div className="pt-0 pb-2 flex flex-wrap items-center gap-2">
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={() => handleFiltersChange(removeCourseFilter(filters, chip))}
                    aria-label={`Remove filter ${chip.label}`}
                    className="h-7 pl-3 pr-2 rounded-full text-xs font-bold flex items-center gap-1.5 bg-[#8f9785] text-white shadow-sm hover:bg-[#7a8271] transition-all cursor-pointer"
                  >
                    {chip.label}
                    <FiX size={12} />
                  </button>
                ))}

                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="h-7 px-3 rounded-full text-xs font-bold text-gray-500 hover:text-black hover:bg-gray-50 border border-gray-200 transition-all cursor-pointer"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* ── Top bar ──
                On md and up the slider is opened from the floating edge
                sidebar, so this bar only exists there to carry an active
                search; below md, where that sidebar is hidden, it also
                holds the trigger. */}
            <div
              className={`sticky top-[60px] z-30 bg-white border-b border-gray-100 py-3 flex items-center gap-2 ${
                search ? "" : "md:hidden"
              }`}
            >
              <div className="md:hidden relative flex-shrink-0">
                {/* Arrival pointer -- md+ gets its own beside the floating
                    sidebar button. */}
                {hintVisible && (
                  <div className="absolute left-0 top-full mt-2 z-20 flex items-center gap-1.5 pointer-events-none animate-bounce">
                    <FiMousePointer className="w-4 h-4 text-[#8f9785]" />
                    <span className="px-2 py-1 rounded-lg bg-[#8f9785] text-white text-[10px] font-bold shadow-sm whitespace-nowrap">
                      Click here for more options
                    </span>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => {
                    cancelTour();
                    setSidebarOpen(true);
                    setHintVisible(false);
                  }}
                  aria-label="Open explore courses panel"
                  className="h-8 px-3.5 rounded-full text-xs font-bold flex items-center gap-1.5 bg-white text-gray-600 border border-gray-200 hover:border-brand-sage/40 hover:bg-gray-50 cursor-pointer"
                >
                  <FiMenu size={14} />
                  Explore Courses
                  {activeFilterCount > 0 && (
                    <span className="min-w-[16px] h-4 px-1 rounded-full bg-[#8f9785] text-white text-[9px] font-bold flex items-center justify-center">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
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
            </div>

            <div className="pt-2">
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
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-5">
                  {courses.map((item: any, index: number) => (
                    <CourseCard key={index} item={item} />
                  ))}
                </div>
              )}
            </div>
          </div>

          <Footer />

          {/* ── Explore Courses slider ──
              Always mounted so opening and closing both animate; when shut
              it's parked off-screen and ignores pointer events. */}
          <div
            className={`fixed inset-0 z-50 ${sidebarOpen ? "" : "pointer-events-none"}`}
            aria-hidden={!sidebarOpen}
          >
            <div
              className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ease-out ${
                sidebarOpen ? "opacity-100" : "opacity-0"
              }`}
              onClick={() => setSidebarOpen(false)}
            />
            <aside
              className={`absolute inset-y-0 left-0 w-[86%] max-w-sm bg-white shadow-xl flex flex-col transition-transform duration-300 ease-out ${
                sidebarOpen ? "translate-x-0" : "-translate-x-full"
              }`}
            >
              <div className="flex items-center justify-between gap-2 px-4 pt-4 pb-3 border-b border-gray-100 flex-shrink-0">
                <h2 className="text-sm font-black text-black tracking-tight">
                  Explore Courses
                </h2>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close explore courses panel"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100 cursor-pointer"
                >
                  <FiX size={18} />
                </button>
              </div>

              {/* ── Categories ── moved off the courses page and into the
                  slider; picking one applies straight away and closes. */}
              <div className="flex-shrink-0 px-4 py-3 border-b border-gray-100 max-h-[40vh] overflow-y-auto">
                <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-wider mb-2">
                  Categories
                </h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleCategoryClick("All")}
                    className={chipClass(filters.categories.length === 0)}
                  >
                    All
                  </button>

                  {categories.map((item: any, index: number) => {
                    const isSelected =
                      filters.categories.length === 1 &&
                      filters.categories[0] === item.title;
                    return (
                      <button
                        type="button"
                        key={index}
                        onClick={() => handleCategoryClick(item.title)}
                        className={chipClass(isSelected)}
                      >
                        {item.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* CourseFilters lays itself out as title / scrollable
                  options / pinned Clear + Apply buttons -- applying (or
                  clearing) also closes the slider via onApplied. */}
              <div className="flex-1 min-h-0 px-4 py-3">
                <CourseFilters
                  baseCourses={baseCourses}
                  filters={filters}
                  onChange={handleFiltersChange}
                  onApplied={() => setSidebarOpen(false)}
                />
              </div>
            </aside>
          </div>
        </>
      )}
    </div>
  );
};

export default CoursesClientPage;
