/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { FC, useEffect, useState } from "react";
import {
  FiChevronDown,
  FiChevronUp,
  FiCheckCircle,
  FiPlayCircle,
  FiCircle,
  FiX,
  FiSidebar,
} from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";

type Props = {
  data: any[];
  activeVideo: number;
  setActiveVideo: (index: number) => void;
  watchedContentIds: Set<string>;
  onCollapse?: () => void;
  // Rendered inline as the mobile "Course content" tab rather than as the
  // lg+ side column: no header (the tab bar already labels it), no left
  // border, and it grows with the page instead of scrolling internally.
  embedded?: boolean;
};

// videoLength is stored as a whole number of minutes - format down to
// "Xh Ym" / "Ym" rather than fabricating false precision.
const formatMinutes = (totalMinutes: number) => {
  const mins = Math.max(0, Math.round(totalMinutes || 0));
  if (mins <= 0) return "0min";
  return mins >= 60 ? `${Math.floor(mins / 60)}hr ${mins % 60}min` : `${mins}min`;
};

const sectionOf = (item: any) => item.videoSection || "Course Content";

// Udemy-style "Course content" panel for the enrolled player page -- starts
// with every section collapsed except the one containing the lesson
// currently playing, and can be collapsed away entirely to give the video
// the full width (the two icons in the header). Real per-section
// watched/total counts and durations, unlike the public CourseContentList
// (used on the pre-purchase preview page, which has no per-user watch data).
const CourseContentSidebar: FC<Props> = ({
  data,
  activeVideo,
  setActiveVideo,
  watchedContentIds,
  onCollapse,
  embedded = false,
}) => {
  const sections: string[] = [...new Set(data.map(sectionOf))];
  const activeSection = data[activeVideo] ? sectionOf(data[activeVideo]) : sections[0];

  const [openSection, setOpenSection] = useState<string | null>(activeSection || null);

  // Keep the currently-playing lesson's section open when the active video
  // changes from outside (e.g. "Next Lesson"), without fighting the user's
  // own manual expand/collapse clicks in between.
  useEffect(() => {
    setOpenSection(activeSection || null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeVideo]);

  const toggleSection = (section: string) => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  let runningIndex = 0;

  return (
    <div className={`w-full bg-white flex flex-col ${embedded ? "" : "h-full border-l border-gray-200"}`}>
      {/* Header: Course content / AI Assistant tabs + collapse controls */}
      {!embedded && (
      <div className="flex items-center justify-between gap-2 pl-5 pr-3 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center gap-5">
          <span className="text-sm font-extrabold text-gray-900 border-b-2 border-black py-3.5">
            Course content
          </span>
          <button
            onClick={() => {
              (document.querySelector(".chat-button") as HTMLElement | null)?.click();
            }}
            className="flex items-center gap-1.5 text-sm font-bold text-violet-600 hover:text-violet-700 py-3.5 cursor-pointer"
          >
            <HiSparkles size={15} />
            <span className="hidden sm:inline">AI Assistant</span>
          </button>
        </div>
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={onCollapse}
            aria-label="Collapse course content panel"
            title="Collapse panel"
            className="w-7 h-7 rounded-md flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-black transition-colors cursor-pointer"
          >
            <FiSidebar size={15} />
          </button>
          <button
            onClick={onCollapse}
            aria-label="Close course content panel"
            title="Close"
            className="w-7 h-7 rounded-md flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-black transition-colors cursor-pointer"
          >
            <FiX size={16} />
          </button>
        </div>
      </div>
      )}

      <div
        className={
          embedded
            ? ""
            : "flex-1 overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full"
        }
      >
        {sections.map((section, sectionIdx) => {
          const sectionLessons = data.filter((item) => sectionOf(item) === section);
          const sectionStart = runningIndex;
          runningIndex += sectionLessons.length;

          const sectionMinutes = sectionLessons.reduce(
            (acc, item) => acc + Number(item?.videoLength || 0),
            0
          );
          const sectionWatched = sectionLessons.filter((item) =>
            watchedContentIds.has(item._id)
          ).length;
          const isOpen = openSection === section;

          return (
            <div key={section} className="border-b border-gray-200">
              <button
                onClick={() => toggleSection(section)}
                className="w-full flex items-center justify-between gap-2 px-5 py-4 text-left bg-gray-50/70 hover:bg-gray-100/80 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <h4 className="text-[14px] font-bold text-gray-900 leading-snug">
                    Section {sectionIdx + 1}: {section}
                  </h4>
                  <p className="text-[12.5px] text-indigo-700/90 font-semibold mt-1">
                    {sectionWatched} / {sectionLessons.length}
                    {sectionMinutes > 0 ? ` | ${formatMinutes(sectionMinutes)}` : ""}
                  </p>
                </div>
                <span className="text-gray-500 flex-shrink-0 mt-0.5">
                  {isOpen ? <FiChevronUp size={17} /> : <FiChevronDown size={17} />}
                </span>
              </button>

              {isOpen &&
                sectionLessons.map((item, idx) => {
                  const videoIndex = sectionStart + idx;
                  const isActive = videoIndex === activeVideo;
                  const isWatched = watchedContentIds.has(item._id);

                  return (
                    <button
                      key={item._id || videoIndex}
                      onClick={() => setActiveVideo(videoIndex)}
                      className={`w-full flex items-start gap-2.5 px-5 py-2.5 text-left transition-colors cursor-pointer ${
                        isActive ? "bg-[#8f9785]/10" : "bg-white hover:bg-gray-50"
                      }`}
                    >
                      {isWatched ? (
                        <FiCheckCircle className="text-[#8f9785] flex-shrink-0 mt-0.5" size={15} />
                      ) : isActive ? (
                        <FiPlayCircle className="text-[#8f9785] flex-shrink-0 mt-0.5" size={15} />
                      ) : (
                        <FiCircle className="text-gray-300 flex-shrink-0 mt-0.5" size={15} />
                      )}
                      <span
                        className={`text-[12.5px] leading-snug flex-1 ${
                          isActive ? "font-bold text-[#8f9785]" : "font-medium text-gray-700"
                        }`}
                      >
                        {item.title}
                      </span>
                      {Number(item?.videoLength) > 0 && (
                        <span className="text-[11px] text-gray-400 font-medium flex-shrink-0">
                          {formatMinutes(item.videoLength)}
                        </span>
                      )}
                    </button>
                  );
                })}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CourseContentSidebar;
