/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { FC, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiBookOpen } from "react-icons/fi";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

// Cycled by index purely for visual variety -- not tied to any real
// per-course color.
const SCHEDULE_ACCENTS = [
  "border-l-slate-700",
  "border-l-[#8f9785]",
  "border-l-rose-400",
  "border-l-amber-400",
];

const isSameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

type Props = {
  user?: any;
};

const ProfileSchedulePanel: FC<Props> = ({ user }) => {
  // Real dynamic current date state
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(today.getDate());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Dynamic month title (e.g. "August 2026")
  const monthTitle = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  // Calculate calendar grid for month
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const totalDaysInMonth = new Date(year, month + 1, 0).getDate();
  const totalDaysInPrevMonth = new Date(year, month, 0).getDate();

  // Prev month padding days
  const prevDays = Array.from(
    { length: firstDayOfWeek },
    (_, i) => totalDaysInPrevMonth - firstDayOfWeek + i + 1
  );

  // Current month days
  const currentMonthDays = Array.from({ length: totalDaysInMonth }, (_, i) => i + 1);

  // Next month padding days to complete cells
  const remainingCells = 35 - (prevDays.length + currentMonthDays.length);
  const nextDays = Array.from(
    { length: remainingCells > 0 ? remainingCells : (42 - (prevDays.length + currentMonthDays.length)) },
    (_, i) => i + 1
  );

  const prevMonthHandler = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonthHandler = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const isToday = (dayNum: number) => {
    return (
      dayNum === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    );
  };

  // "Today's Schedule" -- real lessons this learner actually watched today
  // (topic = course, subtopic = lesson), most-recent-first. Comes straight
  // from recentlyWatched, which updateRecentlyWatched keeps live every
  // time a video is opened.
  const watchedToday: any[] = (user?.recentlyWatched || []).filter((item: any) => {
    if (!item.watchedAt) return false;
    return isSameDay(new Date(item.watchedAt), today);
  });

  return (
    <aside className="w-[300px] flex-shrink-0 h-screen sticky top-0 border-l border-gray-100 bg-white flex flex-col font-sans overflow-y-auto p-3 space-y-3.5">

      {/* ── 1. Calendar Card ── */}
      <div className="bg-white border border-gray-100 rounded-2xl p-3 shadow-sm space-y-2">
        <h3 className="text-xs font-bold text-black tracking-tight">Calendar</h3>

        {/* Month Navigation */}
        <div className="flex items-center justify-between py-0.5">
          <button
            onClick={prevMonthHandler}
            className="text-gray-400 hover:text-black transition-colors p-1 rounded-lg hover:bg-gray-50"
            aria-label="Previous Month"
          >
            <FiChevronLeft size={14} />
          </button>
          <span className="text-xs font-bold text-black">{monthTitle}</span>
          <button
            onClick={nextMonthHandler}
            className="text-gray-400 hover:text-black transition-colors p-1 rounded-lg hover:bg-gray-50"
            aria-label="Next Month"
          >
            <FiChevronRight size={14} />
          </button>
        </div>

        {/* Weekdays Row */}
        <div className="grid grid-cols-7 text-center gap-0.5">
          {WEEKDAYS.map((w, idx) => (
            <span key={idx} className="text-[9px] font-extrabold text-gray-400">
              {w}
            </span>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 text-center gap-0.5">
          {/* Previous Month Days */}
          {prevDays.map((d, i) => (
            <div key={`prev-${i}`} className="flex items-center justify-center py-0.5">
              <span className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-medium text-gray-300">
                {d}
              </span>
            </div>
          ))}

          {/* Current Month Days */}
          {currentMonthDays.map((d) => {
            const isSel = selectedDay === d;
            const isCurrentRealToday = isToday(d);
            return (
              <div
                key={`curr-${d}`}
                onClick={() => setSelectedDay(d)}
                className="flex flex-col items-center justify-center cursor-pointer py-0.5"
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold transition-all ${
                    isSel || isCurrentRealToday
                      ? "bg-[#8f9785] text-white shadow-sm ring-2 ring-[#8f9785]/20"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {d}
                </div>
                {/* Event Dot Indicator for demo dates */}
                {(d === 21 || d === 22 || d === 24) && !isSel && !isCurrentRealToday && (
                  <span
                    className={`w-1 h-1 rounded-full mt-0.5 ${
                      d === 24 ? "bg-emerald-500" : "bg-blue-500"
                    }`}
                  />
                )}
              </div>
            );
          })}

          {/* Next Month Days */}
          {nextDays.map((d, i) => (
            <div key={`next-${i}`} className="flex items-center justify-center py-0.5">
              <span className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-medium text-gray-300">
                {d}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── 2. Today's Schedule Card ── */}
      <div className="bg-white border border-gray-100 rounded-2xl p-3 shadow-sm space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-black tracking-tight">Today&apos;s Schedule</h3>
          <button className="text-[10px] font-bold text-[#8f9785] hover:underline">
            View Timetable
          </button>
        </div>

        {/* Schedule List -- topic (course) + subtopic (lesson) for every
            video watched today, or a clear empty state if none yet. */}
        {watchedToday.length > 0 ? (
          <div className="space-y-1.5">
            {watchedToday.map((item: any, idx: number) => (
              <div
                key={`${item.courseId}-${item.contentId}`}
                className={`p-2.5 rounded-xl border border-gray-100 bg-gray-50/60 ${SCHEDULE_ACCENTS[idx % SCHEDULE_ACCENTS.length]} border-l-4 flex items-center justify-between transition-all hover:bg-gray-50`}
              >
                <div className="space-y-0.5 min-w-0">
                  <h4 className="text-[11px] font-bold text-black leading-snug truncate">
                    {item.courseName || "Course"}
                  </h4>
                  <p className="text-[10px] text-gray-600 font-medium truncate">
                    {item.lessonTitle || "Lesson"}
                  </p>
                  <p className="text-[9px] text-gray-400 font-medium">
                    Watched{" "}
                    {new Date(item.watchedAt).toLocaleTimeString("en-US", {
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center py-4 px-3 bg-gray-50/60 border border-dashed border-gray-200 rounded-xl">
            <FiBookOpen size={16} className="text-brand-sage mb-1.5" />
            <p className="text-[10px] font-bold text-black">No lessons completed today</p>
            <p className="text-[9px] text-gray-400 mt-0.5">
              Videos you watch today will show up here.
            </p>
          </div>
        )}
      </div>

    </aside>
  );
};

export default ProfileSchedulePanel;
