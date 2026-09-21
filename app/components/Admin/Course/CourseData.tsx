"use client";
import React, { FC } from "react";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import toast from "react-hot-toast";

type Benefit = { id: number; title: string };
type Prerequisite = { id: number; title: string };

type Props = {
  benefits: Benefit[];
  setBenefits: (benefits: Benefit[]) => void;
  prereqisites: Prerequisite[];
  setprereqisites: (prereqisites: Prerequisite[]) => void;
  active: number;
  setActive: (active: number) => void;
  hideNavButtons?: boolean;
};

const CourseData: FC<Props> = ({
  benefits,
  setBenefits,
  prereqisites,
  setprereqisites,
  active,
  setActive,
  hideNavButtons,
}) => {
  const handleBenefitChange = (id: number, value: string) => {
    setBenefits(
      benefits.map((benefit) =>
        benefit.id === id ? { ...benefit, title: value } : benefit
      )
    );
  };

  const handleAddBenefit = () => {
    setBenefits([...benefits, { id: Date.now(), title: "" }]);
  };

  const handleRemoveBenefit = (id: number) => {
    if (benefits.length > 1) {
      setBenefits(benefits.filter((b) => b.id !== id));
    }
  };

  const handlePrerequisiteChange = (id: number, value: string) => {
    setprereqisites(
      prereqisites.map((prerequisite) =>
        prerequisite.id === id ? { ...prerequisite, title: value } : prerequisite
      )
    );
  };

  const handleAddPrerequisites = () => {
    setprereqisites([...prereqisites, { id: Date.now(), title: "" }]);
  };

  const handleRemovePrerequisite = (id: number) => {
    if (prereqisites.length > 1) {
      setprereqisites(prereqisites.filter((p) => p.id !== id));
    }
  };

  const prevButton = () => {
    setActive(active - 1);
  };

  const handleOptions = () => {
    if (
      benefits[benefits.length - 1]?.title !== "" &&
      prereqisites[prereqisites.length - 1]?.title !== ""
    ) {
      setActive(active + 1);
    } else {
      toast.error("Please fill all the fields");
    }
  };

  return (
    <div className={`w-full ${hideNavButtons ? "" : "max-w-4xl mt-4"} mx-auto font-sans`}>
      <div className="space-y-6">
        {/* Section 1: Benefits */}
        <div>
          <div className="mb-2.5">
            <h3 className="text-sm sm:text-base font-bold text-[#1c1b1b]">
              What are the benefits of this course?
            </h3>
            <p className="text-[11px] text-gray-500 mt-0.5">
              Specify the learning outcomes and benefits students will gain from taking this course.
            </p>
          </div>

          <div className="space-y-2.5">
            {benefits.map((benefit, index) => (
              <div key={benefit.id} className="flex items-center gap-2 sm:gap-2.5">
                <span className="w-6.5 h-6.5 rounded-md bg-gray-100 text-gray-500 flex items-center justify-center text-[11px] font-extrabold shrink-0 border border-gray-200">
                  {index + 1}
                </span>
                <input
                  type="text"
                  name="Benefit"
                  placeholder="e.g. Build full-stack web applications from scratch..."
                  required
                  className="w-full text-xs text-[#1c1b1b] bg-white border border-gray-200 rounded-lg h-[38px] px-3 focus:border-[#8f9785] focus:ring-2 focus:ring-[#8f9785]/20 outline-none transition-all placeholder-gray-400 font-medium"
                  value={benefit.title}
                  onChange={(e) => handleBenefitChange(benefit.id, e.target.value)}
                />
                {benefits.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveBenefit(benefit.id)}
                    className="w-8 h-8 rounded-lg border border-rose-100 text-rose-500 hover:bg-rose-50 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                    title="Remove item"
                  >
                    <FiTrash2 size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleAddBenefit}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 mt-2.5 text-xs font-bold text-[#7a8271] bg-[#8f9785]/10 hover:bg-[#8f9785]/20 rounded-lg transition-all cursor-pointer"
          >
            <FiPlus size={14} />
            Add Benefit
          </button>
        </div>

        <hr className="border-gray-100/80 my-4" />

        {/* Section 2: Prerequisites */}
        <div>
          <div className="mb-2.5">
            <h3 className="text-sm sm:text-base font-bold text-[#1c1b1b]">
              What are the prerequisites for taking this course?
            </h3>
            <p className="text-[11px] text-gray-500 mt-0.5">
              Specify any prior skills, knowledge, or tools students need before starting.
            </p>
          </div>

          <div className="space-y-2.5">
            {prereqisites.map((prerequisite, index) => (
              <div key={prerequisite.id} className="flex items-center gap-2 sm:gap-2.5">
                <span className="w-6.5 h-6.5 rounded-md bg-gray-100 text-gray-500 flex items-center justify-center text-[11px] font-extrabold shrink-0 border border-gray-200">
                  {index + 1}
                </span>
                <input
                  type="text"
                  name="prerequisites"
                  placeholder="e.g. Basic understanding of HTML, CSS, and JavaScript..."
                  required
                  className="w-full text-xs text-[#1c1b1b] bg-white border border-gray-200 rounded-lg h-[38px] px-3 focus:border-[#8f9785] focus:ring-2 focus:ring-[#8f9785]/20 outline-none transition-all placeholder-gray-400 font-medium"
                  value={prerequisite.title}
                  onChange={(e) => handlePrerequisiteChange(prerequisite.id, e.target.value)}
                />
                {prereqisites.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemovePrerequisite(prerequisite.id)}
                    className="w-8 h-8 rounded-lg border border-rose-100 text-rose-500 hover:bg-rose-50 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                    title="Remove item"
                  >
                    <FiTrash2 size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleAddPrerequisites}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 mt-2.5 text-xs font-bold text-[#7a8271] bg-[#8f9785]/10 hover:bg-[#8f9785]/20 rounded-lg transition-all cursor-pointer"
          >
            <FiPlus size={14} />
            Add Prerequisite
          </button>
        </div>
      </div>

      {!hideNavButtons && (
        <div className="w-full flex justify-between items-center font-sans mt-10 pt-4 border-t border-gray-100">
          <button
            type="button"
            className="w-[140px] h-[42px] bg-white border border-gray-300 text-gray-700 rounded-xl text-xs font-bold hover:bg-gray-50 transition-all cursor-pointer"
            onClick={prevButton}
          >
            Previous
          </button>
          <button
            type="button"
            className="w-[160px] h-[42px] bg-[#8f9785] hover:bg-[#7a8271] text-white font-bold rounded-xl text-xs shadow-sm transition-all cursor-pointer"
            onClick={handleOptions}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default CourseData;