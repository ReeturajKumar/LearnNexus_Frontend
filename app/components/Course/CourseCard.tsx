/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Ratings from "@/app/utils/Ratings";
import { isValidMediaUrl } from "@/app/utils/isValidMediaUrl";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { FC } from "react";
import { useUser } from "@clerk/nextjs";
import toast from "react-hot-toast";
import { FiHeart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { useGetMeQuery, useToggleWishlistMutation } from "@/redux/features/user/userApi";

type Props = {
  item: any;
  isProfile?: boolean;
};

// Heart toggle -- bookmarks/unbookmarks this course on the signed-in
// user's wishlist. Self-contained so every CourseCard (home, catalog,
// profile, lists, recommendations) gets it for free with no prop drilling.
// Sits on the thumbnail itself, distinct from CourseListMenu's "⋯" which
// (on profile pages) sits at the outer card corner.
const WishlistButton: FC<{ courseId: string }> = ({ courseId }) => {
  const { isSignedIn } = useUser();
  const { data } = useGetMeQuery(undefined, { skip: !isSignedIn });
  const [toggleWishlist, { isLoading }] = useToggleWishlistMutation();
  const router = useRouter();

  const isWishlisted: boolean = (data?.user?.wishlist || []).includes(courseId);

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isSignedIn) {
      toast.error("Sign in to add courses to your wishlist");
      router.push("/sign-in");
      return;
    }
    if (isLoading) return;

    try {
      await toggleWishlist(courseId).unwrap();
    } catch (err: any) {
      toast.error(err?.data?.message || "Couldn't update wishlist");
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
      title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
      className="absolute top-2 right-2 z-10 flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 backdrop-blur-sm shadow-sm text-gray-600 hover:text-rose-500 transition-all disabled:opacity-60"
      disabled={isLoading}
    >
      {isWishlisted ? (
        <FaHeart size={14} className="text-rose-500" />
      ) : (
        <FiHeart size={14} />
      )}
    </button>
  );
};

const CourseCard: FC<Props> = ({ item, isProfile }) => {
  const subTag = item.subTag || item.categories || "General";
  const subHeading =
    item.subHeading ||
    item.description ||
    "Master hands-on projects, real-world tools & architecture.";

  // Both the course details page and the course-access (player) page need
  // title/category/tags before their own fetch resolves (so the tab title,
  // meta tags, and header all show something real immediately instead of
  // "Loading Course..." until the API responds) -- carry them over as query
  // params rather than just the bare _id.
  const detailsHref = (() => {
    const qs = new URLSearchParams();
    if (item.name) qs.set("title", item.name);
    if (item.categories) qs.set("category", item.categories);
    if (Array.isArray(item.tags) && item.tags.length > 0) {
      qs.set("tags", item.tags.join(","));
    }
    const query = qs.toString();
    const base = isProfile ? `course-access/${item._id}` : `/course/${item._id}`;
    return `${base}${query ? `?${query}` : ""}`;
  })();

  return (
    <Link href={detailsHref} className="block h-full">
      <div className="w-full h-full bg-white border border-gray-200 rounded-2xl p-2.5 sm:p-3 transition-all duration-300 group flex flex-col justify-between hover:border-brand-sage/40 hover:shadow-sm">
        <div>
          {/* Image Thumbnail */}
          <div className="overflow-hidden rounded-xl bg-gray-100 relative">
            <Image
              src={isValidMediaUrl(item.thumbnail?.url) ? item.thumbnail.url : "/assets/avatar.webp"}
              width={500}
              height={300}
              className={`w-full ${
                isProfile
                  ? "h-[90px] sm:h-[100px] lg:h-[105px]"
                  : "h-[110px] sm:h-[125px] lg:h-[135px]"
              } object-cover rounded-xl`}
              alt={item.name || "Course thumbnail"}
            />
            {item._id && <WishlistButton courseId={item._id} />}
          </div>

          {/* Sub Tag Badge */}
          <div className="mt-2">
            <span className="inline-block bg-brand-sage/10 text-brand-sage text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-md">
              {subTag}
            </span>
          </div>

          {/* Course Title */}
          <h1 className="font-sans font-bold text-xs sm:text-[13px] text-black mt-1 leading-snug line-clamp-2 min-h-[30px] group-hover:text-brand-sage transition-colors">
            {item.name}
          </h1>

          {/* Subheading Content */}
          <p className="text-[10px] sm:text-[11px] text-gray-400 font-medium mt-0.5 line-clamp-1">
            {subHeading}
          </p>

          {/* Rating & Enrolled Students */}
          <div className="w-full flex items-center justify-between pt-1 gap-0.5 overflow-hidden">
            <div className="shrink-0 scale-[0.68] sm:scale-75 origin-left -mr-6 sm:-mr-4">
              <Ratings rating={item.ratings} />
            </div>
            <h5
              className={`text-gray-400 font-sans text-[9.5px] sm:text-[10.5px] font-medium whitespace-nowrap shrink-0 ${
                isProfile && "hidden 800px:inline"
              }`}
            >
              {item.purchased || 0} Students
            </h5>
          </div>
        </div>

        {/* Footer Row */}
        <div className="w-full flex items-center justify-between pt-1.5 border-t border-gray-100 mt-1.5">
          <div className="flex items-center gap-1 sm:gap-1.5">
            <h3 className="text-brand-sage font-sans text-xs sm:text-[13px] font-extrabold">
              {item.price === 0 ? "Free" : `₹${item.price}`}
            </h3>
            {item.estimatedPrice && item.estimatedPrice > item.price && (
              <h5 className="line-through text-gray-400 font-sans text-[9px] sm:text-[10px] font-normal">
                ₹{item.estimatedPrice}
              </h5>
            )}
          </div>
          <div className="flex items-center text-gray-500">
            <h5 className="text-gray-400 font-sans text-[9.5px] sm:text-[10.5px] font-semibold">
              {item.courseData?.length || 4} Lessons
            </h5>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
