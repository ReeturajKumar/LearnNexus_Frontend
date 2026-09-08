/* eslint-disable react/jsx-key */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { styles } from "@/app/styless/style";
import CoursePlayer from "@/app/utils/CoursePlayer";
import {
  useAddAnswerInQuestionMutation,
  useAddNewQuestionMutation,
  useAddReviewInCourseMutation,
  useGetCourseDetailsQuery,
} from "@/redux/features/courses/coursesApi";
import { useUpdateRecentlyWatchedMutation } from "@/redux/features/user/userApi";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  AiFillStar,
  AiOutlineArrowLeft,
  AiOutlineArrowRight,
  AiOutlineStar,
} from "react-icons/ai";
import { BiMessage } from "react-icons/bi";
import { format } from "timeago.js";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import Ratings from "@/app/utils/Ratings";
import socketIo from "socket.io-client";
import { FiClock, FiAward, FiBookmark, FiHeart, FiCheckCircle } from "react-icons/fi";
import { FaHeart, FaStar } from "react-icons/fa";

const ENDPOINT = process.env.NEXT_PUBLIC_SOCKET_SERVER_URI || "";
const socketId = socketIo(ENDPOINT, {
  transports: ["websocket"],
});

type Props = {
  data: any;
  id: string;
  activeVideo: number;
  setActiveVideo: (activeVideo: number) => void;
  user: any;
  refetch: any;
};

