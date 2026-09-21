/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import React, { useEffect, useState } from "react";
import CourseInformation from "./CourseInformation";
import CourseOptions from "./CourseOptions";
import CourseData from "./CourseData";
import CourseContent from "./CourseContent";
import CoursePreview from "./CoursePreview";
import { useCreateCourseMutation, useEditCourseMutation, useGetAllCoursesQuery } from "@/redux/features/courses/coursesApi";
import toast from "react-hot-toast";
import { redirect, usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Heading from "@/app/utils/Heading";
import { FiChevronRight } from "react-icons/fi";
type Props = {
  id:string
};

const EditCourse = ({id}: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [editCourse, {isSuccess,error}] = useEditCourseMutation();

    const { data, refetch } = useGetAllCoursesQuery(
      {},
      { refetchOnMountOrArgChange: true }
    );


    const editCourseData = data && data?.courses.find((course: any) => course._id === id);

  // Keeps the URL's cosmetic ?title=&category=&tags= query params matching
  // the loaded course, without another navigation/remount - the id (not
  // these params) is what actually drives the lookup above.
  useEffect(() => {
    if (!editCourseData) return;
    const expected = new URLSearchParams({
      title: editCourseData.name || "",
      category: editCourseData.categories || "",
      tags: Array.isArray(editCourseData.tags)
        ? editCourseData.tags.join(", ")
        : editCourseData.tags || "",
    }).toString();

    if (searchParams.toString() !== expected) {
      router.replace(`${pathname}?${expected}`);
    }
  }, [editCourseData, pathname, router, searchParams]);

  useEffect(() => {
    if (isSuccess) {
      toast.success("Course Updated successfully");
      redirect("/admin/courses")
    }
    if(error){
    if("data" in error){
      const errorMessage = error as any;
      toast.error(errorMessage.data.message);
    }
  }
  }, [isSuccess, error])




  const [active, setActive] = useState(0);

  useEffect(() => {
    if (editCourseData) {
      setCourseInfo({
        name: editCourseData.name,
        description: editCourseData.description,
        categories: editCourseData.categories,
        price: editCourseData.price,
        estimatedPrice: editCourseData.estimatedPrice,
        tags: Array.isArray(editCourseData.tags)
          ? editCourseData.tags.join(", ")
          : editCourseData.tags || "",
        level: editCourseData.level,
        demoUrl: editCourseData.demoUrl,
        thumbnail: editCourseData?.thumbnail?.url,
      });
      // Stored benefits/prerequisites are just { title } - no id, but
      // CourseData keys its list items by id, so generate one per item here.
      setBenefits(
        (editCourseData.benefits || []).map((benefit: any, index: number) => ({
          id: Date.now() + index,
          title: benefit.title,
        }))
      );
      setprereqisites(
        (editCourseData.prereqisites || []).map((prerequisite: any, index: number) => ({
          id: Date.now() + index + 1000,
          title: prerequisite.title,
        }))
      );
      // RTK Query freezes cached response objects in dev to catch accidental
      // mutation - courseData's nested links arrays need to be genuinely
      // extensible (handleAddLink pushes into them), so deep-clone instead
      // of handing the frozen cache data straight to state.
      setCourseContentData(structuredClone(editCourseData.courseData || []));
    }
  },[editCourseData])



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

  const [benefits, setBenefits] = useState([{ id: Date.now(), title: "" }]);
const [prereqisites, setprereqisites] = useState([{ id: Date.now(), title: "" }]);

  const [courseContentData, setCourseContentData] = useState([
    {
      videoUrl: "",
      title: "",
      description: "",
      videoSection: " Untitled Section",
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

  const handleCourseCreate = async (e: any) => {
    const data = courseData;

    await editCourse({id:editCourseData._id,data});
  };

  return (
    <div className="w-full min-h-screen bg-white relative">
      <Heading
        title={`Edit Course${editCourseData?.name ? ` - ${editCourseData.name}` : ""} | LearnNexus Admin`}
        description="LearnNexus is a platform that provides a wide range of courses and resources for learning and self-improvement."
        keywords="Programming,MERN,Redux,React,Nextjs,Machine learning,Data science"
      />

      <div className="px-3 sm:px-4 pt-3 flex items-center gap-1.5 text-xs font-semibold text-gray-500">
        <Link href="/admin/courses" className="hover:text-[#8f9785] transition-colors">
          Live Courses
        </Link>
        <FiChevronRight size={13} className="text-gray-400" />
        <span className="text-[#1c1b1b] truncate max-w-[240px]">
          {editCourseData?.name ? `Edit: ${editCourseData.name}` : "Edit Course"}
        </span>
      </div>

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
              handleCourseCreate={handleCourseCreate}
              isEdit={true}
            />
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

export default EditCourse;
