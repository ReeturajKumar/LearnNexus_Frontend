import React from 'react'
import { IoMdCheckmark } from "react-icons/io";

type Props = {
  active: number,
  setActive: (active: number) => void,
  orientation?: "vertical" | "horizontal";
  compact?: boolean;
}

const options = [
  "Course Information",
  "Course Options",
  "Course Content",
  "Course Preview",
];

const CourseOptions = ({ active, setActive, orientation = "vertical", compact }: Props) => {
  if (orientation === "horizontal" && compact) {
    return (
      <div className="flex items-center gap-1.5 sm:gap-2.5">
        {options.map((option, index) => {
          const isCompleted = active > index;
          const isCurrent = active === index;

          return (
            <React.Fragment key={index}>
              <div
                onClick={() => isCompleted && setActive(index)}
                className={`flex items-center gap-1.5 shrink-0 ${
                  isCompleted ? "cursor-pointer" : ""
                }`}
              >
                <div
                  className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center shrink-0 text-[11px] font-extrabold transition-all ${
                    isCompleted
                      ? "bg-[#8f9785] text-white"
                      : isCurrent
                      ? "bg-[#8f9785]/15 text-[#7a8271] border-2 border-[#8f9785]"
                      : "bg-gray-100 text-gray-400 border border-gray-200"
                  }`}
                >
                  {isCompleted ? <IoMdCheckmark size={13} /> : index + 1}
                </div>
                <span
                  className={`text-[11px] sm:text-xs font-bold whitespace-nowrap transition-colors ${
                    isCurrent
                      ? "text-[#1c1b1b]"
                      : isCompleted
                      ? "text-[#6c7464]"
                      : "text-gray-400"
                  }`}
                >
                  {option}
                </span>
              </div>
              {index !== options.length - 1 && (
                <div
                  className={`h-[2px] w-3 sm:w-6 shrink-0 transition-colors ${
                    isCompleted ? "bg-[#8f9785]" : "bg-gray-200"
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    );
  }

  if (orientation === "horizontal") {
    return (
      <div className="w-full flex items-center justify-center">
        {options.map((option, index) => {
          const isCompleted = active > index;
          const isCurrent = active === index;

          return (
            <div key={index} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center shrink-0">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold transition-colors ${
                    isCompleted
                      ? "bg-[#8f9785] text-white"
                      : isCurrent
                      ? "bg-[#8f9785]/15 text-[#7a8271] border-2 border-[#8f9785]"
                      : "bg-gray-100 text-gray-400"
                  }`}
                >
                  {isCompleted ? <IoMdCheckmark size={16} /> : index + 1}
                </div>
                <h5
                  className={`mt-1.5 text-[10px] sm:text-xs font-semibold text-center whitespace-nowrap ${
                    isCurrent ? "text-[#1c1b1b]" : isCompleted ? "text-[#6c7464]" : "text-gray-400"
                  }`}
                >
                  {option}
                </h5>
              </div>
              {index !== options.length - 1 && (
                <div
                  className={`h-0.5 flex-1 mx-1.5 sm:mx-3 mb-4 ${
                    isCompleted ? "bg-[#8f9785]" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      {options.map((option, index) => {
        const isCompleted = active > index;
        const isCurrent = active === index;

        return (
          <div key={index} className="w-full flex">
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold transition-colors ${
                  isCompleted
                    ? "bg-[#8f9785] text-white"
                    : isCurrent
                    ? "bg-[#8f9785]/15 text-[#7a8271] border-2 border-[#8f9785]"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {isCompleted ? <IoMdCheckmark size={16} /> : index + 1}
              </div>
              {index !== options.length - 1 && (
                <div
                  className={`w-0.5 flex-1 my-1 min-h-[24px] ${
                    isCompleted ? "bg-[#8f9785]" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
            <h5
              className={`pl-3 pb-6 text-sm font-semibold ${
                isCurrent ? "text-[#1c1b1b]" : isCompleted ? "text-[#6c7464]" : "text-gray-400"
              }`}
            >
              {option}
            </h5>
          </div>
        );
      })}
    </div>
  );
};

export default CourseOptions;