const CourseContentMedia = ({
  data,
  activeVideo,
  setActiveVideo,
  user,
  refetch,
  id,
}: Props) => {
  const [activeBar, setActiveBar] = useState(0);
  const [question, setQuestion] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(0);
  const [answer, setAnswer] = useState("");
  const [questionId, setQuestionId] = useState("");
  const [isSaved, setIsSaved] = useState(false);

  const { data: courseData, refetch: courseRefetch } = useGetCourseDetailsQuery(id, {
    refetchOnMountOrArgChange: true,
  });
  const [
    addNewQuestion,
    { isLoading: questionCreationLoading, isSuccess, error },
  ] = useAddNewQuestionMutation({});
  const [
    addAnswerInQuestion,
    {
      isSuccess: answerSuccess,
      error: answerError,
      isLoading: answerCreateLoading,
    },
  ] = useAddAnswerInQuestionMutation();

  const course = courseData?.course;
  const [
    addReviewInCourse,
    {
      isSuccess: reviewSuccess,
      error: reviewError,
      isLoading: reviewCreateLoading,
    },
  ] = useAddReviewInCourseMutation();
  const isReviewExists = course?.reviews?.find(
    (item: any) => item.user._id === user._id
  );

  const [updateRecentlyWatched] = useUpdateRecentlyWatchedMutation();

  useEffect(() => {
    const lesson = data?.[activeVideo];
    if (!lesson?._id || user?.role !== "learner") return;

    updateRecentlyWatched({
      courseId: id,
      contentId: lesson._id,
      courseName: course?.name || "",
      lessonTitle: lesson.title || "",
      thumbnail: lesson?.videoThumbnail?.url || course?.thumbnail?.url,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeVideo, data, course?.name, user?.role]);

  const handleQuestionSubmit = () => {
    if (question.length === 0) {
      toast.error("Question cannot be empty");
    } else {
      addNewQuestion({
        question,
        courseId: id,
        contentId: data[activeVideo]._id,
      });
    }
  };

  useEffect(() => {
    if (isSuccess) {
      setQuestion("");
      refetch();
      toast.success("Question Added Successfully");
      socketId.emit("notification", {
        title: "New Question Received",
        message: `New question added in ${data[activeVideo].title}`,
        userId: user._id,
      });
    }
    if (answerSuccess) {
      setAnswer("");
      refetch();
      toast.success("Answer Added Successfully");
      if (user.role !== "admin" && user.role !== "educator") {
        socketId.emit("notification", {
          title: "New Question Received",
          message: `New question reply in ${data[activeVideo].title}`,
          userId: user._id,
        });
      }
    }
    if (error) {
      if ("data" in error) {
        const errorMessage = error.data as any;
        toast.error(errorMessage.data.message);
      }
    }
    if (answerError) {
      if ("data" in answerError) {
        const errorMessage = answerError.data as any;
        toast.error(errorMessage.data.message);
      }
    }
    if (reviewSuccess) {
      setReview("");
      courseRefetch();
      toast.success("Review Added Successfully");
      socketId.emit("notification", {
        title: "New Review Received",
        message: `New review added in ${data[activeVideo].title}`,
        userId: user._id,
      });
    }
    if (reviewError) {
      if ("data" in reviewError) {
        const errorMessage = reviewError.data as any;
        toast.error(errorMessage.data.message);
      }
    }
  }, [activeVideo, answerError, answerSuccess, courseRefetch, data, error, isSuccess, refetch, reviewError, reviewSuccess, user._id, user.role]);

  const handleAnswerSubmit = () => {
    addAnswerInQuestion({
      answer,
      questionId: questionId,
      courseId: id,
      contentId: data[activeVideo]._id,
    });
  };

  const handleReviewSubmit = () => {
    if (review.length === 0) {
      toast.error("Review cannot be empty");
    } else {
      addReviewInCourse({
        review,
        courseId: id,
        rating,
      });
    }
  };

  const handleToggleSave = () => {
    setIsSaved(!isSaved);
    toast.success(isSaved ? "Lesson removed from saved" : "Lesson saved successfully!");
  };

  return (
    <div className="w-full space-y-6 font-sans">
      
      {/* ── 1. Video Player Container with Live Badge ── */}
      <div className="relative rounded-2xl overflow-hidden border border-gray-200 shadow-sm bg-black">
        <CoursePlayer
          title={data[activeVideo]?.title}
          videoUrl={data[activeVideo]?.videoUrl}
        />
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 bg-red-500 text-white font-extrabold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-md animate-pulse pointer-events-none">
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
          Live
        </div>
      </div>

      {/* ── 2. Lesson Title, Rating & Description Box ── */}
      <div className="bg-white rounded-2xl border border-gray-200/80 p-5 sm:p-6 shadow-sm space-y-4">
        
        {/* Title & Star Rating Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h1 className="text-xl sm:text-2xl font-black text-black tracking-tight leading-tight">
            {data[activeVideo]?.title}
          </h1>

          <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200/60 rounded-full px-3 py-1 flex-shrink-0 self-start sm:self-auto">
            <Ratings rating={course?.ratings || 4.8} />
            <span className="text-xs font-bold text-amber-700 ml-1">
              {(course?.ratings || 4.8).toFixed(1)}
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
          {data[activeVideo]?.description ||
            "Learn how core concepts and automation work together to solve real-world problems, streamline workflows, and boost productivity without needing a technical background."}
        </p>

        {/* Lesson Features Pill Bar (Matching Reference Screenshot 1:1) */}
        <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-gray-100">
          <button
            onClick={handleToggleSave}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              isSaved
                ? "bg-rose-50 text-rose-600 border border-rose-200"
                : "bg-gray-50 text-gray-700 border border-gray-200 hover:bg-gray-100"
            }`}
          >
            {isSaved ? (
              <FaHeart className="text-rose-500" size={12} />
            ) : (
              <FiHeart className="text-rose-500" size={12} />
            )}
            <span>{isSaved ? "Saved Lesson" : "Save Lesson"}</span>
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-50 text-gray-700 border border-gray-200 text-xs font-bold">
            <FiClock size={13} className="text-brand-sage" />
            <span>{data[activeVideo]?.videoLength || 12}m duration</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-50 text-gray-700 border border-gray-200 text-xs font-bold">
            <FiAward size={13} className="text-brand-sage" />
            <span>Certificate on completion</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-50 text-gray-700 border border-gray-200 text-xs font-bold">
            <span className="text-brand-sage font-black">🔰</span>
            <span>{course?.level || "Beginner & Intermediate"}</span>
          </div>
        </div>

        {/* Previous & Next Lesson Controls */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <button
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeVideo === 0
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-[#8f9785] hover:bg-[#7a8271] text-white shadow-sm"
            }`}
            onClick={() => setActiveVideo(Math.max(activeVideo - 1, 0))}
            disabled={activeVideo === 0}
          >
            <AiOutlineArrowLeft size={14} /> Previous Lesson
          </button>

          <button
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              data.length - 1 === activeVideo
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-[#8f9785] hover:bg-[#7a8271] text-white shadow-sm"
            }`}
            onClick={() =>
              setActiveVideo(
                activeVideo < data.length - 1 ? activeVideo + 1 : activeVideo
              )
            }
            disabled={data.length - 1 === activeVideo}
          >
            Next Lesson <AiOutlineArrowRight size={14} />
          </button>
        </div>

      </div>

      {/* ── 3. Tabs Navigation (Overview, Resources, Q&A, Reviews) ── */}
      <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-sm space-y-4">
        
        {/* Tab Buttons */}
        <div className="flex items-center gap-2 border-b border-gray-100 pb-3 overflow-x-auto scrollbar-none">
          {["Overview", "Resources", "Q&A", "Reviews"].map((item, index) => (
            <button
              key={index}
              onClick={() => setActiveBar(index)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex-shrink-0 cursor-pointer ${
                activeBar === index
                  ? "bg-[#8f9785] text-white shadow-sm"
                  : "bg-gray-50 text-gray-600 border border-gray-200 hover:bg-gray-100"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Tab Content Panels */}
        <div className="pt-2">
          
          {/* Overview */}
          {activeBar === 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-black">Lesson Overview</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                {data[activeVideo]?.description ||
                  "No detailed overview provided for this lesson."}
              </p>
            </div>
          )}

          {/* Resources */}
          {activeBar === 1 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-black">Lesson Resources &amp; Downloads</h3>
              {data[activeVideo]?.links?.length > 0 ? (
                <div className="space-y-2">
                  {data[activeVideo].links.map((item: any, index: number) => (
                    <div
                      key={index}
                      className="p-3 bg-gray-50 rounded-xl border border-gray-200/80 flex items-center justify-between"
                    >
                      <span className="text-xs font-bold text-black">
                        {item.title || "Resource Link"}
                      </span>
                      <Link
                        className="text-xs font-bold text-brand-sage hover:underline"
                        href={item.url}
                        target="_blank"
                      >
                        Open Resource &rarr;
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-400 font-medium">No external resources attached to this lesson.</p>
              )}
            </div>
          )}

          {/* Q&A */}
          {activeBar === 2 && (
            <div className="space-y-4">
              <div className="flex gap-3">
                <Image
                  src={user.avatar ? user.avatar.url : "/assets/avatar.webp"}
                  width={36}
                  height={36}
                  alt=""
                  className="w-9 h-9 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1 space-y-2">
                  <textarea
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Ask a question about this lesson..."
                    rows={3}
                    className="w-full p-3 text-xs bg-gray-50 border border-gray-200 rounded-xl font-sans text-black focus:outline-none focus:border-brand-sage"
                  />
                  <div className="flex justify-end">
                    <button
                      onClick={handleQuestionSubmit}
                      disabled={questionCreationLoading}
                      className="px-4 py-2 rounded-xl bg-[#8f9785] hover:bg-[#7a8271] text-white text-xs font-bold shadow-sm transition-all cursor-pointer disabled:opacity-50"
                    >
                      Submit Question
                    </button>
                  </div>
                </div>
              </div>

              {/* Questions List */}
              <div className="space-y-4 pt-2 border-t border-gray-100">
                {data[activeVideo]?.questions?.map((item: any, index: number) => (
                  <CommentItem
                    key={index}
                    data={data}
                    activeVideo={activeVideo}
                    item={item}
                    index={index}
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

          {/* Reviews */}
          {activeBar === 3 && (
            <div className="space-y-4">
              {!isReviewExists && (
                <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <h4 className="text-xs font-bold text-black">Leave a Course Review</h4>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <FaStar
                        key={i}
                        size={18}
                        className={`cursor-pointer transition-colors ${
                          rating >= i ? "text-amber-400" : "text-gray-300"
                        }`}
                        onClick={() => setRating(i)}
                      />
                    ))}
                  </div>
                  <textarea
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                    placeholder="Share your experience with this course..."
                    rows={3}
                    className="w-full p-3 text-xs bg-white border border-gray-200 rounded-xl font-sans text-black focus:outline-none focus:border-brand-sage"
                  />
                  <button
                    onClick={handleReviewSubmit}
                    disabled={reviewCreateLoading}
                    className="px-4 py-2 rounded-xl bg-[#8f9785] hover:bg-[#7a8271] text-white text-xs font-bold shadow-sm transition-all cursor-pointer disabled:opacity-50"
                  >
                    Submit Review
                  </button>
                </div>
              )}

              {/* Reviews List */}
              <div className="space-y-3">
                {course?.reviews?.map((item: any, index: number) => (
                  <div key={index} className="p-3.5 bg-gray-50/70 rounded-xl border border-gray-100 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Image
                          src={item.user?.avatar?.url || "/assets/avatar.webp"}
                          alt=""
                          width={28}
                          height={28}
                          className="w-7 h-7 rounded-full object-cover"
                        />
                        <span className="text-xs font-bold text-black">{item.user?.name}</span>
                      </div>
                      <Ratings rating={item.rating} />
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed pl-9">{item.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

    </div>
  );
};

const CommentItem = ({
  data,
  activeVideo,
  item,
  answer,
  setAnswer,
  handleAnswerSubmit,
  setQuestionId,
  answerCreateLoading,
}: any) => {
  const [reply, setReply] = useState(false);

  return (
    <div className="p-3.5 bg-gray-50/70 rounded-xl border border-gray-100 space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Image
            src={item?.user?.avatar?.url || "/assets/avatar.webp"}
            alt=""
            width={28}
            height={28}
            className="w-7 h-7 rounded-full object-cover"
          />
          <div>
            <h5 className="text-xs font-bold text-black flex items-center gap-1">
              {item?.user?.name}
              {item?.user?.role === "admin" && (
                <RiVerifiedBadgeFill className="text-brand-sage" size={13} />
              )}
            </h5>
            <small className="text-[10px] text-gray-400">{format(item?.createdAt)}</small>
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-700 font-medium pl-9 leading-relaxed">{item?.question}</p>

      {/* Answers */}
      {item?.questionReplies?.map((item: any, i: number) => (
        <div key={i} className="pl-9 pt-2 border-t border-gray-100 flex gap-2">
          <Image
            src={item?.user?.avatar?.url || "/assets/avatar.webp"}
            alt=""
            width={24}
            height={24}
            className="w-6 h-6 rounded-full object-cover flex-shrink-0 mt-0.5"
          />
          <div>
            <h5 className="text-[11px] font-bold text-black flex items-center gap-1">
              {item?.user?.name}
              {item?.user?.role === "admin" && (
                <RiVerifiedBadgeFill className="text-brand-sage" size={12} />
              )}
            </h5>
            <p className="text-xs text-gray-600 leading-relaxed">{item?.answer}</p>
            <small className="text-[9px] text-gray-400">{format(item?.createdAt)}</small>
          </div>
        </div>
      ))}

      {/* Reply input */}
      <div className="pl-9 pt-1">
        {!reply ? (
          <button
            onClick={() => setReply(true)}
            className="text-[11px] font-bold text-brand-sage hover:underline"
          >
            Reply
          </button>
        ) : (
          <div className="space-y-2 pt-1">
            <input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Type your reply..."
              className="w-full p-2 text-xs bg-white border border-gray-200 rounded-lg text-black focus:outline-none focus:border-brand-sage"
            />
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setQuestionId(item._id);
                  handleAnswerSubmit();
                }}
                disabled={answerCreateLoading}
                className="px-3 py-1 bg-[#8f9785] text-white rounded-lg text-xs font-bold"
              >
                Send Reply
              </button>
              <button
                onClick={() => setReply(false)}
                className="px-3 py-1 bg-gray-200 text-gray-600 rounded-lg text-xs font-bold"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseContentMedia;
