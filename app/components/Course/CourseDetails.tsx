/* eslint-disable react/jsx-key */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import CoursePlayer from "@/app/utils/CoursePlayer";
import Ratings from "@/app/utils/Ratings";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { format } from "timeago.js";
import {
  FaCheck,
  FaHeart,
} from "react-icons/fa";
import {
  FiChevronDown,
  FiChevronUp,
  FiArrowUpRight,
  FiHeart,
  FiClock,
  FiBookOpen,
  FiAward,
  FiFileText,
  FiTool,
  FiX,
  FiLock,
  FiLayers,
} from "react-icons/fi";
import CourseContentList from "../Course/CourseContentList";
import { Elements } from "@stripe/react-stripe-js";
import CheckoutForm from "../Payments/CheckoutForm";
import Image from "next/image";
import avatar from "../../../public/assets/avatar.webp";
import toast from "react-hot-toast";
import { usePathname, useRouter } from "next/navigation";
import axios from "axios";
import { useClerk } from "@clerk/nextjs";
import { useToggleWishlistMutation } from "@/redux/features/user/userApi";
import { useCreatePaymentIntentMutation } from "@/redux/features/orders/ordersApi";

type Props = {
  data: any;
  user: any;
  stripePromise: any;
};

// videoLength is stored as a whole number of minutes - format down to
// "Xh Ym" / "Ym" rather than fabricating false precision.
const formatMinutes = (totalMinutes: number) => {
  const mins = Math.max(0, Math.round(totalMinutes || 0));
  if (mins <= 0) return "—";
  return mins >= 60 ? `${Math.floor(mins / 60)}h ${mins % 60}m` : `${mins}m`;
};

// Remembers "what the user was trying to do" across the trip through
// Clerk's sign-in flow. Kept in sessionStorage (not just component state)
// because a fresh sign-in can navigate/remount this page, which would wipe
// plain useState -- sessionStorage survives that and still resumes.
const PENDING_ACTION_KEY = "ln_pending_course_action";
type PendingAction = { courseId: string; action: "enroll" | "wishlist" };

