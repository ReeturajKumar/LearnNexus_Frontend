/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { FC, useState } from 'react';
import { BiSolidChevronDown, BiSolidChevronUp } from 'react-icons/bi';
import { MdOutlineOndemandVideo } from 'react-icons/md';

type Props = {
  data: any;
  activeVideo?: number;
  setActiveVideo?: any;
  isDemo?: boolean;
};

const CourseContentList: FC<Props> = (props) => {
  const [visibleSection, setVisibleSection] = useState<Set<string>>(new Set<string>());

  // Sanitize data to ensure videoLength is a number
  const sanitizedData = props.data?.map((item: any) => ({
    ...item,
    videoLength: Number(item.videoLength || 0),
  })) || [];

  const videoSections: string[] = [...new Set<string>(sanitizedData.map((item: any) => item.videoSection))];

  let totalCount: number = 0;

  const toggleSection = (section: string) => {
    const newVisibleSection = new Set(visibleSection);
    if (newVisibleSection.has(section)) {
      newVisibleSection.delete(section);
    } else {
      newVisibleSection.add(section);
    }
    setVisibleSection(newVisibleSection);
  };

  return (
    <div className={`mt-6 w-full ${props.isDemo ? 'ml-[-30px] sticky top-24 left-0 z-30' : ''}`}>
      {videoSections.map((section: string, sectionIndex: number) => {
        const isSectionVisible = visibleSection.has(section);
        const sectionVideos: any[] = sanitizedData.filter((item: any) => item.videoSection === section);
        const sectionVideoCount: number = sectionVideos.length;
        const sectionVideolength: number = sectionVideos.reduce((totalLength: number, item: any) => totalLength + item.videoLength, 0);
        const sectionStartIndex: number = totalCount;
        totalCount += sectionVideoCount;
        const sectionContentHours: number = sectionVideolength / 60;

        return (
          <div key={section} className="rounded-xl border border-gray-200 bg-white ml-4 mb-4 overflow-hidden font-sans">
            <div className="w-full flex items-center justify-between p-4 bg-gray-50 border-b border-gray-200">
              <h2 className="text-lg font-bold text-black">{section}</h2>
              <button className="cursor-pointer text-black" onClick={() => toggleSection(section)}>
                {isSectionVisible ? <BiSolidChevronUp size={20} /> : <BiSolidChevronDown size={20} />}
              </button>
            </div>
            <div className="px-4 py-2 text-sm text-[#474545] font-medium border-b border-gray-100">
              {sectionVideoCount} Lessons
            </div>
            {isSectionVisible && (
              <div className="w-full divide-y divide-gray-100">
                {sectionVideos.map((item: any, index: number) => {
                  const videoIndex: number = sectionStartIndex + index;
                  const contentLength: number = item.videoLength / 60;

                  return (
                    <div
                      className={`w-full flex items-center gap-4 p-4 transition-all cursor-pointer hover:bg-gray-50 ${
                        videoIndex === props.activeVideo ? 'bg-[#8f9785]/15 font-bold' : ''
                      }`}
                      key={item._id}
                      onClick={() => (props.isDemo ? null : props?.setActiveVideo(videoIndex))}
                    >
                      <MdOutlineOndemandVideo size={25} className="text-[#8f9785]" />
                      <div>
                        <h1 className="text-base font-semibold text-black">{item.title}</h1>
                      </div>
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
