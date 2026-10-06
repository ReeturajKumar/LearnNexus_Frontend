import Ratings from "@/app/utils/Ratings";
import Image, { StaticImageData } from "next/image";
import React from "react";

type Props = {
  item: {
    avatar: StaticImageData | string;
    name: string;
    handle?: string;
    location?: string;
    profession: string;
    company?: string;
    comment: string;
    rating: number;
  };
};

const ReviewsCard = ({ item }: Props) => {
  const username = item.handle || `@${item.name.split(" ")[0].toLowerCase()}`;
  const locationCode = item.location || "IN India";
  const [code, country] = locationCode.split(" ");

  return (
    <div className="bg-white border border-gray-200 hover:border-brand-sage/40 hover:shadow-lg rounded-2xl sm:rounded-3xl p-4 sm:p-5 font-sans transition-all duration-300 flex flex-col justify-between h-full group">
      <div>
        {/* Top Header Row: Avatar + Name/Handle on Left, Location Code on Right */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <Image
              src={item.avatar || "/assets/avatar.webp"}
              width={48}
              height={48}
              className="rounded-full w-10 h-10 sm:w-11 sm:h-11 object-cover ring-2 ring-brand-sage/30 shrink-0"
              alt={item.name}
            />
            <div className="flex flex-col">
              <h5 className="text-black font-extrabold text-sm sm:text-base leading-tight group-hover:text-brand-sage transition duration-200">
                {item.name}
              </h5>
              <span className="text-xs text-slate-custom font-medium">
                {username}
              </span>
            </div>
          </div>

          {/* Top Right Location Badge */}
          <div className="text-right shrink-0">
            <span className="text-[10px] font-extrabold text-gray-400 block uppercase tracking-wider">
              {code}
            </span>
            <span className="text-xs font-semibold text-gray-600">
              {country || code}
            </span>
          </div>
        </div>

        {/* Comment Body -- skipped entirely for a rating-only review, so
            the card doesn't render a pair of empty quote marks. */}
        {item.comment && (
          <p className="mt-3.5 text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
            &ldquo;{item.comment}&rdquo;
          </p>
        )}
      </div>

      {/* Bottom Footer: Profession/Company tag + Star Rating */}
      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold text-slate-custom truncate">
          {item.profession} {item.company && `• ${item.company}`}
        </span>
        <div className="shrink-0 scale-90 sm:scale-100 origin-right">
          <Ratings rating={item.rating} />
        </div>
      </div>
    </div>
  );
};

export default ReviewsCard;
