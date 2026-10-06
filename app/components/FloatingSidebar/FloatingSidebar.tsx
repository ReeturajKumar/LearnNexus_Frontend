"use client";
import React, { useEffect, useState } from "react";
import { FaLinkedinIn, FaStar } from "react-icons/fa";
import { FiMail, FiX, FiSend, FiMenu, FiMousePointer } from "react-icons/fi";
import toast from "react-hot-toast";
import { useClerk, useUser } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import {
  COURSE_EXPLORER_HINT_EVENT,
  COURSE_EXPLORER_HINT_MS,
  openCourseExplorer,
} from "../../utils/courseExplorerEvents";
import {
  useCreatePlatformReviewMutation,
  useGetMyPlatformReviewQuery,
  useUpdateMyPlatformReviewMutation,
} from "../../../redux/features/platformReview/platformReviewApi";

const RATING_LABELS: Record<number, string> = {
  1: "Terrible",
  2: "Not great",
  3: "Okay",
  4: "Pretty good",
  5: "Love it!",
};

const FloatingSidebar = () => {
  const [ratingModalOpen, setRatingModalOpen] = useState(false);
  // 0 = nothing picked yet, so every star starts unfilled.
  const [selectedRating, setSelectedRating] = useState(0);
  // Star the pointer is currently over -- previews the fill without
  // committing, and falls back to selectedRating once the pointer leaves.
  const [hoveredRating, setHoveredRating] = useState(0);
  const [feedbackText, setFeedbackText] = useState("");

  const { isSignedIn } = useUser();
  const { openSignIn } = useClerk();
  const pathname = usePathname();
  const isCoursesPage = pathname === "/courses";

  // The profile page and the admin dashboard have their own left-edge
  // rails, which this bar would sit on top of -- so it stays off them.
  const isHiddenRoute =
    pathname === "/profile" ||
    pathname === "/admin" ||
    (pathname?.startsWith("/admin/") ?? false);

  // Pointer shown after the courses slider finishes its arrival peek, to
  // say where it went. Fired by the courses page, drawn here because this
  // is where the button it points at lives.
  const [showExploreHint, setShowExploreHint] = useState(false);

  useEffect(() => {
    const onHint = () => setShowExploreHint(true);
    window.addEventListener(COURSE_EXPLORER_HINT_EVENT, onHint);
    return () => window.removeEventListener(COURSE_EXPLORER_HINT_EVENT, onHint);
  }, []);

  useEffect(() => {
    if (!showExploreHint) return;
    const timer = setTimeout(() => setShowExploreHint(false), COURSE_EXPLORER_HINT_MS);
    return () => clearTimeout(timer);
  }, [showExploreHint]);

  // Leaving /courses strands the pointer, since the slider it refers to
  // is gone with the page.
  useEffect(() => {
    if (!isCoursesPage) setShowExploreHint(false);
  }, [isCoursesPage]);

  // Fetched whenever there's a session (guests would just 401): the bar
  // needs it up front to decide whether to offer the rating button or,
  // once they've already rated, the NexGenie chatbot in its place. The
  // create/update mutations invalidate this, so the swap happens as soon
  // as a review is submitted.
  const { data: myReviewData, isLoading: loadingMyReview } =
    useGetMyPlatformReviewQuery(undefined, {
      skip: !isSignedIn,
    });

  const existingReview = myReviewData?.review || null;
  const hasRated = Boolean(isSignedIn && existingReview);

  // The chatbot owns its own open state; click its launcher the same way
  // the Header's NexGenie button does.
  const openChatbot = () => {
    const chatBtn = document.querySelector(".chat-button") as HTMLElement | null;
    chatBtn?.click();
  };

  const [createReview, { isLoading: creating }] = useCreatePlatformReviewMutation();
  const [updateReview, { isLoading: updating }] = useUpdateMyPlatformReviewMutation();
  const submitting = creating || updating;

  // Prefill with whatever they said last time, so reopening the modal is an
  // edit rather than a blank slate.
  useEffect(() => {
    if (!ratingModalOpen || !existingReview) return;
    setSelectedRating(existingReview.rating);
    setFeedbackText(existingReview.comment || "");
  }, [ratingModalOpen, existingReview]);

  const closeModal = () => {
    setRatingModalOpen(false);
    setSelectedRating(0);
    setHoveredRating(0);
    setFeedbackText("");
  };

  const openModal = () => {
    // Ratings are restricted to signed-in users, so send guests to Clerk
    // first and bring them back to the page they were on.
    if (!isSignedIn) {
      openSignIn({ forceRedirectUrl: pathname, signUpForceRedirectUrl: pathname });
      return;
    }
    setRatingModalOpen(true);
  };

  const handleRatingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedRating) {
      toast.error("Please select a star rating first");
      return;
    }

    try {
      const payload = { rating: selectedRating, comment: feedbackText.trim() };
      // The backend allows one review per account -- update the existing
      // one instead of trying (and failing) to create a second.
      if (existingReview) {
        await updateReview(payload).unwrap();
        toast.success("Your review has been updated. Thank you!");
      } else {
        await createReview(payload).unwrap();
        toast.success(`Thank you for rating us ${selectedRating} stars!`);
      }
      closeModal();
    } catch (err: any) {
      toast.error(err?.data?.message || "Couldn't submit your review");
    }
  };

  // What the stars should look like right now: hover wins while the pointer
  // is over the row, otherwise the committed selection.
  const displayedRating = hoveredRating || selectedRating;

  // Bailing out here, after every hook has run, keeps the hook order
  // stable across route changes.
  if (isHiddenRoute) return null;

  return (
    <>
      {/* Global Floating Edge Bar attached to Left Screen Edge -- hidden
          below md (768px), where it would sit on top of page content. */}
      <div className="fixed left-0 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center font-sans">
        <div className="bg-gradient-to-b from-[#8f9785] to-[#7a8271] text-white rounded-r-xl shadow-[3px_0_18px_rgba(143,151,133,0.35)] py-3 px-2 flex flex-col items-center gap-3.5 transition-all duration-300">
          {/* 0. Explore Courses -- only on the courses page, where there's
                a slider for it to open. */}
          {isCoursesPage && (
            <>
              <button
                onClick={() => {
                  setShowExploreHint(false);
                  openCourseExplorer();
                }}
                className="group relative w-8.5 h-8.5 flex items-center justify-center cursor-pointer"
                title="Explore Courses"
                aria-label="Explore Courses"
              >
                <FiMenu className="w-[18px] h-[18px] text-white" />

                {/* Arrival pointer -- sits just outside the bar, pointing
                    back at this button. */}
                {showExploreHint && (
                  <span className="absolute left-full ml-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5 pointer-events-none animate-bounce">
                    <FiMousePointer className="w-4 h-4 text-[#8f9785] shrink-0" />
                    <span className="px-2 py-1 rounded-lg bg-[#8f9785] text-white text-[10px] font-bold shadow-md whitespace-nowrap">
                      Click here for more options
                    </span>
                  </span>
                )}
              </button>
              <div className="w-5 h-px bg-white/25" />
            </>
          )}

          {/* 1. LinkedIn Button */}
          <a
            href="https://www.linkedin.com/in/reeturaj-kumar-372963238/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative w-8.5 h-8.5 flex items-center justify-center"
            title="LinkedIn Profile"
          >
            <FaLinkedinIn className="w-[18px] h-[18px] text-white" />
          </a>

          {/* 2. Email Support Button */}
          <a
            href="mailto:reeturajvats587@gmail.com"
            className="group relative w-8.5 h-8.5 flex items-center justify-center cursor-pointer"
            title="Send Email"
          >
            <FiMail className="w-[18px] h-[18px] text-white" />
          </a>

          {/* 3. Rating -- or, once this user has already rated, the
              NexGenie chatbot takes its slot. */}
          {hasRated ? (
            <button
              onClick={openChatbot}
              className="group relative w-8.5 h-8.5 flex items-center justify-center cursor-pointer"
              title="Ask NexGenie"
              aria-label="Open NexGenie chatbot"
            >
              <img
                src="/assets/nexgenie.png"
                alt="NexGenie"
                className="w-7 h-7 object-contain shrink-0 block"
              />
            </button>
          ) : (
            <button
              onClick={openModal}
              className="group relative w-8.5 h-8.5 flex items-center justify-center cursor-pointer"
              title="Give Us Rating"
            >
              <img
                src="/assets/Rating.jpg"
                alt="Rating"
                className="w-5 h-5 rounded-full object-cover shrink-0 block"
              />
            </button>
          )}
        </div>
      </div>

      {/* Interactive Rating Modal */}
      {ratingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={closeModal}
          />
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl p-6 z-50 border border-gray-100 space-y-4 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="text-base font-bold text-gray-900">
                {existingReview ? "Update Your Rating" : "Give Us Rating"}
              </h3>
              <button
                onClick={closeModal}
                className="w-7 h-7 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 flex items-center justify-center transition-colors cursor-pointer"
              >
                <FiX size={16} />
              </button>
            </div>

            <p className="text-xs text-gray-500 leading-relaxed text-center">
              How is your experience with LearnNexus Portal? Tap stars to rate us!
            </p>

            {/* Interactive Stars -- all unfilled until one is tapped */}
            <div
              className="flex items-center justify-center gap-2 py-1"
              onMouseLeave={() => setHoveredRating(0)}
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setSelectedRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  aria-label={`Rate ${star} out of 5`}
                  className="p-1 cursor-pointer transition-transform hover:scale-125 focus:outline-none"
                >
                  <FaStar
                    className={`w-7 h-7 transition-colors ${star <= displayedRating ? "text-amber-400" : "text-gray-200"
                      }`}
                  />
                </button>
              ))}
            </div>

            {/* Keeps its height whether or not a star is picked, so the
                modal doesn't jump as you hover across the row. */}
            <p className="h-4 text-xs font-semibold text-center text-[#8f9785]">
              {displayedRating ? RATING_LABELS[displayedRating] : ""}
            </p>

            <form onSubmit={handleRatingSubmit} className="space-y-3">
              <textarea
                rows={4}
                maxLength={1000}
                placeholder="Write your feedback or suggestions (optional)..."
                className="w-full text-xs text-gray-800 bg-gray-50 border border-gray-200 rounded-xl p-3 outline-none focus:border-[#8f9785] focus:bg-white transition-all placeholder-gray-400 resize-none font-sans"
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
              />
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-50 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!selectedRating || submitting || loadingMyReview}
                  className="flex-1 py-2.5 rounded-xl bg-[#8f9785] hover:bg-[#7a8271] text-xs font-bold text-white shadow-xs transition cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#8f9785]"
                >
                  <FiSend size={12} />
                  {submitting ? "Submitting..." : existingReview ? "Update" : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingSidebar;
