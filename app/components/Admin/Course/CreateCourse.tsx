/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import React, { useEffect, useState } from "react";
import { FiX } from "react-icons/fi";
import CourseInformation from "./CourseInformation";
import CourseOptions from "./CourseOptions";
import CourseData from "./CourseData";
import CourseContent from "./CourseContent";
import CoursePreview from "./CoursePreview";
import { useCreateCourseMutation } from "@/redux/features/courses/coursesApi";
import toast from "react-hot-toast";
import { redirect } from "next/navigation";

type Props = {
  onClose?: () => void;
  onSuccess?: () => void;
};

const CreateCourse = ({ onClose, onSuccess }: Props) => {
  const [createCourse, { isLoading, isSuccess, error }] = useCreateCourseMutation();

  useEffect(() => {
    if (isSuccess) {
      toast.success("Course created successfully");
      if (onSuccess) {
        onSuccess();
      } else {
        redirect("/admin/courses")
      }
    }
    if(error){
    if("data" in error){
      const errorMessage = error as any;
      toast.error(errorMessage.data.message);
    }
  }
  }, [isLoading,isSuccess,error])




  const [active, setActive] = useState(0);
  const [courseInfo, setCourseInfo] = useState({
    name: "",
    description: "",
    price: "",
    estimatedPrice: "",
    tags: "",
    level: "",
    categories: "",
    demoUrl: "",
    thumbnail: "",
  });

  // console.log(courseInfo)
  const [benefits, setBenefits] = useState([{ id: Date.now(), title: "" }]);
const [prereqisites, setprereqisites] = useState([{ id: Date.now(), title: "" }]);

  const [courseContentData, setCourseContentData] = useState([
    {
      videoUrl: "",
      title: "",
      description: "",
      videoSection: " Untitled Section",
      videoLength: "",
      links: [
        {
          title: "",
          url: "",
        },
      ],
      suggestion: "",
    },
  ]);
  const [courseData, setCourseData] = useState({});

  const handleSubmit = async () => {
    const formatedBenefits = benefits.map((benefit) => ({
      title: benefit.title,
    }));
    const formatedPrereqisites = prereqisites.map((prerequisite) => ({
      title: prerequisite.title,
    }));

    const formatedCourseContentData = courseContentData.map(
      (courseContent) => ({
        videoUrl: courseContent.videoUrl,
        title: courseContent.title,
        description: courseContent.description,
        videoLength: courseContent.videoLength,
        videoSection: courseContent.videoSection,
        links: courseContent.links.map((link) => ({
          title: link.title,
          url: link.url,
        })),
        suggestion: courseContent.suggestion,
      })
    );

    const data = {
      name: courseInfo.name,
      description: courseInfo.description,
      categories: courseInfo.categories,
      price: courseInfo.price,
      estimatedPrice: courseInfo.estimatedPrice,
      tags: courseInfo.tags
        .split(",")
        .map((tag: string) => tag.trim())
        .filter(Boolean),
      level: courseInfo.level,
      demoUrl: courseInfo.demoUrl,
      thumbnail: courseInfo.thumbnail,
      totalVideos: courseContentData.length,
      benefits: formatedBenefits,
      prereqisites: formatedPrereqisites,
      courseData: formatedCourseContentData,
    };

    setCourseData(data);
  };

  const handleCourseCreate = async (e?: any) => {
    const data = courseData;

    if(!isLoading){
      await createCourse(data);
    }
  };

  const isStepValid = () => {
    if (active === 0) {
      return (
        courseInfo.name.trim() !== "" &&
        courseInfo.description.trim() !== "" &&
        String(courseInfo.price).trim() !== "" &&
        courseInfo.tags.trim() !== "" &&
        courseInfo.categories.trim() !== "" &&
        courseInfo.level.trim() !== "" &&
        courseInfo.demoUrl.trim() !== "" &&
        courseInfo.thumbnail !== ""
      );
    }
    if (active === 1) {
      return (
        benefits[benefits.length - 1]?.title !== "" &&
        prereqisites[prereqisites.length - 1]?.title !== ""
      );
    }
    if (active === 2) {
      const last = courseContentData[courseContentData.length - 1];
      return (
        last?.title !== "" &&
        last?.description !== "" &&
        last?.videoUrl !== "" &&
        last?.links?.[0]?.title !== "" &&
        last?.links?.[0]?.url !== ""
      );
    }
    return true;
  };

  const handleFooterNext = () => {
    if (active === 3) {
      handleCourseCreate();
      return;
    }
    if (!isStepValid()) {
      toast.error("Please fill all the fields");
      return;
    }
    if (active === 2) {
      handleSubmit();
    }
    setActive(active + 1);
  };

  if (onClose) {
    return (
      <div className="h-full flex flex-col bg-white">
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between gap-4 px-5 sm:px-6 py-3 bg-white border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[#8f9785]/15 text-[#7a8271] flex items-center justify-center font-extrabold text-xs">
              {active + 1}
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-[#1c1b1b] leading-tight">Create New Course</h2>
              <p className="text-[10px] font-semibold text-gray-400 hidden sm:block">Step {active + 1} of 4</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 min-w-0 overflow-x-auto py-1 scrollbar-none">
            <CourseOptions active={active} setActive={setActive} orientation="horizontal" compact />
          </div>

          {onClose && (
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg border border-gray-200 text-gray-400 hover:text-gray-700 hover:bg-gray-100 flex items-center justify-center transition-all shrink-0 cursor-pointer"
              title="Close modal"
            >
              <FiX size={16} />
            </button>
          )}
        </div>

        {/* Main Content (Full Width) */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 bg-white">
          <div className="w-full">
            {active === 0 && (
              <CourseInformation
                courseInfo={courseInfo}
                setCourseInfo={setCourseInfo}
                active={active}
                setActive={setActive}
                hideNavButtons
              />
            )}

            {active === 1 && (
              <CourseData
                benefits={benefits}
                setBenefits={setBenefits}
                prereqisites={prereqisites}
                setprereqisites={setprereqisites}
                active={active}
                setActive={setActive}
                hideNavButtons
              />
            )}

            {active === 2 && (
              <CourseContent
                active={active}
                setActive={setActive}
                courseContentData={courseContentData}
                setCourseContentData={setCourseContentData}
                handleSubmit={handleSubmit}
                hideNavButtons
              />
            )}

            {active === 3 && (
              <CoursePreview
                active={active}
                setActive={setActive}
                courseData={courseData}
                handleCourseCreate={handleCourseCreate}
                hideNavButtons
              />
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="shrink-0 flex items-center justify-between gap-4 px-5 sm:px-6 py-3 bg-white border-t border-gray-100">
          {active > 0 ? (
            <button
              onClick={() => setActive(active - 1)}
              className="px-4 py-2 rounded-lg border border-gray-300 text-xs font-bold text-gray-700 hover:bg-gray-100 bg-white transition-all cursor-pointer"
            >
              Previous
            </button>
          ) : (
            <span />
          )}
          <button
            onClick={handleFooterNext}
            disabled={active === 3 ? isLoading : !isStepValid()}
            title={active === 3 || isStepValid() ? undefined : "Fill all required fields to continue"}
            className="px-5 py-2 rounded-lg bg-[#8f9785] hover:bg-[#7a8271] text-xs font-bold text-white transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#8f9785]"
          >
            {active === 3 ? (isLoading ? "Creating..." : "Create Course") : "Next"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-white relative">
      <div className="w-full px-3 sm:px-4 pt-3 pb-8 grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-6 items-start">
        <div className="min-w-0">
          {active === 0 && (
            <CourseInformation
              courseInfo={courseInfo}
              setCourseInfo={setCourseInfo}
              active={active}
              setActive={setActive}
            />
          )}

          {active === 1 && (
            <CourseData
              benefits={benefits}
              setBenefits={setBenefits}
              prereqisites={prereqisites}
              setprereqisites={setprereqisites}
              active={active}
              setActive={setActive}
            />
          )}

          {active === 2 && (
            <CourseContent
              active={active}
              setActive={setActive}
              courseContentData={courseContentData}
              setCourseContentData={setCourseContentData}
              handleSubmit={handleSubmit}
            />
          )}

          {active === 3 && (
            <CoursePreview
              active={active}
              setActive={setActive}
              courseData={courseData}
              handleCourseCreate={handleCourseCreate}/>
          )}
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-3 w-[260px]">
            <CourseOptions active={active} setActive={setActive} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateCourse;
