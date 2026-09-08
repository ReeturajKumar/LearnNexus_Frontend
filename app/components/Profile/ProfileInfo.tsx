/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { FC } from "react";
import Image from "next/image";
import Link from "next/link";
import { format } from "timeago.js";
import { FiBookOpen, FiClock, FiArrowRight, FiTag } from "react-icons/fi";
import { FaPlay } from "react-icons/fa";
import CourseCard from "../Course/CourseCard";

type Props = {
  avatar: string | null;
  user: any;
  courses?: any[];
  allCourses?: any[];
};

// Punctuation/spacing-insensitive key: "Node.js", "node js" and "Nodejs"
// all normalize to "nodejs", so tag/skill spelling differences don't
// block a match.
const normalize = (value: any) =>
  String(value ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "");

// Maps a normalized skill/tag token to the broader concept(s) it implies,
// so "js" reads as JavaScript, "web dev" as web development, and a
// React/Next.js learner is understood to also know web development.
// Anything not listed here just maps to itself -- extend this as new
// tags/skills show up in the catalog.
const CONCEPT_ALIASES: Record<string, string[]> = {
  js: ["javascript", "webdevelopment"],
  javascript: ["javascript", "webdevelopment"],
  es6: ["javascript", "webdevelopment"],
  ecmascript: ["javascript", "webdevelopment"],
  ts: ["typescript", "javascript", "webdevelopment"],
  typescript: ["typescript", "javascript", "webdevelopment"],
  node: ["nodejs", "backend"],
  nodejs: ["nodejs", "backend"],
  express: ["nodejs", "backend"],
  expressjs: ["nodejs", "backend"],
  next: ["nextjs", "react", "webdevelopment"],
  nextjs: ["nextjs", "react", "webdevelopment"],
  react: ["react", "webdevelopment"],
  reactjs: ["react", "webdevelopment"],
  reactnative: ["react", "mobile"],
  webdev: ["webdevelopment"],
  webdevelopment: ["webdevelopment"],
  frontend: ["webdevelopment"],
  html: ["webdevelopment"],
  css: ["webdevelopment"],
  tailwind: ["css", "webdevelopment"],
  tailwindcss: ["css", "webdevelopment"],
  backend: ["backend"],
  backenddevelopment: ["backend"],
  python: ["python"],
  py: ["python"],
  django: ["python", "backend"],
  flask: ["python", "backend"],
  devops: ["devops"],
  cicd: ["devops"],
  docker: ["devops"],
  kubernetes: ["devops"],
  k8s: ["devops"],
  ui: ["uiuxdesign"],
  ux: ["uiuxdesign"],
  uiux: ["uiuxdesign"],
  uiuxdesign: ["uiuxdesign"],
  figma: ["uiuxdesign"],
};

// Expand a raw skill/tag string to the set of concept keys it stands for.
// Unknown terms fall back to their own normalized form.
const toConcepts = (raw: any): string[] => {
  const n = normalize(raw);
  if (!n) return [];
  return CONCEPT_ALIASES[n] ?? [n];
};

// One "tag unit" per distinct concept signature -- "JS" and "JavaScript",
// "web dev" and "web development" collapse to a single unit, so repeated
// synonyms don't inflate the denominator. Admins enter tags as one
// free-text field ("MERN Stack, Nextjs, Tailwindcss"), so we split on
// commas too. Category is NOT included -- course tags vs. skills only.
const buildTagUnits = (course: any): string[][] => {
  const rawTags = Array.isArray(course.tags) ? course.tags : [course.tags];
  const seen = new Set<string>();
  return rawTags
    .filter(Boolean)
    .flatMap((entry: any) => String(entry).split(","))
    .map((tag: string) => toConcepts(tag))
    .filter((concepts: string[]) => {
      if (concepts.length === 0) return false;
      const sig = [...concepts].sort().join("|");
      if (seen.has(sig)) return false;
      seen.add(sig);
      return true;
    });
};

// A course is recommended only when MORE THAN 70% of its de-duplicated
// tag units are covered by the student's skills.
const MATCH_THRESHOLD = 0.7;

