/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { FC, useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import avatarDefault from "../../../public/assets/avatar.webp";
import { FiCheckCircle, FiCalendar, FiClock, FiEdit3, FiX, FiCheck, FiPlus, FiPhone } from "react-icons/fi";
import { useEditProfileMutation } from "@/redux/features/user/userApi";
import toast from "react-hot-toast";

type Props = {
  user: any;
  courses: any[];
  avatar: string | null;
};

const SUGGESTED_SKILLS = [
  "React",
  "Next.js",
  "Node.js",
  "JavaScript",
  "TypeScript",
  "Python",
  "UI/UX Design",
  "DevOps",
];
const LEARNING_MODE = ["Self-Paced", "On-Demand"];

// Country code is fixed to India (+91) and isn't user-editable -- only the
// 10-digit number after it is. Strips everything down to digits-only,
// dropping a leading "+91" if the stored value already has one.
const toPhoneDigits = (value: string) =>
  (value || "").replace(/^\+91/, "").replace(/\D/g, "").slice(0, 10);

const ProfileOverview: FC<Props> = ({ user, courses, avatar }) => {
  const avatarSrc = user?.avatar?.url || avatar || avatarDefault;
  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })
    : "N/A";
  const count = courses?.length ?? 0;
  // A course counts as completed once every one of its lessons has been
  // opened at least once (see updateRecentlyWatched on the backend).
  // There's no separate certificate-issuance system, so a certificate is
  // earned exactly when a course is completed -- same real number.
  const completedCount = user?.completedCourses?.length ?? 0;
  const certificatesCount = completedCount;
  const skills: string[] = user?.skills || [];
  const isLearner = user?.role === "learner";
  const roleLabel =
    user?.role === "admin" ? "Administrator" : user?.role === "educator" ? "Trainer" : "Student";

  const [editProfile, { isLoading: isSaving, isSuccess, error }] = useEditProfileMutation();

  // Portal Mount State
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  // Edit Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [bio, setBio] = useState(user?.bio || "");
  const [selectedSkills, setSelectedSkills] = useState<string[]>(user?.skills || []);
  const [customSkill, setCustomSkill] = useState("");
  // Digits only, no "+91" -- that prefix is fixed and added back on save.
  const [phoneDigits, setPhoneDigits] = useState(toPhoneDigits(user?.phoneNumber));

  // Only adopt an external change (e.g. saved from the "Account Details"
  // form) for a field the user hasn't already started editing in this
  // modal — otherwise an unrelated update elsewhere (avatar upload, etc.)
  // would wipe out a bio/skills edit in progress here.
  const lastSynced = useRef({
    bio: user?.bio || "",
    skills: user?.skills || [],
    phoneDigits: toPhoneDigits(user?.phoneNumber),
  });

  useEffect(() => {
    if (!user) return;
    const next = {
      bio: user.bio || "",
      skills: user.skills || [],
      phoneDigits: toPhoneDigits(user.phoneNumber),
    };
    const prev = lastSynced.current;

    setBio((current: string) => (current === prev.bio ? next.bio : current));
    setSelectedSkills((current: string[]) =>
      JSON.stringify(current) === JSON.stringify(prev.skills) ? next.skills : current
    );
    setPhoneDigits((current: string) => (current === prev.phoneDigits ? next.phoneDigits : current));

    lastSynced.current = next;
  }, [user]);

  useEffect(() => {
    if (isSuccess) {
      toast.success("Profile updated successfully!");
      setIsEditModalOpen(false);
    }
    if (error) {
      toast.error("Failed to update profile");
    }
  }, [isSuccess, error]);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const addCustomSkill = () => {
    const val = customSkill.trim();
    if (val && !selectedSkills.includes(val)) {
      setSelectedSkills((prev) => [...prev, val]);
      setCustomSkill("");
    }
  };

  const handleCustomSkillKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addCustomSkill();
    }
  };

  const handleSaveProfile = async () => {
    await editProfile({
      name: user?.name,
      bio,
      skills: selectedSkills,
      // +91 is fixed and reattached here; an empty digit string clears the field.
      phoneNumber: phoneDigits ? `+91${phoneDigits}` : "",
    });
  };

  return (
    <aside className="w-[320px] flex-shrink-0 h-screen sticky top-0 border-r border-gray-100 bg-white flex flex-col font-sans overflow-hidden">

      {/* ── 1. FIXED TOP HEADER SECTION ── */}
      <div className="flex-shrink-0 bg-white">
        {/* Cover Banner + Avatar */}
        <div className="relative flex-shrink-0">
          <div className="h-[90px] w-full bg-gradient-to-br from-[#8f9785] via-[#a8b09c] to-[#d4d9cf]" />
          <div className="absolute top-2.5 right-3 flex items-center gap-1 bg-white/90 backdrop-blur-sm rounded-full px-2.5 py-0.5 shadow-sm">
            <FiCheckCircle size={10} className="text-brand-sage" />
            <span className="text-[10px] font-bold text-brand-sage tracking-tight">Verified {roleLabel}</span>
          </div>
          <div className="absolute -bottom-8 left-5">
            <Image src={avatarSrc} alt="avatar" width={64} height={64}
              className="w-16 h-16 rounded-full object-cover ring-4 ring-white shadow-md" />
          </div>
        </div>

        {/* User Name, Role & Stats */}
        <div className="pt-10 px-5 pb-3">
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-[16px] font-black text-black tracking-tight">{user?.name || "Student"}</h2>
            <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-brand-sage/10 text-brand-sage border border-brand-sage/20 uppercase tracking-wider">
              {roleLabel}
            </span>
          </div>

          {/* Learning Stats Bar */}
          {isLearner && (
            <div className="grid grid-cols-3 gap-2 py-2.5 px-3 bg-gray-50/80 rounded-xl border border-gray-100 text-center mt-2">
              <div>
                <p className="text-[14px] font-black text-black">{count}</p>
                <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">Enrolled</p>
              </div>
              <div className="border-x border-gray-200/60">
                <p className="text-[14px] font-black text-black">{completedCount}</p>
                <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">Completed</p>
              </div>
              <div>
                <p className="text-[14px] font-black text-black">{certificatesCount}</p>
                <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">Certificates</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── 2. SCROLLABLE CENTER SECTION ── */}
      <div className="flex-1 min-h-0 overflow-y-auto px-5 py-3 space-y-4">
        {/* Bio */}
        {user?.bio && (
          <p className="text-[11px] text-gray-600 leading-relaxed font-medium">{user.bio}</p>
        )}

        {/* Phone Number */}
        <div className="flex items-center gap-1.5 text-[11px] font-medium">
          <FiPhone size={12} className="text-gray-400 flex-shrink-0" />
          {user?.phoneNumber ? (
            <span className="text-gray-600">{user.phoneNumber}</span>
          ) : (
            <span className="text-gray-400">No phone number added</span>
          )}
        </div>

        {/* Skills */}
        <div>
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Skills &amp; Topics</p>
          <div className="flex flex-wrap gap-1.5">
            {skills.length > 0 ? (
              skills.map((s) => (
                <span key={s} className="text-[10px] font-semibold px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md">{s}</span>
              ))
            ) : (
              <span className="text-[10px] text-gray-400 font-medium">No skills added yet</span>
            )}
          </div>
        </div>

        {/* Learning Format */}
        <div>
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Learning Format</p>
          <div className="flex gap-1.5">
            {LEARNING_MODE.map((m) => (
              <span key={m} className="text-[10px] font-semibold px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md">{m}</span>
            ))}
          </div>
        </div>

        {/* Account Details Grid */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <div className="bg-gray-50 rounded-lg px-2.5 py-2 border border-gray-100">
            <p className="text-[9px] text-gray-400 font-semibold uppercase tracking-wider flex items-center gap-1">
              <FiCalendar size={9} /> Member Since
            </p>
            <p className="text-[11px] font-bold text-black mt-0.5">{joinedDate}</p>
          </div>
          <div className="bg-gray-50 rounded-lg px-2.5 py-2 border border-gray-100">
            <p className="text-[9px] text-gray-400 font-semibold uppercase tracking-wider flex items-center gap-1">
              <FiClock size={9} /> Pacing
            </p>
            <p className="text-[11px] font-bold text-black mt-0.5">Flexible</p>
          </div>
        </div>
      </div>

      {/* ── 3. FIXED BOTTOM FOOTER SECTION ── */}
      <div className="px-5 py-3.5 border-t border-gray-100 flex-shrink-0 bg-white">
        <button
          onClick={() => setIsEditModalOpen(true)}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#8f9785] hover:bg-[#7a8271] text-white text-xs font-bold shadow-sm transition-all duration-200 cursor-pointer"
        >
          <FiEdit3 size={14} />
          Edit Profile
        </button>
      </div>

      {/* ── Edit Profile Modal (Mounted via React Portal) ── */}
      {isEditModalOpen && mounted && createPortal(
        <div
          className="fixed inset-0 z-[99999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 font-sans"
          onClick={() => setIsEditModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <div>
                <h3 className="text-sm font-bold text-black">Edit Profile</h3>
                <p className="text-[11px] text-gray-400 font-medium">Update your bio and skills overview</p>
              </div>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="text-gray-400 hover:text-black transition-colors p-1 rounded-lg hover:bg-gray-100"
              >
                <FiX size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
              {/* Bio Field */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider">
                  Bio / Overview
                </label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value.slice(0, 300))}
                  placeholder="Write a brief intro..."
                  rows={3}
                  maxLength={300}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-medium text-black focus:outline-none focus:border-brand-sage focus:ring-2 focus:ring-brand-sage/20 transition-all resize-none"
                />
                <p className="text-[10px] text-gray-400 text-right">{bio.length}/300</p>
              </div>

              {/* Phone Number Field — optional. Country code is fixed to
                  +91; only the 10-digit number after it is editable, and
                  only digits are ever accepted. */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider">
                  Phone Number <span className="text-gray-400 font-medium normal-case">(optional)</span>
                </label>
                <div className="flex items-center rounded-xl border border-gray-200 focus-within:border-brand-sage focus-within:ring-2 focus-within:ring-brand-sage/20 transition-all overflow-hidden">
                  <span className="px-3 py-2.5 text-xs font-bold text-gray-500 bg-gray-50 border-r border-gray-200 select-none">
                    +91
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    value={phoneDigits}
                    onChange={(e) => setPhoneDigits(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    placeholder="10-digit number"
                    maxLength={10}
                    className="flex-1 min-w-0 px-3.5 py-2.5 text-xs font-medium text-black focus:outline-none"
                  />
                </div>
                {phoneDigits.length > 0 && phoneDigits.length < 10 && (
                  <p className="text-[10px] text-amber-600">{10 - phoneDigits.length} more digit{10 - phoneDigits.length === 1 ? "" : "s"} needed</p>
                )}
              </div>

              {/* Skills Field */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider">
                  Skills &amp; Topics
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {SUGGESTED_SKILLS.map((skill) => {
                    const isSelected = selectedSkills.includes(skill);
                    return (
                      <button
                        type="button"
                        key={skill}
                        onClick={() => toggleSkill(skill)}
                        className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full border transition-all ${isSelected
                            ? "bg-brand-sage text-white border-brand-sage"
                            : "bg-gray-50 text-gray-600 border-gray-200 hover:border-brand-sage/40"
                          }`}
                      >
                        {isSelected && <FiCheck size={11} />}
                        {skill}
                      </button>
                    );
                  })}
                </div>

                {/* Custom Skill Input */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customSkill}
                    onChange={(e) => setCustomSkill(e.target.value)}
                    onKeyDown={handleCustomSkillKeyDown}
                    placeholder="Add custom skill..."
                    className="flex-1 px-3 py-2 rounded-xl border border-gray-200 text-xs font-medium text-black focus:outline-none focus:border-brand-sage transition-all"
                  />
                  <button
                    type="button"
                    onClick={addCustomSkill}
                    className="px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-bold text-black transition-colors flex items-center gap-1"
                  >
                    <FiPlus size={14} /> Add
                  </button>
                </div>

                {/* Selected Custom Skills */}
                {selectedSkills.filter((s) => !SUGGESTED_SKILLS.includes(s)).length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {selectedSkills
                      .filter((s) => !SUGGESTED_SKILLS.includes(s))
                      .map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 bg-brand-sage/10 text-brand-sage rounded-full"
                        >
                          {skill}
                          <button
                            type="button"
                            onClick={() => toggleSkill(skill)}
                            className="hover:text-red-500 transition-colors"
                          >
                            <FiX size={11} />
                          </button>
                        </span>
                      ))}
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveProfile}
                disabled={isSaving || (phoneDigits.length > 0 && phoneDigits.length < 10)}
                className="px-5 py-2 rounded-xl bg-[#8f9785] hover:bg-[#7a8271] text-white text-xs font-bold shadow-sm transition-colors disabled:opacity-50 flex items-center gap-2 cursor-pointer"
              >
                {isSaving ? "Saving..." : "Save Profile"}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

    </aside>
  );
};

export default ProfileOverview;
