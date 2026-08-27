/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { FC } from "react";
import Image from "next/image";
import avatarDefault from "../../../public/assets/avatar.webp";
import {
  FiCheckCircle,
  FiMapPin,
  FiClock,
  FiBookOpen,
  FiExternalLink,
  FiAward,
} from "react-icons/fi";
import Link from "next/link";

type Props = {
  user: any;
  courses: any[];
  avatar: string | null;
};

const SKILLS = ["React", "Next.js", "Node.js", "Python", "UI/UX"];
const LEARNING_MODE = ["Self-paced", "On-demand"];

const ProfileOverview: FC<Props> = ({ user, courses, avatar }) => {
  const avatarSrc = user?.avatar?.url || avatar || avatarDefault;
  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })
    : "N/A";
  const count = courses?.length ?? 0;

  return (
    <aside className="w-[380px] flex-shrink-0 h-screen sticky top-0 border-r border-gray-100 bg-white flex flex-col font-sans overflow-hidden">

      {/* ── Cover + Avatar ── */}
      <div className="relative flex-shrink-0">
        <div className="h-[72px] w-full bg-gradient-to-br from-[#8f9785] via-[#a8b09c] to-[#d4d9cf]" />
        <div className="absolute top-2 right-3 flex items-center gap-1 bg-white/90 rounded-full px-2 py-0.5">
          <FiCheckCircle size={9} className="text-brand-sage" />
          <span className="text-[9px] font-bold text-brand-sage">Verified</span>
        </div>
        <div className="absolute -bottom-5 left-4">
          <Image src={avatarSrc} alt="avatar" width={44} height={44}
            className="w-11 h-11 rounded-full object-cover ring-2 ring-white shadow" />
        </div>
      </div>

      {/* ── Name + Role ── */}
      <div className="pt-7 px-4 pb-2.5 border-b border-gray-100 flex-shrink-0">
        <div className="flex items-center gap-2 mb-0.5">
          <h2 className="text-[15px] font-black text-black tracking-tight">{user?.name || "Student"}</h2>
          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-brand-sage/10 text-brand-sage border border-brand-sage/20 uppercase tracking-wide">
            {user?.role === "admin" ? "Admin" : "Learner"}
          </span>
        </div>

        {/* Skills */}
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 mt-2">Skills</p>
        <div className="flex flex-wrap gap-1 mb-2">
          {SKILLS.map((s) => (
            <span key={s} className="text-[10px] font-semibold px-2 py-0.5 bg-gray-100 text-gray-600 rounded-md">{s}</span>
          ))}
        </div>

        {/* Learning mode */}
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Learning Mode</p>
        <div className="flex gap-1.5 mb-2">
          {LEARNING_MODE.map((m) => (
            <span key={m} className="text-[10px] font-semibold px-2 py-0.5 bg-gray-100 text-gray-600 rounded-md">{m}</span>
          ))}
        </div>

        {/* Location / Joined */}
        <div className="grid grid-cols-2 gap-2 mt-1">
          <div className="bg-gray-50 rounded-lg px-2.5 py-1.5">
            <p className="text-[9px] text-gray-400 font-semibold uppercase tracking-wide flex items-center gap-1">
              <FiMapPin size={9} /> Joined
            </p>
            <p className="text-[11px] font-bold text-black mt-0.5">{joinedDate}</p>
          </div>
          <div className="bg-gray-50 rounded-lg px-2.5 py-1.5">
            <p className="text-[9px] text-gray-400 font-semibold uppercase tracking-wide flex items-center gap-1">
              <FiClock size={9} /> Mode
            </p>
            <p className="text-[11px] font-bold text-black mt-0.5">Self-paced</p>
          </div>
        </div>
      </div>

      {/* ── Enrolled Courses (like "Job Applications") ── */}
      <div className="px-4 py-2.5 border-b border-gray-100 flex-shrink-0">
        <p className="text-[10px] font-black text-black uppercase tracking-widest mb-2">Enrolled Courses</p>
        <div className="space-y-1.5">
          {count > 0 ? (
            <>
              {courses.slice(0, 2).map((course: any, i: number) => (
                <Link href={`/course-access/${course._id}`} key={i}
                  className="flex items-center gap-2 group p-1.5 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="w-7 h-7 rounded-lg overflow-hidden flex-shrink-0 bg-brand-sage/10 flex items-center justify-center">
                    {course.thumbnail?.url ? (
                      <Image src={course.thumbnail.url} alt={course.name} width={28} height={28}
                        className="w-full h-full object-cover" />
                    ) : (
                      <FiBookOpen size={12} className="text-brand-sage" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-bold text-black truncate group-hover:text-brand-sage transition-colors leading-tight">
                      {course.name}
                    </p>
                    <p className="text-[10px] text-gray-400">{course.level || "All levels"}</p>
                  </div>
                  <FiExternalLink size={10} className="text-gray-300 group-hover:text-brand-sage flex-shrink-0 transition-colors" />
                </Link>
              ))}
              {count > 2 && (
                <p className="text-[10px] text-brand-sage font-bold pl-1 cursor-pointer hover:underline">
                  See {count - 2} more ↓
                </p>
              )}
            </>
          ) : (
            <p className="text-[11px] text-gray-400 font-medium py-1">No courses enrolled yet.</p>
          )}
        </div>
      </div>

      {/* ── Learning History (like "Experience") ── */}
      <div className="px-4 py-2.5 flex-1 min-h-0">
        <p className="text-[10px] font-black text-black uppercase tracking-widest mb-2">Learning History</p>
        <div className="space-y-1.5">
          {count > 0 ? (
            courses.slice(0, 3).map((course: any, i: number) => (
              <div key={i} className="flex items-center gap-2 p-1.5 rounded-lg bg-gray-50">
                <div className="w-7 h-7 rounded-lg overflow-hidden flex-shrink-0 bg-white border border-gray-200 flex items-center justify-center">
                  {course.thumbnail?.url ? (
                    <Image src={course.thumbnail.url} alt={course.name} width={28} height={28}
                      className="w-full h-full object-cover" />
                  ) : (
                    <FiAward size={12} className="text-brand-sage" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-bold text-black truncate leading-tight">{course.name}</p>
                  <p className="text-[10px] text-gray-400">
                    {course.level || "All levels"} &bull; {joinedDate}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div>
              <p className="text-[11px] font-bold text-black">No learning history</p>
              <p className="text-[10px] text-gray-400 mt-0.5 leading-relaxed">
                Start a course to build your learning history.
              </p>
            </div>
          )}
          {count > 3 && (
            <p className="text-[10px] text-brand-sage font-bold pl-1 cursor-pointer hover:underline">
              See {count - 3} more ↓
            </p>
          )}
        </div>
      </div>

      {/* ── Action Buttons ── */}
      <div className="px-4 py-3 border-t border-gray-100 grid grid-cols-2 gap-2 flex-shrink-0">
        <Link href="/courses"
          className="flex items-center justify-center py-2 rounded-xl bg-[#8f9785] text-white text-[11px] font-bold hover:bg-[#7a8271] transition-all duration-200">
          Browse Courses
        </Link>
        <Link href="/profile"
          className="flex items-center justify-center py-2 rounded-xl border border-gray-200 text-black text-[11px] font-bold hover:bg-gray-50 transition-all duration-200">
          Edit Profile
        </Link>
      </div>

    </aside>
  );
};

export default ProfileOverview;
