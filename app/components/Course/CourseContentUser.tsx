/* eslint-disable react/jsx-key */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  useGetCourseContentUserQuery,
  useGetCourseDetailsQuery,
  useGetAllCoursesQuery,
  useAddNewQuestionMutation,
  useAddAnswerInQuestionMutation,
  useAddReviewInCourseMutation,
} from "@/redux/features/courses/coursesApi";
import { useUpdateRecentlyWatchedMutation } from "@/redux/features/user/userApi";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Heading from "@/app/utils/Heading";
import Loader from "../Loader/Loader";
import CourseContentSidebar from "./CourseContentSidebar";
import CoursePlayer from "@/app/utils/CoursePlayer";
import Link from "next/link";
import Image from "next/image";
import Ratings from "@/app/utils/Ratings";
import toast from "react-hot-toast";
import { format } from "timeago.js";
import avatar from "../../../public/assets/avatar.webp";
import Footer from "../Footer/Footer";
import socketIo from "socket.io-client";
import {
  FiArrowLeft,
  FiClock,
  FiAward,
  FiCheckCircle,
  FiChevronDown,
  FiChevronUp,
  FiSend,
  FiLayers,
  FiFileText,
  FiShare2,
  FiGlobe,
  FiSidebar,
  FiMessageSquare,
  FiFilter,
  FiSearch,
  FiPlus,
  FiThumbsUp,
  FiThumbsDown,
} from "react-icons/fi";
import { FaCheck, FaStar } from "react-icons/fa";
import { RiVerifiedBadgeFill } from "react-icons/ri";

const ENDPOINT = process.env.NEXT_PUBLIC_SOCKET_SERVER_URI || "";
const socketId = socketIo(ENDPOINT, {
  transports: ["websocket"],
});

type Props = {
  id: string;
  user: any;
};

// videoLength is stored as a whole number of minutes - format down to
// "Xh Ym" / "Ym" rather than fabricating false precision.
const formatMinutes = (totalMinutes: number) => {
  const mins = Math.max(0, Math.round(totalMinutes || 0));
  if (mins <= 0) return "—";
  return mins >= 60 ? `${Math.floor(mins / 60)}h ${mins % 60}m` : `${mins}m`;
};

const errorMessageOf = (err: any) =>
  (err && "data" in err ? (err.data as any)?.message : null) ||
  "Something went wrong";

const getInitials = (name?: string) => {
  if (!name) return "U";
  const parts = name.trim().split(" ");
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
};

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "qa", label: "Q&A" },
  { id: "resources", label: "Resources" },
  { id: "reviews", label: "Reviews" },
] as const;