const readPendingAction = (): PendingAction | null => {
  try {
    const raw = sessionStorage.getItem(PENDING_ACTION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const writePendingAction = (action: PendingAction) => {
  try {
    sessionStorage.setItem(PENDING_ACTION_KEY, JSON.stringify(action));
  } catch {
    // sessionStorage unavailable (e.g. private mode) -- worst case the user
    // just has to click again after signing in.
  }
};

const clearPendingAction = () => {
  try {
    sessionStorage.removeItem(PENDING_ACTION_KEY);
  } catch {
    // no-op
  }
};

const CourseDetails = ({
  data,
  user,
  stripePromise,
}: Props) => {
  const [open, setOpen] = useState(false);
  const [clientSecret, setClientSecret] = useState("");
  const [activeTab, setActiveTab] = useState<
    "info" | "outline" | "prerequisites" | "reviews"
  >("info");
  const [isExpanded, setIsExpanded] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { openSignIn } = useClerk();
  const [toggleWishlist, { isLoading: isTogglingWishlist }] =
    useToggleWishlistMutation();
  // Created on demand, the moment the user actually clicks "Enrol Now" --
  // not eagerly on page load, so it can't race Clerk's session hydration
  // and silently leave the checkout modal empty.
  const [createPaymentIntent, { isLoading: isStartingCheckout }] =
    useCreatePaymentIntentMutation();

  const currentPrice = data?.price ?? 0;
  // Only treat estimatedPrice as a "was" price when it's actually higher -
  // otherwise there's nothing real to strike through.
  const originalPrice =
    data?.estimatedPrice && data.estimatedPrice > currentPrice
      ? data.estimatedPrice
      : null;

  const isPurchased =
    user && user?.courses?.find((item: any) => item._id === data._id);
  const isSaved = !!(user?.wishlist || []).includes(data?._id);

  const proceedWithOrder = async () => {
    if (isPurchased) return;

    if (currentPrice === 0) {
      try {
        const res = await axios.post(
          `${process.env.NEXT_PUBLIC_SERVER_URI}/free`,
          { courseId: data._id },
          { withCredentials: true }
        );

        if (res.status === 200) {
          toast.success("Enrolled Successfully");
          router.push(`/course-access/${data._id}`);
        }
      } catch (err: any) {
        toast.error(err.response?.data?.message || "Enrollment failed");
      }

      return;
    }

    if (isStartingCheckout) return;

    try {
      const res: any = await createPaymentIntent(data._id).unwrap();
      setClientSecret(res.client_secret);
      setOpen(true);
    } catch (err: any) {
      toast.error(
        err?.data?.message || "Couldn't start checkout, please try again"
      );
    }
  };

  const proceedWithToggleSave = async () => {
    if (isTogglingWishlist) return;

    const wasSaved = isSaved;
    try {
      await toggleWishlist(data._id).unwrap();
      toast.success(wasSaved ? "Removed from saved" : "Course saved to wishlist!");
    } catch (err: any) {
      toast.error(err?.data?.message || "Couldn't update wishlist");
    }
  };

  const handleOrder = async () => {
    if (!user) {
      writePendingAction({ courseId: data._id, action: "enroll" });
      // Force Clerk back to *this* course page after sign-in -- otherwise
      // it falls back to NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL
      // (the home page here), navigating away before enrollment can resume.
      openSignIn({ forceRedirectUrl: pathname, signUpForceRedirectUrl: pathname });
      return;
    }
    await proceedWithOrder();
  };

  const handleToggleSave = async () => {
    if (!user) {
      writePendingAction({ courseId: data._id, action: "wishlist" });
      openSignIn({ forceRedirectUrl: pathname, signUpForceRedirectUrl: pathname });
      return;
    }
    await proceedWithToggleSave();
  };

  // Resumes whatever the user clicked before being asked to sign in, the
  // moment `user` actually shows up. Reads from sessionStorage rather than
  // component state since the redirect above can remount this page (state
  // set on the earlier instance would otherwise just vanish).
  useEffect(() => {
    if (!user) return;
    const pending = readPendingAction();
    if (!pending || pending.courseId !== data._id) return;
    clearPendingAction();
    if (pending.action === "enroll") proceedWithOrder();
    else if (pending.action === "wishlist") proceedWithToggleSave();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, data._id]);

  const instructor = data?.instructor;
  const instructorRoleLabel =
    instructor?.role === "admin"
      ? "Admin"
      : instructor?.role === "educator"
      ? "Educator"
      : null;

  const description: string =
    data?.description || "No description provided for this course yet.";
  const isLongDescription = description.length > 220;

  const tagList: string[] = (data?.tags || [])
    .flatMap((t: string) => String(t).split(","))
    .map((t: string) => t.trim())
    .filter(Boolean);

  const totalMinutes = (data?.courseData || []).reduce(
    (acc: number, item: any) => acc + Number(item?.videoLength || 0),
    0
  );

  const hasRatings = (data?.reviews?.length || 0) > 0;

  return (
    <div className="min-h-screen bg-white font-sans pt-16 sm:pt-20 pb-20 selection:bg-[#8f9785] selection:text-white">
      <div className="w-[94%] max-w-7xl mx-auto">

        {/* ── 2-Column Grid Layout (Left 35% | Right 65%) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* ── LEFT COLUMN (4 of 12 cols): Video, Price, Instructor, Stats, Tools ── */}
            <div className="lg:col-span-4 w-full space-y-5">

              {/* 1. Video Player Preview Box */}
              <div className="bg-slate-950 rounded-2xl overflow-hidden relative shadow-xs border border-gray-200">
                <CoursePlayer videoUrl={data?.demoUrl} title={data?.name} />
              </div>

              {/* 2. Pricing & Enrollment Box */}
              <div className="space-y-3.5 pt-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-gray-900 tracking-tight">
                    ₹{currentPrice}
                  </span>
                  {originalPrice && (
                    <span className="text-sm line-through text-gray-400 font-semibold">
                      ₹{originalPrice}
                    </span>
                  )}
                </div>

                {/* Primary Action Buttons */}
                <div className="flex items-center gap-2">
                  {isPurchased ? (
                    <Link
                      className="flex-1 py-3 rounded-xl bg-[#8f9785] hover:bg-[#7a8271] text-white text-xs font-bold text-center shadow-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
                      href={`/course-access/${data?._id}`}
                    >
                      <span>Enrol Now</span>
                      <FiArrowUpRight size={14} />
                    </Link>
                  ) : (
                    <button
                      onClick={handleOrder}
                      disabled={isStartingCheckout}
                      className="flex-1 py-3 rounded-xl bg-[#8f9785] hover:bg-[#7a8271] text-white text-xs font-bold text-center shadow-xs transition-all cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <span>{isStartingCheckout ? "Starting checkout…" : "Enrol Now"}</span>
                      {!isStartingCheckout && <FiArrowUpRight size={14} />}
                    </button>
                  )}

                  <button
                    onClick={handleToggleSave}
                    disabled={isTogglingWishlist}
                    aria-label={isSaved ? "Remove from wishlist" : "Add to wishlist"}
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all cursor-pointer flex-shrink-0 disabled:opacity-60 ${
                      isSaved
                        ? "border-rose-200 text-rose-500 bg-rose-50"
                        : "border-gray-200 text-gray-500 hover:border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    {isSaved ? <FaHeart size={15} /> : <FiHeart size={16} />}
                  </button>
                </div>
              </div>

              {/* 3. Instructor Profile Card */}
              <div className="p-4 rounded-2xl border border-gray-200/80 bg-white space-y-3">
                <div className="flex items-start gap-3">
                  <Image
                    src={instructor?.avatar?.url || avatar}
                    alt={instructor?.name || "Instructor"}
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-full object-cover border border-gray-200 flex-shrink-0"
                  />
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-sm font-bold text-gray-900 truncate">
                        {instructor?.name || "LearnNexus Instructor"}
                      </h4>
                      {instructorRoleLabel && (
                        <span className="px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200 text-[10px] font-semibold">
                          {instructorRoleLabel}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed font-normal">
                  {instructor?.bio || "This instructor hasn't added a bio yet."}
                </p>
              </div>

              {/* 4. Course Detail Card */}
              <div className="p-4 rounded-2xl border border-gray-200/80 bg-white space-y-3">
                <h3 className="text-sm font-bold text-gray-900">Course Detail</h3>
                <div className="space-y-2 text-xs text-gray-700 font-medium">
                  <div className="flex items-center gap-2.5">
                    <FiAward className="text-purple-600 flex-shrink-0" size={15} />
                    <span>
                      {hasRatings
                        ? `${(data.ratings || 0).toFixed(1)} (${data.reviews.length} Review${data.reviews.length !== 1 ? "s" : ""})`
                        : "No ratings yet"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <FiBookOpen className="text-blue-600 flex-shrink-0" size={15} />
                    <span>{data?.courseData?.length || 0} Lessons &amp; Modules</span>
                  </div>
                  {data?.level && (
                    <div className="flex items-center gap-2.5">
                      <FiLayers className="text-rose-600 flex-shrink-0" size={15} />
                      <span>Level: {data.level}</span>
                    </div>
                  )}
                  {totalMinutes > 0 && (
                    <div className="flex items-center gap-2.5">
                      <FiFileText className="text-emerald-600 flex-shrink-0" size={15} />
                      <span>{formatMinutes(totalMinutes)} Total Video Length</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2.5">
                    <FiClock className="text-amber-600 flex-shrink-0" size={15} />
                    <span>
                      Last Update:{" "}
                      {data?.updatedAt
                        ? format(data.updatedAt)
                        : data?.createdAt
                        ? format(data.createdAt)
                        : "—"}
                    </span>
                  </div>
                </div>
              </div>

              {/* 5. Tags Card */}
              {tagList.length > 0 && (
                <div className="p-4 rounded-2xl border border-gray-200/80 bg-white space-y-2">
                  <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                    <FiTool size={14} className="text-gray-500" />
                    Tags
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {tagList.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 text-[11px] font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* 6. What'll you get Card */}
              <div className="p-4 rounded-2xl border border-gray-200/80 bg-white space-y-2">
                <h3 className="text-sm font-bold text-gray-900">What&apos;ll you get</h3>
                <ul className="text-xs text-gray-600 space-y-1.5 font-medium">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8f9785]" />
                    Full lifetime access to video lessons
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8f9785]" />
                    Verified Certificate of Completion
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8f9785]" />
                    Access to course materials &amp; resource links
                  </li>
                </ul>
              </div>

            </div>

            {/* ── RIGHT COLUMN (8 of 12 cols): Course Banner, Tabs, What'll Learn, Certificate ── */}
            <div className="lg:col-span-8 w-full space-y-6">

              {/* 1. Header / Hero Card (Category & Description) */}
              <div className="p-5 sm:p-6 rounded-2xl border border-gray-200/80 bg-white space-y-3">
                <div className="space-y-1">
                  <span className="text-sm font-bold text-gray-900 block">
                    {data?.categories || "General"}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
                    {data?.name || "Untitled Course"}
                  </h2>
                </div>

                <div className="text-xs sm:text-sm text-gray-600 leading-relaxed space-y-2">
                  <p className={!isExpanded && isLongDescription ? "line-clamp-3" : ""}>
                    {description}
                  </p>
                </div>

                {isLongDescription && (
                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-gray-800 hover:text-[#8f9785] transition-colors cursor-pointer pt-1"
                  >
                    <span>{isExpanded ? "See Less" : "See More"}</span>
                    {isExpanded ? <FiChevronUp size={14} /> : <FiChevronDown size={14} />}
                  </button>
                )}
              </div>

              {/* 2. Segmented Tab System */}
              <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
                {[
                  { id: "info", label: "Course Info" },
                  { id: "outline", label: "Course Outline" },
                  { id: "prerequisites", label: "Prerequisites" },
                  { id: "reviews", label: "Reviews" },
                ].map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`px-4 py-2 rounded-lg text-xs transition-all cursor-pointer whitespace-nowrap font-medium ${
                        isActive
                          ? "bg-black text-white font-semibold shadow-xs"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* 3. Tab Content View */}

              {/* TAB 1: Course Info */}
              {activeTab === "info" && (
                <div className="space-y-6 animate-in fade-in duration-200">

                  {/* What'll you learn Grid */}
                  <div className="space-y-4">
                    <h3 className="text-base font-bold text-gray-900">What&apos;ll you learn</h3>
                    {data?.benefits?.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {data.benefits.map((item: any, idx: number) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-800 font-medium">
                            <div className="w-4 h-4 rounded-full bg-gray-900 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                              <FaCheck size={8} />
                            </div>
                            <span className="leading-snug">{item.title}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-gray-500 font-medium">
                        No specific learning outcomes have been listed for this course yet.
                      </p>
                    )}
                  </div>

                  {/* Earn your certificate Box */}
                  <div className="p-6 rounded-2xl border border-gray-200/80 bg-gray-50/50 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="space-y-2 max-w-md">
                      <h3 className="text-base font-bold text-gray-900">Earn your certificate</h3>
                      <p className="text-xs text-gray-600 leading-relaxed font-normal">
                        Complete your course, submit all assignment and earn your certificate. Add this credential to your LinkedIn profile, resume, or CV Share it on social media and in your performance review.
                      </p>
                    </div>

                    {/* Right side Certificate Graphic Card */}
                    <div className="bg-white border border-gray-200 shadow-xs rounded-xl p-5 text-center flex flex-col items-center justify-center min-w-[200px] w-full md:w-auto relative">
                      <div className="w-9 h-9 rounded-full bg-gray-50 border border-gray-200 text-gray-900 flex items-center justify-center mb-3">
                        <FiLock size={16} />
                      </div>
                      <span className="text-xs font-bold text-gray-900 mb-4 block">
                        Certificate on completion
                      </span>
                      <div className="w-16 h-0.5 bg-gray-200 rounded-full mb-2" />
                      <span className="font-serif italic text-xs text-gray-400">
                        Ch.F..
                      </span>
                    </div>
                  </div>

                </div>
              )}

              {/* TAB 2: Course Outline */}
              {activeTab === "outline" && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-gray-900">Course Outline</h3>
                    <span className="text-xs text-gray-500 font-medium">
                      {data?.courseData?.length || 0} Lessons
                    </span>
                  </div>
                  <CourseContentList data={data?.courseData} isDemo={true} />
                </div>
              )}

              {/* TAB 3: Prerequisites */}
              {activeTab === "prerequisites" && (
                <div className="p-6 rounded-2xl border border-gray-200/80 bg-gray-50/50 space-y-3 animate-in fade-in duration-200 text-xs">
                  <h3 className="text-sm font-bold text-gray-900">Prerequisites</h3>
                  {data?.prereqisites?.length > 0 ? (
                    <ul className="space-y-2 text-gray-700">
                      {data.prereqisites.map((item: any, idx: number) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 p-3 bg-white rounded-xl border border-gray-200"
                        >
                          <div className="w-4 h-4 rounded-full bg-gray-900 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                            <FaCheck size={8} />
                          </div>
                          <span className="font-medium">{item.title}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-gray-500 font-medium">
                      No prerequisites — this course is beginner-friendly!
                    </p>
                  )}
                </div>
              )}

              {/* TAB 4: Reviews */}
              {activeTab === "reviews" && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  {hasRatings ? (
                    <>
                      <div className="flex items-center gap-3 p-4 bg-gray-50 border border-gray-200 rounded-2xl">
                        <h3 className="text-2xl font-black text-gray-900 flex items-center gap-2">
                          {(data.ratings || 0).toFixed(1)}
                          <Ratings rating={data.ratings || 0} />
                        </h3>
                        <span className="text-xs font-semibold text-gray-600">
                          Based on {data.reviews.length} Student Review{data.reviews.length !== 1 ? "s" : ""}
                        </span>
                      </div>

                      <div className="space-y-3">
                        {[...data.reviews].reverse().map((item: any, index: number) => (
                          <div
                            className="p-4 bg-white border border-gray-200 rounded-2xl space-y-2 text-xs"
                            key={index}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2.5">
                                <Image
                                  src={item?.user?.avatar?.url || avatar}
                                  alt={item?.user?.name || "Student"}
                                  width={32}
                                  height={32}
                                  className="w-8 h-8 rounded-full object-cover"
                                />
                                <div>
                                  <h5 className="font-bold text-gray-900">{item?.user?.name}</h5>
                                  <Ratings rating={item.rating} />
                                </div>
                              </div>
                              <span className="text-[10px] text-gray-400">{format(item.createdAt)}</span>
                            </div>
                            <p className="text-gray-600 leading-relaxed pl-10">{item.comment}</p>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <p className="text-xs text-gray-500 font-medium text-center py-6">
                      No reviews yet — be the first to review this course!
                    </p>
                  )}
                </div>
              )}

            </div>

          </div>
      </div>

      {/* ── Stripe Payment Checkout Modal ── */}
      {open && (
        <div className="w-full min-h-screen bg-black/60 backdrop-blur-sm fixed top-0 left-0 z-50 flex items-center justify-center p-3 sm:p-4">
          {/* max-h + flex column so the header stays put and the body
              scrolls internally -- the Payment Element (plus Link's "save
              my info" fields) can get taller than the viewport, especially
              on mobile, and the Pay button must never end up unreachable
              below the fold. */}
          <div className="w-full max-w-lg max-h-[90vh] bg-white rounded-2xl sm:rounded-3xl border border-gray-200 shadow-2xl relative animate-in fade-in duration-200 font-sans flex flex-col overflow-hidden">
            <div className="w-full flex justify-between items-center px-4 sm:px-6 py-3.5 sm:py-4 border-b border-gray-100 flex-shrink-0">
              <h3 className="text-sm font-bold text-gray-900">Complete Checkout</h3>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close checkout"
                className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 flex items-center justify-center transition-colors flex-shrink-0"
              >
                <FiX size={16} />
              </button>
            </div>
            <div className="w-full overflow-y-auto px-4 sm:px-6 py-4">
              {stripePromise && clientSecret && (
                <Elements stripe={stripePromise} options={{ clientSecret }}>
                  <CheckoutForm setOpen={setOpen} data={data} user={user} />
                </Elements>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default CourseDetails;