const ProfileInfo: FC<Props> = ({ user, courses = [], allCourses = [] }) => {
  // Real watch history takes priority -- it reflects exactly what this
  // learner actually pressed play on, most-recent-first, kept live by
  // updateRecentlyWatched every time a lesson is opened. If there's no
  // watch history yet but the learner is enrolled somewhere, fall back to
  // their real enrolled courses (no fabricated progress/lesson data --
  // only fields the backend actually has). If there's neither, show a
  // clear empty state instead of placeholder content.
  const recentlyWatched: any[] = user?.recentlyWatched || [];

  // Recommended Courses -- driven entirely by matching the student's own
  // "Skills & Topics" against each course's tags (via CONCEPT_ALIASES, so
  // synonyms/abbreviations line up). No fallback list: a course only shows
  // up here when >70% of its de-duplicated tag units are covered by a
  // concept the student's skills imply.
  const rawSkills: string[] = (user?.skills || []).filter(Boolean);
  // Every concept the student's skills imply -- e.g. React + Next.js also
  // bring in "webdevelopment".
  const studentConcepts = new Set<string>(rawSkills.flatMap(toConcepts));
  const enrolledCourseIds = new Set(courses.map((c: any) => c._id));

  const recommendedCourses = studentConcepts.size
    ? allCourses
        .filter((c: any) => !enrolledCourseIds.has(c._id))
        .map((c: any) => {
          const tagUnits = buildTagUnits(c);
          const matched = tagUnits.filter((concepts) =>
            concepts.some((concept) => studentConcepts.has(concept))
          );
          // Tag coverage: matched tag units / total tag units. No tags -> 0.
          const score = tagUnits.length ? matched.length / tagUnits.length : 0;
          return { course: c, score };
        })
        .filter((entry) => entry.score > MATCH_THRESHOLD)
        .sort(
          (a, b) =>
            b.score - a.score ||
            (b.course.ratings || 0) - (a.course.ratings || 0)
        )
    : [];

  return (
    <div className="w-full space-y-7 font-sans">

      {/* ── 1. Continue Learning / Recently Watched ── */}
      <section className="space-y-3.5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-black text-black tracking-tight">
            {recentlyWatched.length > 0 ? "Recently Watched" : "Continue Learning"}
          </h2>
        </div>

        {recentlyWatched.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {recentlyWatched.map((item) => (
              <div
                key={`${item.courseId}-${item.contentId}`}
                className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-brand-sage/30 transition-all duration-200 flex flex-col justify-between space-y-3"
              >
                {/* Icon/Thumbnail + Title Header */}
                <div className="flex items-center gap-3">
                  {item.thumbnail ? (
                    <div className="relative w-10 h-10 rounded-xl overflow-hidden flex-shrink-0 shadow-sm border border-brand-sage/15">
                      <Image src={item.thumbnail} alt="" fill className="object-cover" />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-xl bg-brand-sage/10 text-brand-sage flex items-center justify-center flex-shrink-0 shadow-sm border border-brand-sage/15">
                      <FaPlay size={14} />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xs sm:text-sm font-bold text-black truncate leading-snug">
                      {item.lessonTitle || "Lesson"}
                    </h3>
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-0.5 truncate">
                      {item.courseName || "Course"}
                    </p>
                  </div>
                </div>

                {/* Meta info row */}
                <div className="flex items-center text-[10px] sm:text-[11px] text-gray-500 font-medium">
                  <span className="flex items-center gap-1">
                    <FiClock size={12} className="text-gray-400" />
                    Watched {item.watchedAt ? format(item.watchedAt) : "recently"}
                  </span>
                </div>

                {/* Action CTA Link */}
                <div className="pt-1.5 border-t border-gray-50">
                  <Link
                    href={`/course-access/${item.courseId}`}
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
            ))}
          </div>
        ) : courses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
            {courses.slice(0, 3).map((c: any) => {
              const totalLessons = c.courseData?.length ?? 0;
              return (
                <div
                  key={c._id}
                  className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-brand-sage/30 transition-all duration-200 flex flex-col justify-between space-y-3"
                >
                  {/* Icon + Title Header */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-sage/10 text-brand-sage flex items-center justify-center flex-shrink-0 shadow-sm border border-brand-sage/15">
                      <FiBookOpen size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xs sm:text-sm font-bold text-black truncate leading-snug">
                        {c.name || "Untitled Course"}
                      </h3>
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-0.5 truncate">
                        {c.categories || "GENERAL"}
                      </p>
                    </div>
                  </div>

                  {/* Meta info row -- only real fields, no fabricated progress */}
                  <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-gray-500 font-medium">
                    <span className="flex items-center gap-1">
                      <FiBookOpen size={12} className="text-gray-400" />
                      {totalLessons} Lesson{totalLessons === 1 ? "" : "s"}
                    </span>
                    <span className="text-gray-400">Not started yet</span>
                  </div>

                  {/* Action CTA Link */}
                  <div className="pt-1.5 border-t border-gray-50">
                    <Link
                      href={`/course-access/${c._id}`}
                      className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold text-brand-sage hover:text-[#7a8271] transition-colors group"
                    >
                      Start Course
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
        ) : (
          /* Clear empty state -- no watch history, no enrollments, so
             there's genuinely nothing to show. No fabricated content. */
          <div className="flex flex-col items-center justify-center text-center py-6 px-6 bg-gray-50/60 border border-dashed border-gray-200 rounded-2xl">
            <div className="w-10 h-10 rounded-full bg-brand-sage/10 text-brand-sage flex items-center justify-center mb-2">
              <FiBookOpen size={17} />
            </div>
            <h3 className="text-sm font-bold text-black mb-1">No learning activity yet</h3>
            <p className="text-xs text-gray-500 max-w-xs mb-4">
              You haven&apos;t enrolled in or started any courses yet. Browse the
              catalog and open a lesson to see it show up here.
            </p>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8f9785] hover:bg-[#7a8271] text-white font-bold text-xs transition-all duration-200"
            >
              Browse Courses
              <FiArrowRight size={13} />
            </Link>
          </div>
        )}
      </section>

      {/* ── 2. Recommended Courses For You -- shown only when >70% of a
              course's tag units are covered by the student's own
              Skills & Topics (synonym-aware, see CONCEPT_ALIASES) ── */}
      <section className="space-y-3.5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-black text-black tracking-tight">
            Recommended Courses For You
          </h2>
        </div>

        {rawSkills.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-6 px-6 bg-gray-50/60 border border-dashed border-gray-200 rounded-2xl">
            <div className="w-10 h-10 rounded-full bg-brand-sage/10 text-brand-sage flex items-center justify-center mb-2">
              <FiTag size={17} />
            </div>
            <h3 className="text-sm font-bold text-black mb-1">No skills added yet</h3>
            <p className="text-xs text-gray-500 max-w-xs">
              Add a few skills or topics to your profile (via Edit Profile) and
              we&apos;ll recommend courses that actually match them.
            </p>
          </div>
        ) : recommendedCourses.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-6 px-6 bg-gray-50/60 border border-dashed border-gray-200 rounded-2xl">
            <div className="w-10 h-10 rounded-full bg-brand-sage/10 text-brand-sage flex items-center justify-center mb-2">
              <FiTag size={17} />
            </div>
            <h3 className="text-sm font-bold text-black mb-1">No matching courses right now</h3>
            <p className="text-xs text-gray-500 max-w-xs mb-4">
              Nothing in the catalog matches your skills ({user.skills.join(", ")}) yet.
              Check back soon or browse everything we offer.
            </p>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8f9785] hover:bg-[#7a8271] text-white font-bold text-xs transition-all duration-200"
            >
              Browse Courses
              <FiArrowRight size={13} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {recommendedCourses.map(({ course }) => (
              <CourseCard key={course._id} item={course} />
            ))}
          </div>
        )}
      </section>

    </div>
  );
};

export default ProfileInfo;