const CourseContentUser = ({ id, user }: Props) => {
  const router = useRouter();
  const {
    data: contentData,
    isLoading,
    refetch,
  } = useGetCourseContentUserQuery(id, { refetchOnMountOrArgChange: true });

  const { data: courseDetailsData, refetch: courseRefetch } =
    useGetCourseDetailsQuery(id, { skip: !id });

  const { data: allCoursesData } = useGetAllCoursesQuery({});

  const course = courseDetailsData?.course;
  const data = contentData?.content || [];
  const [activeVideo, setActiveVideo] = useState(0);

  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]["id"]>("overview");
  const [isBioExpanded, setIsBioExpanded] = useState(false);
  const [showProgressCard, setShowProgressCard] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showScheduleBox, setShowScheduleBox] = useState(true);
  const [isOverviewDescExpanded, setIsOverviewDescExpanded] = useState(false);

  const [qaSearchQuery, setQaSearchQuery] = useState("");
  const [qaLectureFilter, setQaLectureFilter] = useState("all");
  const [qaSortBy, setQaSortBy] = useState("recommended");
  const [qaVisibleCount, setQaVisibleCount] = useState(5);
  const [showAskQuestionForm, setShowAskQuestionForm] = useState(false);

  const [reviewSearchQuery, setReviewSearchQuery] = useState("");
  const [reviewStarFilter, setReviewStarFilter] = useState("all");
  const [reviewVisibleCount, setReviewVisibleCount] = useState(5);

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [questionId, setQuestionId] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(0);

  const [
    addNewQuestion,
    { isLoading: questionCreationLoading, isSuccess, error },
  ] = useAddNewQuestionMutation();
  const [
    addAnswerInQuestion,
    { isSuccess: answerSuccess, error: answerError, isLoading: answerCreateLoading },
  ] = useAddAnswerInQuestionMutation();
  const [
    addReviewInCourse,
    { isSuccess: reviewSuccess, error: reviewError, isLoading: reviewCreateLoading },
  ] = useAddReviewInCourseMutation();
  const [updateRecentlyWatched] = useUpdateRecentlyWatchedMutation();

  const isReviewExists = course?.reviews?.find(
    (item: any) => item.user?._id === user?._id
  );

  const currentLesson = data[activeVideo];
  const totalLessons = data.length;
  const watchedContentIds = new Set<string>(
    (user?.watchedLessons || [])
      .filter((w: any) => w.courseId === id)
      .map((w: any) => w.contentId)
  );
  const watchedCount = watchedContentIds.size;
  const progressPercent =
    totalLessons > 0 ? Math.round((watchedCount / totalLessons) * 100) : 0;

  const totalCourseMinutes = data.reduce(
    (acc: number, item: any) => acc + Number(item?.videoLength || 0),
    0
  );
  const totalCourseHours =
    totalCourseMinutes >= 60 ? (totalCourseMinutes / 60).toFixed(1) : null;

  const totalQuestionsCount = data.reduce(
    (acc: number, item: any) => acc + Number(item?.questions?.length || 0),
    0
  );

  const instructor = course?.instructor;
  const instructorBio: string =
    instructor?.bio || "This instructor hasn't added a bio yet.";
  const isLongBio = instructorBio.length > 160;

  const hasRatings = (course?.reviews?.length || 0) > 0;

  const allCourseQuestions = React.useMemo(() => {
    const list: any[] = [];
    (data || []).forEach((lesson: any, lessonIdx: number) => {
      (lesson?.questions || []).forEach((q: any) => {
        list.push({
          ...q,
          lessonTitle: lesson?.title || `Lecture ${lessonIdx + 1}`,
          lessonId: lesson?._id,
          lessonIndex: lessonIdx + 1,
        });
      });
    });
    return list;
  }, [data]);

  const filteredQuestions = React.useMemo(() => {
    let list = [...allCourseQuestions];

    if (qaLectureFilter !== "all") {
      list = list.filter((q) => q.lessonId === qaLectureFilter);
    }

    if (qaSearchQuery.trim()) {
      const qLower = qaSearchQuery.toLowerCase();
      list = list.filter(
        (q) =>
          (q.question || "").toLowerCase().includes(qLower) ||
          (q.user?.name || "").toLowerCase().includes(qLower) ||
          (q.lessonTitle || "").toLowerCase().includes(qLower)
      );
    }

    if (qaSortBy === "recent") {
      list.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
    } else if (qaSortBy === "replies") {
      list.sort((a, b) => (b.questionReplies?.length || 0) - (a.questionReplies?.length || 0));
    }

    return list;
  }, [allCourseQuestions, qaLectureFilter, qaSearchQuery, qaSortBy]);

  const featuredQuestions = React.useMemo(() => {
    return [...filteredQuestions]
      .sort((a, b) => (b.questionReplies?.length || 0) - (a.questionReplies?.length || 0))
      .slice(0, 2);
  }, [filteredQuestions]);

  const ratingStats = React.useMemo(() => {
    const reviews = course?.reviews || [];
    const total = reviews.length;
    const counts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

    if (total === 0) {
      return {
        average: (course?.ratings || 0).toFixed(1),
        total: 0,
        breakdown: [
          { stars: 5, count: 0, percent: 0 },
          { stars: 4, count: 0, percent: 0 },
          { stars: 3, count: 0, percent: 0 },
          { stars: 2, count: 0, percent: 0 },
          { stars: 1, count: 0, percent: 0 },
        ],
      };
    }

    let sum = 0;
    reviews.forEach((r: any) => {
      const star = Math.min(5, Math.max(1, Math.round(r.rating || 0)));
      counts[star] = (counts[star] || 0) + 1;
      sum += Number(r.rating || 0);
    });

    const avg = (sum / total).toFixed(1);

    const breakdown = [5, 4, 3, 2, 1].map((star) => {
      const c = counts[star] || 0;
      const percent = Math.round((c / total) * 100);
      return { stars: star, count: c, percent };
    });

    return { average: avg, total, breakdown };
  }, [course]);

  const filteredReviews = React.useMemo(() => {
    let list = [...(course?.reviews || [])].reverse();

    if (reviewStarFilter !== "all") {
      const starNum = Number(reviewStarFilter);
      list = list.filter((r: any) => Math.round(r.rating || 0) === starNum);
    }

    if (reviewSearchQuery.trim()) {
      const qLower = reviewSearchQuery.toLowerCase();
      list = list.filter(
        (r: any) =>
          (r.comment || "").toLowerCase().includes(qLower) ||
          (r.user?.name || "").toLowerCase().includes(qLower)
      );
    }

    return list;
  }, [course?.reviews, reviewStarFilter, reviewSearchQuery]);

  // Real watch-progress tracking -- opening a lesson here marks it watched,
  // which is what "Your progress" up top actually reads from.
  useEffect(() => {
    if (!currentLesson?._id || user?.role !== "learner") return;
    updateRecentlyWatched({
      courseId: id,
      contentId: currentLesson._id,
      courseName: course?.name || "",
      lessonTitle: currentLesson.title || "",
      thumbnail: currentLesson?.videoThumbnail?.url || course?.thumbnail?.url,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeVideo, currentLesson?._id, course?.name, user?.role]);

  const handleQuestionSubmit = () => {
    if (!question.trim()) {
      toast.error("Question cannot be empty");
      return;
    }
    addNewQuestion({
      question,
      courseId: id,
      contentId: currentLesson?._id,
    });
  };

  const handleAnswerSubmit = () => {
    if (!answer.trim()) return;
    addAnswerInQuestion({
      answer,
      questionId,
      courseId: id,
      contentId: currentLesson?._id,
    });
  };

  const handleReviewSubmit = () => {
    if (review.length === 0) {
      toast.error("Review cannot be empty");
      return;
    }
    if (rating === 0) {
      toast.error("Please select a star rating");
      return;
    }
    addReviewInCourse({ review, courseId: id, rating });
  };

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (typeof navigator !== "undefined" && (navigator as any).share) {
        await (navigator as any).share({ title: course?.name, url });
      } else {
        await navigator.clipboard.writeText(url);
        toast.success("Link copied to clipboard");
      }
    } catch {
      // user cancelled the native share sheet -- nothing to do
    }
  };

  useEffect(() => {
    if (isSuccess) {
      setQuestion("");
      refetch();
      toast.success("Question added successfully");
      socketId.emit("notification", {
        title: "New Question Received",
        message: `New question added in ${currentLesson?.title}`,
        userId: user._id,
      });
    }
    if (answerSuccess) {
      setAnswer("");
      refetch();
      toast.success("Answer added successfully");
      if (user.role !== "admin" && user.role !== "educator") {
        socketId.emit("notification", {
          title: "New Question Received",
          message: `New question reply in ${currentLesson?.title}`,
          userId: user._id,
        });
      }
    }
    if (error) toast.error(errorMessageOf(error));
    if (answerError) toast.error(errorMessageOf(answerError));
    if (reviewSuccess) {
      setReview("");
      setRating(0);
      courseRefetch();
      toast.success("Review added successfully");
      socketId.emit("notification", {
        title: "New Review Received",
        message: `New review added in ${course?.name}`,
        userId: user._id,
      });
    }
    if (reviewError) toast.error(errorMessageOf(reviewError));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccess, answerSuccess, error, answerError, reviewSuccess, reviewError]);

  const exploreCourses = (allCoursesData?.courses || []).filter(
    (item: any) => item._id !== id
  );

  const pageTitle = course?.name
    ? `${currentLesson?.title ? `${currentLesson.title} - ` : ""}${course.name} | LearnNexus`
    : "Course | LearnNexus";
  const pageDescription =
    currentLesson?.description || course?.description || "Continue learning on LearnNexus.";
  const pageTags = (course?.tags || []).join(", ");

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-[#8f9785] selection:text-white">
      <Heading title={pageTitle} description={pageDescription} keywords={pageTags} />
      {isLoading ? (
        <Loader />
      ) : (
        <>
          {/* ── Dark player toolbar (replaces the normal site header on this page) ── */}
          <div className="w-full bg-[#1c1d1f] text-white sticky top-0 z-40">
            <div className="flex items-center justify-between gap-3 px-3 sm:px-5 h-14">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  onClick={() => router.back()}
                  aria-label="Back"
                  className="text-white/80 hover:text-white flex-shrink-0 cursor-pointer"
                >
                  <FiArrowLeft size={18} />
                </button>
                <Link href="/" className="font-extrabold text-sm tracking-tight flex-shrink-0 hidden sm:inline">
                  LearnNexus
                </Link>
                <span className="text-white/25 hidden sm:inline">|</span>
                <h1 className="text-xs sm:text-sm font-medium text-white/90 truncate">
                  {course?.name || "Course"}
                </h1>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                <button
                  onClick={() => setActiveTab("reviews")}
                  className="hidden md:flex items-center gap-1.5 text-xs font-semibold text-white/80 hover:text-white cursor-pointer"
                >
                  <FaStar size={12} />
                  <span>Leave a rating</span>
                </button>

                <div className="relative">
                  <button
                    onClick={() => setShowProgressCard(!showProgressCard)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-white/90 hover:text-white border border-white/20 rounded-full px-3 py-1.5 cursor-pointer"
                  >
                    <FiCheckCircle size={13} />
                    <span className="hidden sm:inline">Your progress</span>
                    <FiChevronDown size={12} />
                  </button>

                  {showProgressCard && (
                    <div className="absolute right-0 mt-2 w-64 bg-white text-gray-900 rounded-xl shadow-2xl border border-gray-200 p-4 space-y-2.5 z-50">
                      <div className="flex items-center justify-between text-xs font-extrabold">
                        <span>Completion</span>
                        <span className="text-[#8f9785]">{progressPercent}%</span>
                      </div>
                      <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-[#8f9785] h-2 rounded-full transition-all duration-500"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-gray-500 font-medium">
                        {watchedCount}/{totalLessons} lessons watched
                      </p>
                      <p className="text-[11px] text-gray-500 font-medium">
                        Currently on lesson {activeVideo + 1} of {totalLessons}
                      </p>
                    </div>
                  )}
                </div>

                <button
                  onClick={handleShare}
                  className="flex items-center gap-1.5 text-xs font-bold bg-white text-black rounded-full px-3.5 py-1.5 hover:bg-gray-100 cursor-pointer"
                >
                  <FiShare2 size={13} />
                  <span className="hidden sm:inline">Share</span>
                </button>
              </div>
            </div>
          </div>

          {/* ── Video (70%) + Course content sidebar (30%), no gap ── */}
          <div
            className={`grid grid-cols-1 ${
              isSidebarOpen ? "lg:grid-cols-[7fr_3fr]" : "lg:grid-cols-1"
            }`}
          >

            {/* LEFT: Video + underline tabs + tab content */}
            <div className="w-full min-w-0 border-r border-gray-200">
              <div className="relative overflow-hidden bg-black">
                <CoursePlayer
                  title={currentLesson?.title}
                  videoUrl={currentLesson?.videoUrl}
                  compact
                />
                {!isSidebarOpen && (
                  <button
                    onClick={() => setIsSidebarOpen(true)}
                    className="hidden lg:flex absolute top-3 right-3 items-center gap-1.5 bg-black/70 hover:bg-black/85 text-white text-xs font-bold px-3 py-2 rounded-lg backdrop-blur-sm transition-colors cursor-pointer"
                  >
                    <FiSidebar size={13} />
                    <span>Course content</span>
                  </button>
                )}
              </div>

              {/* Underline Tabs */}
              <div className="flex items-center gap-6 px-4 sm:px-6 border-b border-gray-200 overflow-x-auto scrollbar-none">
                {TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-3.5 text-sm font-bold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                        isActive
                          ? "border-[#8f9785] text-black"
                          : "border-transparent text-gray-500 hover:text-gray-800"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="px-4 sm:px-6 py-6">

                {/* TAB: Overview */}
                {activeTab === "overview" && (
                  <div className="space-y-8 animate-in fade-in duration-200 py-2">

                    {/* Section 1: Course Title & Header Meta */}
                    <div className="space-y-3">
                      <h1 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug">
                        {course?.name || "Untitled Course"}
                      </h1>

                      <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-gray-700">
                        <span className="flex items-center gap-1 font-bold text-amber-700">
                          <span>{hasRatings ? (course.ratings || 0).toFixed(1) : "New"}</span>
                          <FaStar size={12} className="text-amber-500" />
                          {hasRatings && (
                            <span className="text-gray-500 font-normal text-[11px] underline cursor-pointer">
                              ({course.reviews.length} rating{course.reviews.length !== 1 ? "s" : ""})
                            </span>
                          )}
                        </span>
                        <span className="text-gray-400 font-normal">
                          {course?.purchased || 0} {course?.purchased === 1 ? "Student" : "Students"}
                        </span>
                        {totalCourseMinutes > 0 && (
                          <span className="text-gray-400 font-normal">
                            {totalCourseHours ? `${totalCourseHours} hours` : formatMinutes(totalCourseMinutes)} Total
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-gray-600 font-medium pt-1">
                        <div className="flex items-center gap-1.5">
                          <FiClock size={13} className="text-gray-500" />
                          <span>
                            Last updated{" "}
                            {course?.updatedAt
                              ? new Date(course.updatedAt).toLocaleDateString("en-US", {
                                  month: "long",
                                  year: "numeric",
                                })
                              : "—"}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <FiGlobe size={13} className="text-gray-500" />
                          <span>English</span>
                        </div>
                      </div>
                    </div>

                    {/* Section 2: Schedule learning time Callout Box */}
                    {showScheduleBox && (
                      <div className="p-4 sm:p-5 rounded-2xl border border-gray-200 bg-white flex items-start gap-4 shadow-xs">
                        <div className="p-2.5 rounded-full bg-[#8f9785]/10 text-[#8f9785] flex-shrink-0 mt-0.5">
                          <FiClock size={18} />
                        </div>

                        <div className="flex-1 space-y-2">
                          <h3 className="text-sm font-bold text-gray-900">
                            Schedule learning time
                          </h3>
                          <p className="text-xs text-gray-600 leading-relaxed font-normal">
                            Learning a little each day adds up. Research shows that students who make learning a habit are more likely to reach their goals. Set time aside to learn and get reminders using your learning scheduler.
                          </p>

                          <div className="flex items-center gap-3 pt-1">
                            <button
                              onClick={() => toast.success("Learning schedule created!")}
                              className="px-4 py-1.5 rounded-full border border-[#8f9785] text-[#8f9785] hover:bg-[#8f9785]/10 text-xs font-bold transition-all cursor-pointer"
                            >
                              Get started
                            </button>
                            <button
                              onClick={() => setShowScheduleBox(false)}
                              className="px-4 py-1.5 text-xs font-bold text-gray-600 hover:text-gray-900 transition-all cursor-pointer"
                            >
                              Dismiss
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Section 3: By the numbers Grid */}
                    <div className="pt-4 border-t border-gray-200/80">
                      <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-4 sm:gap-8 text-xs">
                        <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider text-gray-500">
                          By the numbers
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 font-medium text-gray-700">
                          <div className="space-y-2">
                            <div className="flex items-center justify-between sm:justify-start sm:gap-6">
                              <span className="text-gray-500 w-24">Skill level:</span>
                              <span className="font-semibold text-gray-900">{course?.level || "All Levels"}</span>
                            </div>
                            <div className="flex items-center justify-between sm:justify-start sm:gap-6">
                              <span className="text-gray-500 w-24">Students:</span>
                              <span className="font-semibold text-gray-900">{course?.purchased || 0}</span>
                            </div>
                            <div className="flex items-center justify-between sm:justify-start sm:gap-6">
                              <span className="text-gray-500 w-24">Language:</span>
                              <span className="font-semibold text-gray-900">English</span>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center justify-between sm:justify-start sm:gap-6">
                              <span className="text-gray-500 w-28">Questions:</span>
                              <span className="font-semibold text-gray-900">{totalQuestionsCount}</span>
                            </div>
                            <div className="flex items-center justify-between sm:justify-start sm:gap-6">
                              <span className="text-gray-500 w-28">Lectures:</span>
                              <span className="font-semibold text-gray-900">{totalLessons}</span>
                            </div>
                            <div className="flex items-center justify-between sm:justify-start sm:gap-6">
                              <span className="text-gray-500 w-28">Video:</span>
                              <span className="font-semibold text-gray-900">
                                {totalCourseHours ? `${totalCourseHours} total hours` : formatMinutes(totalCourseMinutes)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Section 4: Certificates */}
                    <div className="pt-4 border-t border-gray-200/80">
                      <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-4 sm:gap-8 text-xs items-start">
                        <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider text-gray-500">
                          Certificates
                        </h3>

                        <div className="space-y-3">
                          <p className="text-gray-700 font-medium">
                            Get LearnNexus certificate by completing entire course
                          </p>

                          <button
                            onClick={() => toast.success("Complete all lessons to claim your certificate!")}
                            className="w-full sm:w-auto px-6 py-2 rounded-xl border border-[#8f9785] text-[#8f9785] hover:bg-[#8f9785]/10 text-xs font-bold transition-all cursor-pointer"
                          >
                            LearnNexus certificate
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Section 5: Features */}
                    <div className="pt-4 border-t border-gray-200/80">
                      <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-4 sm:gap-8 text-xs">
                        <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider text-gray-500">
                          Features
                        </h3>

                        <div className="space-y-1.5 text-gray-700 font-medium">
                          <p>Full lifetime access</p>
                          <p>Access on any device via your browser</p>
                        </div>
                      </div>
                    </div>

                    {/* Section 6: Description */}
                    <div className="pt-4 border-t border-gray-200/80">
                      <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-4 sm:gap-8 text-xs">
                        <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider text-gray-500">
                          Description
                        </h3>

                        <div className="space-y-3">
                          <div
                            className={`text-gray-700 leading-relaxed font-normal text-xs ${
                              !isOverviewDescExpanded && (course?.description?.length || 0) > 300
                                ? "line-clamp-4"
                                : ""
                            }`}
                          >
                            {course?.description || "No description available for this course yet."}
                          </div>

                          {(course?.description?.length || 0) > 300 && (
                            <button
                              onClick={() => setIsOverviewDescExpanded(!isOverviewDescExpanded)}
                              className="text-xs font-bold text-[#8f9785] hover:underline inline-flex items-center gap-1 cursor-pointer"
                            >
                              {isOverviewDescExpanded ? (
                                <>
                                  Show less <FiChevronUp size={13} />
                                </>
                              ) : (
                                <>
                                  Show more <FiChevronDown size={13} />
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                  </div>
                )}

                {/* TAB: Q&A */}
                {activeTab === "qa" && (
                  <div className="space-y-8 animate-in fade-in duration-200 py-2">

                    {/* Search & Filter Header Bar */}
                    <div className="space-y-4">
                      {/* Search Bar */}
                      <div className="flex items-center gap-2">
                        <div className="relative flex-1">
                          <input
                            type="text"
                            value={qaSearchQuery}
                            onChange={(e) => setQaSearchQuery(e.target.value)}
                            placeholder="Search all course questions"
                            className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-xl text-xs text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#8f9785] transition-all font-sans"
                          />
                        </div>
                        <button
                          type="button"
                          className="px-4 py-2.5 rounded-xl bg-[#8f9785] hover:bg-[#7a8271] text-white flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <FiSearch size={16} />
                        </button>
                      </div>

                      {/* Filters & Sort Row */}
                      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                        <div className="flex flex-wrap items-center gap-4">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-gray-600">Filters:</span>
                            <select
                              value={qaLectureFilter}
                              onChange={(e) => setQaLectureFilter(e.target.value)}
                              className="px-3 py-1.5 bg-white border border-gray-300 rounded-xl text-xs font-semibold text-gray-800 focus:outline-none focus:border-[#8f9785] cursor-pointer"
                            >
                              <option value="all">All lectures</option>
                              {data.map((item: any, idx: number) => (
                                <option key={item._id || idx} value={item._id}>
                                  Lecture {idx + 1}: {item.title}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-gray-600">Sort by:</span>
                            <select
                              value={qaSortBy}
                              onChange={(e) => setQaSortBy(e.target.value)}
                              className="px-3 py-1.5 bg-white border border-gray-300 rounded-xl text-xs font-semibold text-gray-800 focus:outline-none focus:border-[#8f9785] cursor-pointer"
                            >
                              <option value="recommended">Sort by recommended</option>
                              <option value="recent">Sort by most recent</option>
                              <option value="replies">Sort by most replies</option>
                            </select>
                          </div>
                        </div>

                        {(qaSearchQuery || qaLectureFilter !== "all" || qaSortBy !== "recommended") && (
                          <button
                            onClick={() => {
                              setQaSearchQuery("");
                              setQaLectureFilter("all");
                              setQaSortBy("recommended");
                            }}
                            className="px-4 py-1.5 rounded-xl border border-[#8f9785] text-[#8f9785] hover:bg-[#8f9785]/10 font-bold transition-all cursor-pointer flex items-center gap-1.5"
                          >
                            <FiFilter size={13} />
                            <span>Clear filters</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Featured questions in this course */}
                    {featuredQuestions.length > 0 && (
                      <div className="space-y-4 pt-2 border-t border-gray-100">
                        <h3 className="text-sm font-extrabold text-gray-900 flex items-center gap-2">
                          <span>Featured questions in this course</span>
                          <span className="text-gray-400 font-normal">({featuredQuestions.length})</span>
                        </h3>

                        <div className="space-y-3">
                          {featuredQuestions.map((q: any, idx: number) => (
                            <QuestionCard
                              key={q._id || idx}
                              q={q}
                              user={user}
                              answer={answer}
                              setAnswer={setAnswer}
                              handleAnswerSubmit={handleAnswerSubmit}
                              setQuestionId={setQuestionId}
                              answerCreateLoading={answerCreateLoading}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* All questions in this course */}
                    <div className="space-y-4 pt-2 border-t border-gray-100">
                      <h3 className="text-sm font-extrabold text-gray-900 flex items-center gap-2">
                        <span>All questions in this course</span>
                        <span className="text-gray-400 font-normal">({filteredQuestions.length})</span>
                      </h3>

                      {filteredQuestions.length > 0 ? (
                        <div className="space-y-3">
                          {filteredQuestions.slice(0, qaVisibleCount).map((q: any, idx: number) => (
                            <QuestionCard
                              key={q._id || idx}
                              q={q}
                              user={user}
                              answer={answer}
                              setAnswer={setAnswer}
                              handleAnswerSubmit={handleAnswerSubmit}
                              setQuestionId={setQuestionId}
                              answerCreateLoading={answerCreateLoading}
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8 bg-gray-50 rounded-2xl border border-dashed border-gray-200 space-y-2">
                          <p className="text-xs text-gray-500 font-medium">
                            No questions match your current filters.
                          </p>
                          <button
                            onClick={() => setShowAskQuestionForm(true)}
                            className="text-xs font-bold text-[#8f9785] hover:underline"
                          >
                            Be the first to ask a question!
                          </button>
                        </div>
                      )}

                      {/* "See more" Pagination Button */}
                      {qaVisibleCount < filteredQuestions.length && (
                        <div className="pt-2 flex justify-center">
                          <button
                            onClick={() => setQaVisibleCount((prev) => prev + 5)}
                            className="w-full py-2.5 rounded-xl border border-[#8f9785] text-[#8f9785] hover:bg-[#8f9785]/10 text-xs font-bold transition-all cursor-pointer text-center"
                          >
                            See more
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Bottom CTA & Ask Question Form */}
                    <div className="pt-4 border-t border-gray-200/80 space-y-4">
                      {!showAskQuestionForm ? (
                        <div className="flex items-center gap-4">
                          <button
                            onClick={() => setShowAskQuestionForm(true)}
                            className="px-5 py-2.5 rounded-xl bg-[#8f9785] hover:bg-[#7a8271] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer"
                          >
                            <FiPlus size={15} />
                            <span>Ask a new question</span>
                          </button>
                        </div>
                      ) : (
                        <div className="p-4 sm:p-5 rounded-2xl border border-gray-200 bg-white shadow-xs space-y-3">
                          <div className="flex items-center justify-between">
                            <h4 className="text-xs font-bold text-gray-900">Ask a new question</h4>
                            <button
                              onClick={() => setShowAskQuestionForm(false)}
                              className="text-xs font-semibold text-gray-400 hover:text-gray-700 cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>

                          <textarea
                            value={question}
                            onChange={(e) => setQuestion(e.target.value)}
                            placeholder="Type your question here in detail..."
                            rows={3}
                            className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:bg-white focus:outline-none focus:border-[#8f9785] transition-all font-sans"
                          />

                          <div className="flex items-center justify-between pt-1">
                            <span className="text-[11px] text-gray-400 font-medium">
                              Posting to {currentLesson?.title || "current lesson"}
                            </span>
                            <button
                              onClick={() => {
                                handleQuestionSubmit();
                                setShowAskQuestionForm(false);
                              }}
                              disabled={questionCreationLoading || !question.trim()}
                              className="px-4 py-2 bg-[#8f9785] hover:bg-[#7a8271] text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                            >
                              <FiSend size={13} />
                              <span>Submit Question</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                  </div>
                )}

                {/* TAB: Resources */}
                {activeTab === "resources" && (
                  <div className="space-y-2 animate-in fade-in duration-200 text-xs">
                    <h3 className="text-sm font-bold text-gray-900">Lesson Resources</h3>
                    {currentLesson?.links?.length > 0 ? (
                      <div className="space-y-2 pt-1">
                        {currentLesson.links.map((item: any, index: number) => (
                          <div
                            key={index}
                            className="p-3 bg-gray-50 rounded-xl border border-gray-200/80 flex items-center justify-between gap-2"
                          >
                            <span className="text-xs font-bold text-black flex items-center gap-2 min-w-0">
                              <FiFileText size={13} className="text-gray-500 flex-shrink-0" />
                              <span className="truncate">{item.title || "Resource Link"}</span>
                            </span>
                            <Link
                              className="text-xs font-bold text-[#8f9785] hover:underline flex-shrink-0"
                              href={item.url}
                              target="_blank"
                            >
                              Open &rarr;
                            </Link>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 pt-1">No external resources attached to this lesson.</p>
                    )}
                  </div>
                )}

                {/* TAB: Reviews */}
                {activeTab === "reviews" && (
                  <div className="space-y-8 animate-in fade-in duration-200 py-2">

                    {/* Section 1: Student Feedback Overview */}
                    <div className="space-y-4">
                      <h3 className="text-base font-bold text-gray-900">
                        Student feedback
                      </h3>

                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-12 p-5 sm:p-6 rounded-2xl bg-gray-50/80 border border-gray-200/80">
                        {/* Rating Score Card */}
                        <div className="text-center sm:text-left space-y-1 flex-shrink-0">
                          <div className="text-4xl sm:text-5xl font-black text-amber-600 leading-none">
                            {ratingStats.average}
                          </div>
                          <div className="flex items-center justify-center sm:justify-start gap-1 text-amber-500 pt-1">
                            <Ratings rating={Number(ratingStats.average)} />
                          </div>
                          <span className="text-xs font-bold text-amber-700 block pt-0.5">
                            Course Rating
                          </span>
                        </div>

                        {/* Breakdown Progress Bars */}
                        <div className="flex-1 w-full space-y-2 max-w-lg">
                          {ratingStats.breakdown.map((item) => (
                            <div key={item.stars} className="flex items-center gap-3 text-xs">
                              {/* Progress bar */}
                              <div className="flex-1 h-2.5 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-slate-500 transition-all duration-300 rounded-full"
                                  style={{ width: `${item.percent}%` }}
                                />
                              </div>

                              {/* Star Representation */}
                              <div className="flex items-center gap-0.5 text-amber-500 w-20 justify-end flex-shrink-0">
                                {[1, 2, 3, 4, 5].map((s) => (
                                  <FaStar
                                    key={s}
                                    size={10}
                                    className={s <= item.stars ? "text-amber-500" : "text-gray-300"}
                                  />
                                ))}
                              </div>

                              {/* Percentage Link */}
                              <button
                                onClick={() =>
                                  setReviewStarFilter(
                                    reviewStarFilter === String(item.stars) ? "all" : String(item.stars)
                                  )
                                }
                                className="text-xs font-bold text-[#8f9785] hover:underline w-10 text-right cursor-pointer flex-shrink-0"
                              >
                                {item.percent}%
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Section 2: Reviews Search & Filter Controls */}
                    <div className="space-y-4 pt-2 border-t border-gray-100">
                      <h3 className="text-base font-bold text-gray-900">
                        Reviews
                      </h3>

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs">
                        {/* Search Bar */}
                        <div className="flex items-center gap-2 flex-1 max-w-md">
                          <input
                            type="text"
                            value={reviewSearchQuery}
                            onChange={(e) => setReviewSearchQuery(e.target.value)}
                            placeholder="Search reviews"
                            className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-xl text-xs text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#8f9785] transition-all font-sans"
                          />
                          <button
                            type="button"
                            className="px-4 py-2.5 rounded-xl bg-[#8f9785] hover:bg-[#7a8271] text-white flex items-center justify-center transition-colors cursor-pointer flex-shrink-0"
                          >
                            <FiSearch size={16} />
                          </button>
                        </div>

                        {/* Filter Ratings Dropdown */}
                        <div className="flex items-center gap-2 self-end sm:self-auto">
                          <span className="font-semibold text-gray-600">Filter ratings</span>
                          <select
                            value={reviewStarFilter}
                            onChange={(e) => setReviewStarFilter(e.target.value)}
                            className="px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl text-xs font-semibold text-gray-800 focus:outline-none focus:border-[#8f9785] cursor-pointer"
                          >
                            <option value="all">All ratings</option>
                            <option value="5">5 stars</option>
                            <option value="4">4 stars</option>
                            <option value="3">3 stars</option>
                            <option value="2">2 stars</option>
                            <option value="1">1 star</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Section 3: Leave a Review Box */}
                    {!isReviewExists && (
                      <div className="p-4 sm:p-5 bg-white rounded-2xl border border-gray-200 shadow-xs space-y-3">
                        <h4 className="text-xs font-bold text-gray-900">Leave a Course Review</h4>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <FaStar
                              key={i}
                              size={20}
                              className={`cursor-pointer transition-colors ${
                                rating >= i ? "text-amber-400" : "text-gray-300"
                              }`}
                              onClick={() => setRating(i)}
                            />
                          ))}
                          <span className="text-xs font-semibold text-gray-500 ml-2">
                            {rating > 0 ? `${rating} star${rating > 1 ? "s" : ""}` : "Select rating"}
                          </span>
                        </div>
                        <textarea
                          value={review}
                          onChange={(e) => setReview(e.target.value)}
                          placeholder="Share your experience with this course..."
                          rows={3}
                          className="w-full p-3.5 text-xs bg-gray-50 border border-gray-200 rounded-xl font-sans text-gray-900 focus:bg-white focus:outline-none focus:border-[#8f9785] transition-all"
                        />
                        <button
                          onClick={handleReviewSubmit}
                          disabled={reviewCreateLoading || !rating || !review.trim()}
                          className="px-5 py-2 rounded-xl bg-[#8f9785] hover:bg-[#7a8271] text-white text-xs font-bold shadow-xs transition-all cursor-pointer disabled:opacity-50"
                        >
                          Submit Review
                        </button>
                      </div>
                    )}

                    {/* Section 4: Reviews List */}
                    <div className="space-y-1 pt-1">
                      {filteredReviews.length > 0 ? (
                        <div className="divide-y divide-gray-100">
                          {filteredReviews.slice(0, reviewVisibleCount).map((item: any, index: number) => (
                            <ReviewCard key={item._id || index} item={item} />
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                          <p className="text-xs text-gray-500 font-medium">
                            No reviews found matching your criteria.
                          </p>
                        </div>
                      )}

                      {/* "See more" Pagination Button */}
                      {reviewVisibleCount < filteredReviews.length && (
                        <div className="pt-4 flex justify-center">
                          <button
                            onClick={() => setReviewVisibleCount((prev) => prev + 5)}
                            className="w-full py-2.5 rounded-xl border border-[#8f9785] text-[#8f9785] hover:bg-[#8f9785]/10 text-xs font-bold transition-all cursor-pointer text-center"
                          >
                            See more
                          </button>
                        </div>
                      )}
                    </div>

                  </div>
                )}

              </div>
            </div>

            {/* RIGHT: Course content sidebar */}
            {isSidebarOpen && (
              <div className="w-full min-w-0 lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)]">
                <CourseContentSidebar
                  data={data}
                  activeVideo={activeVideo}
                  setActiveVideo={setActiveVideo}
                  watchedContentIds={watchedContentIds}
                  onCollapse={() => setIsSidebarOpen(false)}
                />
              </div>
            )}

          </div>

          {/* ── "Explore More Courses" Grid Section ── */}
          {exploreCourses.length > 0 && (
            <div className="px-4 sm:px-6 lg:px-10 pt-12 pb-16 space-y-6 border-t border-gray-100">

              <div className="flex items-center justify-between">
                <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
                  Explore More Courses
                </h2>

                <Link
                  href="/courses"
                  className="text-xs font-bold text-[#8f9785] hover:underline"
                >
                  View All &rarr;
                </Link>
              </div>

              {/* Course Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {exploreCourses.slice(0, 3).map((item: any) => {
                  const itemMinutes = (item.courseData || []).reduce(
                    (acc: number, lesson: any) => acc + Number(lesson?.videoLength || 0),
                    0
                  );
                  return (
                    <div
                      key={item._id}
                      className="rounded-3xl border border-gray-200/80 p-5 bg-white shadow-xs hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        {/* Top Badges */}
                        <div className="flex items-center gap-2">
                          {item.categories && (
                            <span className="px-2.5 py-0.5 rounded-full bg-black text-white text-[10px] font-bold">
                              {item.categories}
                            </span>
                          )}
                          {item.level && (
                            <span className="px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-800 text-[10px] font-bold border border-gray-200">
                              {item.level}
                            </span>
                          )}
                        </div>

                        {/* Course Title */}
                        <h3 className="text-base font-extrabold text-gray-900 leading-snug">
                          {item.name}
                        </h3>

                        <p className="text-xs text-gray-600 leading-relaxed font-normal line-clamp-2">
                          {item.description}
                        </p>

                        {/* Stats */}
                        <div className="flex items-center gap-3 text-xs font-semibold text-gray-700 pt-1">
                          <span className="flex items-center gap-1 text-amber-700">
                            ⭐ {(item.ratings || 0).toFixed(1)} ({item.reviews?.length || 0})
                          </span>
                          {itemMinutes > 0 && (
                            <>
                              <span>&bull;</span>
                              <span className="flex items-center gap-1">
                                <FiClock size={12} /> {formatMinutes(itemMinutes)}
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Instructor & CTA */}
                      <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <Image
                            src={item.instructor?.avatar?.url || avatar}
                            alt={item.instructor?.name || "Instructor"}
                            width={32}
                            height={32}
                            className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                          />
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-gray-900 truncate">
                              {item.instructor?.name || "LearnNexus Instructor"}
                            </h4>
                            <span className="text-[10px] text-gray-400 font-medium block">Instructor</span>
                          </div>
                        </div>

                        <Link
                          href={`/course/${item._id}`}
                          className="px-3.5 py-1.5 rounded-xl bg-gray-900 hover:bg-black text-white text-xs font-bold transition-all cursor-pointer flex-shrink-0"
                        >
                          View Course
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          )}

          {/* Footer */}
          <Footer />
        </>
      )}
    </div>
  );
};

const QuestionCard = ({
  q,
  answer,
  setAnswer,
  handleAnswerSubmit,
  setQuestionId,
  answerCreateLoading,
}: any) => {
  const [isReplying, setIsReplying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const initials = getInitials(q?.user?.name);
  const replyCount = q?.questionReplies?.length || 0;

  return (
    <div className="p-4 sm:p-4.5 rounded-2xl border border-gray-200/90 bg-white hover:border-gray-300 transition-all space-y-3 shadow-xs">
      <div className="flex items-start justify-between gap-3">
        {/* User Monogram / Avatar & Details */}
        <div className="flex items-start gap-3 min-w-0 flex-1">
          {q?.user?.avatar?.url ? (
            <Image
              src={q.user.avatar.url}
              alt={q.user.name || "User"}
              width={36}
              height={36}
              className="w-9 h-9 rounded-full object-cover flex-shrink-0 border border-gray-200"
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-gray-900 text-white text-xs font-extrabold flex items-center justify-center flex-shrink-0 shadow-xs">
              {initials}
            </div>
          )}

          <div className="space-y-1 min-w-0 flex-1">
            <h4 className="text-xs sm:text-sm font-bold text-gray-900 leading-snug">
              {q?.question}
            </h4>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-medium text-gray-500 pt-0.5">
              <span className="text-[#8f9785] font-bold cursor-pointer hover:underline">
                {q?.user?.name || "Student"}
              </span>
              <span>&bull;</span>
              <span className="text-[#8f9785] font-semibold cursor-pointer hover:underline">
                {q?.lessonTitle || "Lesson"}
              </span>
              <span>&bull;</span>
              <span>{q?.createdAt ? format(q.createdAt) : "Recently"}</span>
            </div>
          </div>
        </div>

        {/* Reply count / expand toggle */}
        <div className="flex items-center gap-3 text-xs font-semibold text-gray-600 flex-shrink-0 pt-0.5">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-gray-200 hover:bg-gray-100 text-gray-700 transition-all cursor-pointer"
          >
            <span className="font-bold text-xs">{replyCount}</span>
            <FiMessageSquare size={13} />
          </button>
        </div>
      </div>

      {/* Expanded Replies */}
      {(isExpanded || isReplying) && (
        <div className="pt-3 border-t border-gray-100 space-y-3 pl-3 sm:pl-12">
          {q?.questionReplies?.map((reply: any, i: number) => (
            <div key={i} className="flex gap-2.5 text-xs bg-gray-50/70 p-3 rounded-xl border border-gray-100">
              <Image
                src={reply?.user?.avatar?.url || avatar}
                alt=""
                width={24}
                height={24}
                className="w-6 h-6 rounded-full object-cover flex-shrink-0 mt-0.5"
              />
              <div className="space-y-1 flex-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-900 flex items-center gap-1">
                    {reply?.user?.name}
                    {reply?.user?.role === "admin" && (
                      <RiVerifiedBadgeFill className="text-[#8f9785]" size={12} />
                    )}
                  </span>
                  <span className="text-[10px] text-gray-400">
                    {reply?.createdAt ? format(reply.createdAt) : ""}
                  </span>
                </div>
                <p className="text-gray-700 leading-relaxed font-medium">{reply?.answer}</p>
              </div>
            </div>
          ))}

          {isReplying ? (
            <div className="space-y-2 pt-1">
              <input
                type="text"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your reply..."
                className="w-full p-2.5 text-xs bg-white border border-gray-200 rounded-xl text-black focus:outline-none focus:border-[#8f9785]"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setQuestionId(q._id);
                    handleAnswerSubmit();
                    setIsReplying(false);
                  }}
                  disabled={answerCreateLoading || !answer.trim()}
                  className="px-3.5 py-1.5 bg-[#8f9785] hover:bg-[#7a8271] text-white rounded-xl text-xs font-bold disabled:opacity-50 cursor-pointer"
                >
                  Send Reply
                </button>
                <button
                  onClick={() => setIsReplying(false)}
                  className="px-3.5 py-1.5 bg-gray-200 text-gray-600 rounded-xl text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setIsReplying(true)}
              className="text-xs font-bold text-[#8f9785] hover:underline cursor-pointer"
            >
              + Reply to question
            </button>
          )}
        </div>
      )}
    </div>
  );
};

const ReviewCard = ({ item }: { item: any }) => {
  const [helpful, setHelpful] = useState<boolean | null>(null);
  const initials = getInitials(item?.user?.name);

  return (
    <div className="py-5 border-b border-gray-100 last:border-b-0 space-y-2">
      <div className="flex items-start gap-3">
        {item?.user?.avatar?.url ? (
          <Image
            src={item.user.avatar.url}
            alt={item.user.name || "Student"}
            width={38}
            height={38}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border border-gray-200 flex-shrink-0"
          />
        ) : (
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-900 text-white text-xs font-extrabold flex items-center justify-center flex-shrink-0 shadow-xs">
            {initials}
          </div>
        )}

        <div className="space-y-1.5 flex-1 min-w-0">
          <h4 className="text-xs sm:text-sm font-bold text-gray-900">
            {item?.user?.name || "Anonymous Student"}
          </h4>

          <div className="flex items-center gap-2">
            <Ratings rating={item?.rating || 5} />
            <span className="text-[11px] text-gray-400 font-medium">
              {item?.createdAt ? format(item.createdAt) : "Recently"}
            </span>
          </div>

          <p className="text-xs text-gray-700 font-normal leading-relaxed pt-0.5">
            {item?.comment}
          </p>

          {/* Was this review helpful? */}
          <div className="pt-2 space-y-1.5">
            <span className="text-[11px] font-medium text-gray-400 block">
              Was this review helpful?
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setHelpful(helpful === true ? null : true)}
                className={`p-1.5 rounded-full border transition-colors cursor-pointer ${
                  helpful === true
                    ? "bg-[#8f9785]/10 border-[#8f9785] text-[#8f9785]"
                    : "border-gray-300 text-gray-600 hover:border-gray-400"
                }`}
              >
                <FiThumbsUp size={13} />
              </button>
              <button
                onClick={() => setHelpful(helpful === false ? null : false)}
                className={`p-1.5 rounded-full border transition-colors cursor-pointer ${
                  helpful === false
                    ? "bg-red-50 border-red-300 text-red-600"
                    : "border-gray-300 text-gray-600 hover:border-gray-400"
                }`}
              >
                <FiThumbsDown size={13} />
              </button>

              <button
                onClick={() => toast.success("Review reported to moderators")}
                className="text-xs font-bold text-gray-600 hover:text-gray-900 underline ml-2 cursor-pointer"
              >
                Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseContentUser;
