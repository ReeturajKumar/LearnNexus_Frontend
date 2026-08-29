/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { FC, useState, useEffect } from "react";
import { useClerk } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import SidebarProfile from "./SidebarProfile";
import ProfileInfo from "./ProfileInfo";
import ProfileOverview from "./ProfileOverview";
import ProfileSchedulePanel from "./ProfileSchedulePanel";
import CourseCard from "../Course/CourseCard";
import { useGetAlllUserCoursesQuery } from "@/redux/features/courses/coursesApi";

type Props = {
  user: any;
};

const Profile: FC<Props> = ({ user }) => {
  const [active, setActive] = useState(1);
  const [avatar] = useState(null);
  const [courses, setCourses] = useState([]);
  const { data } = useGetAlllUserCoursesQuery(undefined, {});
  const { signOut } = useClerk();
  const router = useRouter();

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

  return (
    <div className="min-h-screen w-full flex bg-white font-sans">

      {/* ── Sidebar ── */}
      <div className="hidden md:flex flex-col w-16 flex-shrink-0 sticky top-0 h-screen bg-white border-r border-gray-100 z-30">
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
              <ProfileInfo avatar={avatar} user={user} courses={courses} />
            </div>
          )}

          {/* ── Enrolled Courses ── */}
          {active === 3 && (
            <div className="w-full">
              <div className="mb-8">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                  Enrolled Courses
                </h1>
                <p className="text-gray-500 text-sm mt-1 font-medium">
                  {courses.length} course{courses.length !== 1 ? "s" : ""} enrolled
                </p>
              </div>
              {courses.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {courses.map((item: any, index: number) => (
                    <CourseCard key={index} item={item} isProfile={true} />
                  ))}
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

        </div>
      </main>

      {/* ── Right Schedule & Calendar Panel ── */}
      <div className="hidden lg:flex flex-col flex-shrink-0">
        <ProfileSchedulePanel />
      </div>

    </div>
  );
};

export default Profile;

