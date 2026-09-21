/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { FC, useState } from "react";
import { BiSolidChevronDown, BiSolidChevronUp } from "react-icons/bi";
import { FaCheckCircle, FaPlayCircle, FaRegCircle } from "react-icons/fa";

type Props = {
  data: any;
  activeVideo?: number;
  setActiveVideo?: any;
  isDemo?: boolean;
};

const CourseContentList: FC<Props> = (props) => {
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(new Set());

  const sanitizedData =
    props.data?.map((item: any) => ({
      ...item,
      videoLength: Number(item.videoLength || 0),
    })) || [];

  const videoSections: string[] = [
    ...new Set<string>(sanitizedData.map((item: any) => item.videoSection || "Module Content")),
  ];

  let totalCount: number = 0;

  const toggleSection = (section: string) => {
    const newCollapsed = new Set(collapsedSections);
    if (newCollapsed.has(section)) {
      newCollapsed.delete(section);
    } else {
      newCollapsed.add(section);
    }
    setCollapsedSections(newCollapsed);
  };

  return (
    <div className="w-full space-y-2.5 font-sans select-none">
      {videoSections.map((section: string, sectionIndex: number) => {
        const isCollapsed = collapsedSections.has(section);
        const sectionVideos: any[] = sanitizedData.filter(
          (item: any) => (item.videoSection || "Module Content") === section
        );
        const sectionVideoCount: number = sectionVideos.length;
        const sectionStartIndex: number = totalCount;
        totalCount += sectionVideoCount;

        return (
          <div
            key={section}
            className="bg-white rounded-xl border border-gray-200/80 p-3.5 space-y-2.5"
          >
            {/* Module Title Header */}
            <div
              className="flex items-start justify-between cursor-pointer"
              onClick={() => toggleSection(section)}
            >
              <div className="space-y-0.5 min-w-0 pr-2">
                <h3 className="text-sm font-black text-gray-900 tracking-tight">
                  Module {sectionIndex + 1}: {section}
                </h3>
                <p className="text-[11px] text-gray-500 font-medium leading-normal">
                  {sectionVideoCount} lesson{sectionVideoCount !== 1 ? "s" : ""}
                </p>
              </div>
              <button className="text-gray-400 hover:text-black transition-colors pt-0.5 flex-shrink-0">
                {!isCollapsed ? (
                  <BiSolidChevronUp size={16} />
                ) : (
                  <BiSolidChevronDown size={16} />
                )}
              </button>
            </div>

            {/* Lesson Rows Playlist */}
            {!isCollapsed && (
              <div className="space-y-1.5 pt-1">
                {sectionVideos.map((item: any, index: number) => {
                  const videoIndex: number = sectionStartIndex + index;
                  const isActive = videoIndex === props.activeVideo;
                  const isCompleted =
                    props.activeVideo !== undefined && videoIndex < props.activeVideo;

                  // videoLength is stored as a whole number of minutes - no
                  // seconds precision exists, so format as "Xh Ym" / "Ym"
                  // rather than fabricating a fake "MM:SS" timestamp.
                  const totalMinutes = Math.max(0, Math.round(item.videoLength || 0));
                  const formattedLength =
                    totalMinutes <= 0
                      ? "—"
                      : totalMinutes >= 60
                      ? `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`
                      : `${totalMinutes}m`;

                  return (
                    <div
                      key={item._id || index}
                      onClick={() =>
                        props.isDemo ? null : props?.setActiveVideo(videoIndex)
                      }
                      className={`w-full flex items-center justify-between p-2.5 px-3 rounded-xl transition-all cursor-pointer text-xs font-semibold ${
                        isCompleted
                          ? "bg-emerald-50/70 text-emerald-900 border border-emerald-200/60"
                          : isActive
                          ? "bg-[#8f9785]/15 text-[#8f9785] border border-[#8f9785]/30 font-bold"
                          : "bg-gray-50/60 hover:bg-gray-100 text-gray-700 border border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0 pr-2">
                        {isCompleted ? (
                          <FaCheckCircle className="text-emerald-600 flex-shrink-0" size={14} />
                        ) : isActive ? (
                          <FaPlayCircle className="text-[#8f9785] flex-shrink-0 animate-pulse" size={14} />
                        ) : (
                          <FaRegCircle className="text-gray-400 flex-shrink-0" size={13} />
                        )}

                        <span className="truncate">{item.title}</span>
                      </div>

                      <span
                        className={`text-[11px] font-medium flex-shrink-0 px-2 py-0.5 rounded-full ${
                          isCompleted
                            ? "bg-emerald-100/80 text-emerald-800"
                            : isActive
                            ? "bg-white text-[#8f9785] border border-[#8f9785]/20"
                            : "bg-gray-200/60 text-gray-600"
                        }`}
                      >
                        {formattedLength}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default CourseContentList;


