/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { FC, useState, useEffect } from "react";
import { useClerk } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FiArrowRight, FiHeart, FiArchive } from "react-icons/fi";
import { MdAdminPanelSettings } from "react-icons/md";
import SidebarProfile from "./SidebarProfile";
import ProfileInfo from "./ProfileInfo";
import ProfileOverview from "./ProfileOverview";
import ProfileSchedulePanel from "./ProfileSchedulePanel";
import CourseCard from "../Course/CourseCard";
import { CourseListMenu, CourseListsPanel } from "./CourseLists";
import { useGetAlllUserCoursesQuery } from "@/redux/features/courses/coursesApi";

type Props = {
  user: any;
};

// Sidebar tab ids -- 1..4 and 6 (see SidebarProfile.navItems; 5 and 7 were
// Certifications/Learning Tools, removed, ids not reused).
const MIN_TAB = 1;
const MAX_TAB = 6;

const readTabFromUrl = (): number => {
  if (typeof window === "undefined") return 1;
  const raw = Number(new URLSearchParams(window.location.search).get("tab"));
  return Number.isInteger(raw) && raw >= MIN_TAB && raw <= MAX_TAB ? raw : 1;
};

const Profile: FC<Props> = ({ user }) => {
  // Seed from ?tab=N so a reload / shared link lands back on the same
  // sidebar page instead of snapping to "My Profile".
  const [active, setActiveState] = useState(readTabFromUrl);
  const [avatar] = useState(null);
  const [courses, setCourses] = useState([]);
  const { data } = useGetAlllUserCoursesQuery(undefined, {});
  const { signOut } = useClerk();
  const router = useRouter();

  // Mirror every tab change back into the URL (replace, no history spam).
  const setActive = (id: number) => {
    setActiveState(id);
    const url = new URL(window.location.href);
    url.searchParams.set("tab", String(id));
    window.history.replaceState(window.history.state, "", url);
  };

  // This whole learner dashboard -- Continue Learning, skill-matched course
  // recommendations, and the watched-today schedule -- is built entirely
  // around a student's own progress. It doesn't mean anything for an
  // educator or admin, so it's learner-only; those roles get pointed at
  // their real dashboard (the Admin Panel, scoped to their own courses for
  // educators) instead.
  const isLearner = user?.role === "learner";

  // All Courses / My Lists / Wishlist / Archived (ids 2/3/4/6) are the same
  // enrollment-driven, learner-only concepts -- SidebarProfile already
  // hides their buttons for admin/educator, but a stale/typed-in ?tab=
  // could still land here directly. Bounce back to My Profile instead of
  // rendering an enrollment tab that has nothing real to show.
  useEffect(() => {
    if (!isLearner && active !== 1) setActive(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLearner, active]);

  const logOutHandler = async () => {
    await signOut(() => router.push("/"));
  };

  useEffect(() => {
    if (data) {
      const filteredCourses = user.courses
        .map((userCourses: any) =>
          data.courses.find((course: any) => course._id === userCourses._id)
        )
        .filter((course: any) => course !== undefined);
      setCourses(filteredCourses);
    }
  }, [data, user.courses]);

  // Wishlist (id 4) -- bookmarked courses, independent of enrollment, so
  // it's built against the full catalog (`data.courses`) rather than the
  // learner's own `courses`. The heart on each card (CourseCard) is what
  // adds/removes entries here.
  const wishlistIds: string[] = user?.wishlist || [];
  const wishlistCourses = (data?.courses || []).filter((c: any) =>
    wishlistIds.includes(c._id)
  );

  // Archived (id 6) -- enrolled courses hidden from "All Courses" without
  // un-enrolling. Split straight out of the learner's own `courses`, since
  // archiving only ever applies to something they're enrolled in.
  const archivedIds: string[] = user?.archivedCourses || [];
  const activeCourses = courses.filter(
    (c: any) => !archivedIds.includes(c._id)
  );
  const archivedCourseList = courses.filter((c: any) =>
    archivedIds.includes(c._id)
  );

  return (
    <div className="min-h-screen w-full flex bg-white font-sans">

      {/* ── Sidebar — width is owned by SidebarProfile itself so its
             collapse/expand toggle can resize it ── */}
      <div className="hidden md:flex flex-col flex-shrink-0 sticky top-0 h-screen bg-white border-r border-gray-100 z-30">
        <SidebarProfile
          user={user}
          active={active}
          setActive={setActive}
          avatar={avatar}
          logOutHandler={logOutHandler}
        />
      </div>

      {/* ── Profile Overview Panel ── */}
      <div className="hidden md:flex flex-col flex-shrink-0">
        <ProfileOverview user={user} courses={courses} avatar={avatar} />
      </div>

      {/* ── Main Content ── */}
      <main className="flex-1 min-h-screen overflow-y-auto bg-white p-4 sm:p-5 pt-6">
        <div className="w-full">

          {/* ── My Profile ── */}
          {active === 1 && (
            <div className="w-full">
              {isLearner ? (
                <ProfileInfo avatar={avatar} user={user} courses={courses} allCourses={data?.courses || []} />
              ) : (
                <div className="w-full flex flex-col items-center justify-center text-center py-20 px-6">
                  <div className="w-16 h-16 rounded-full bg-brand-sage/10 text-brand-sage flex items-center justify-center mb-4">
                    <MdAdminPanelSettings size={28} />
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-black mb-2">
                    This is a student dashboard
                  </h2>
                  <p className="text-gray-500 text-sm max-w-md mb-6">
                    Continue Learning, course recommendations, and today&apos;s watch
                    schedule track a learner&apos;s own course progress, so they&apos;re
                    only shown for learner accounts.{" "}
                    {user?.role === "admin"
                      ? "Manage the platform from the Admin Panel instead."
                      : "Manage your own courses from the Educator dashboard instead."}
                  </p>
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8f9785] hover:bg-[#7a8271] text-white font-bold text-sm transition-all duration-200"
                  >
                    Go to {user?.role === "admin" ? "Admin Panel" : "Educator Dashboard"}
                    <FiArrowRight size={15} />
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* ── All Courses (id 2) ── every course this learner is enrolled
                 in and hasn't archived; each card's ⋯ menu handles both
                 list membership and archiving (Archived tab). ── */}
          {active === 2 && (
            <div className="w-full">
              <div className="mb-3">
                <h1 className="text-xl sm:text-2xl font-black text-black tracking-tight">
                  All Courses
                </h1>
                <p className="text-gray-400 text-xs mt-0.5 font-medium">
                  {activeCourses.length} course{activeCourses.length !== 1 ? "s" : ""} enrolled
                </p>
              </div>
              {activeCourses.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {activeCourses.map((item: any) => (
                    <div key={item._id} className="relative group/card">
                      <CourseCard item={item} isProfile={true} />
                      <CourseListMenu
                        courseId={item._id}
                        courseLists={user.courseLists || []}
                        archived={false}
                      />
                    </div>
                  ))}
                </div>
              ) : courses.length > 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                    <FiArchive size={28} className="text-gray-400" />
                  </div>
                  <h3 className="text-xl font-bold text-black mb-2">
                    All caught up
                  </h3>
                  <p className="text-gray-500 text-sm max-w-xs">
                    Every enrolled course is archived. Check the Archived tab to bring one back.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                    <span className="text-3xl">🎓</span>
                  </div>
                  <h3 className="text-xl font-bold text-black mb-2">
                    No courses yet
                  </h3>
                  <p className="text-gray-500 text-sm max-w-xs">
                    You haven&apos;t enrolled in any courses yet. Browse our catalog to get started.
                  </p>
                  <a
                    href="/courses"
                    className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8f9785] hover:bg-[#7a8271] text-white font-bold text-sm transition-all duration-200"
                  >
                    Browse Courses →
                  </a>
                </div>
              )}
            </div>
          )}

          {/* ── My Lists (id 3) ── custom Udemy-style course groupings.
                 Shows list cards only; lists are created on All Courses. ── */}
          {active === 3 && (
            <CourseListsPanel
              user={user}
              courses={courses}
              onOpenAllCourses={() => setActive(2)}
            />
          )}

          {/* ── Wishlist (id 4) ── courses bookmarked via the heart on any
                 CourseCard, regardless of enrollment. ── */}
          {active === 4 && (
            <div className="w-full">
              <div className="mb-3">
                <h1 className="text-xl sm:text-2xl font-black text-black tracking-tight">
                  Wishlist
                </h1>
                <p className="text-gray-400 text-xs mt-0.5 font-medium">
                  {wishlistCourses.length} course{wishlistCourses.length !== 1 ? "s" : ""} saved
                </p>
              </div>
              {wishlistCourses.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {wishlistCourses.map((item: any) => (
                    <CourseCard key={item._id} item={item} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                    <FiHeart size={28} className="text-gray-400" />
                  </div>
                  <h3 className="text-xl font-bold text-black mb-2">
                    Your wishlist is empty
                  </h3>
                  <p className="text-gray-500 text-sm max-w-xs">
                    Tap the heart on any course card to save it here for later.
                  </p>
                  <a
                    href="/courses"
                    className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8f9785] hover:bg-[#7a8271] text-white font-bold text-sm transition-all duration-200"
                  >
                    Browse Courses →
                  </a>
                </div>
              )}
            </div>
          )}

          {/* ── Archived (id 6) ── enrolled courses hidden from All Courses;
                 the ⋯ menu's "Restore to All Courses" row unarchives them. ── */}
          {active === 6 && (
            <div className="w-full">
              <div className="mb-3">
                <h1 className="text-xl sm:text-2xl font-black text-black tracking-tight">
                  Archived
                </h1>
                <p className="text-gray-400 text-xs mt-0.5 font-medium">
                  {archivedCourseList.length} course{archivedCourseList.length !== 1 ? "s" : ""} archived
                </p>
              </div>
              {archivedCourseList.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {archivedCourseList.map((item: any) => (
                    <div key={item._id} className="relative group/card">
                      <CourseCard item={item} isProfile={true} />
                      <CourseListMenu
                        courseId={item._id}
                        courseLists={user.courseLists || []}
                        archived={true}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                    <FiArchive size={28} className="text-gray-400" />
                  </div>
                  <h3 className="text-xl font-bold text-black mb-2">
                    Nothing archived
                  </h3>
                  <p className="text-gray-500 text-sm max-w-xs">
                    Open a course&apos;s ⋯ menu in All Courses and choose &quot;Archive
                    course&quot; to tuck it away here without losing your enrollment.
                  </p>
                </div>
              )}
            </div>
          )}

        </div>
      </main>

      {/* ── Right Schedule & Calendar Panel — learner-only, same reasoning
             as the main dashboard above ── */}
      {isLearner && (
        <div className="hidden lg:flex flex-col flex-shrink-0">
          <ProfileSchedulePanel user={user} />
        </div>
      )}

    </div>
  );
};

export default Profile;

