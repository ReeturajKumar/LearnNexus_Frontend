/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { FC, useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import { FiX, FiCheck } from "react-icons/fi";
import toast from "react-hot-toast";
import { useGetMeQuery, useEditProfileMutation } from "@/redux/features/user/userApi";

const SUGGESTED_SKILLS = [
  "React",
  "Next.js",
  "Node.js",
  "JavaScript",
  "TypeScript",
  "Python",
  "Java",
  "SQL",
  "UI/UX Design",
  "Data Science",
  "Machine Learning",
  "DevOps",
  "Cloud Computing",
  "Cybersecurity",
  "Digital Marketing",
];

// Pops up after a successful Clerk login whenever the backend profile has
// neither a bio nor any skills saved yet — no separate "onboarding" flag on
// the User model, this just reads the same fields the Profile page edits.
// Both fields are required and there's no skip/dismiss path: the modal
// stays open (and the page behind it locked from scrolling) until the user
// actually saves a bio and at least one skill.

// Clerk's hosted sign-in/sign-up widgets live under these paths. The modal
// must stay off them entirely — while the auth flow is still on-screen
// (choosing an account, waiting on the OAuth redirect back), Clerk briefly
// reports the user as signed in before it navigates away, which used to be
// enough to flash our full-screen backdrop on top of the still-visible
// widget. Wait until the redirect actually lands on a real app page.
const AUTH_PATH_PREFIXES = ["/sign-in", "/sign-up"];

const OnboardingModal: FC = () => {
  const pathname = usePathname();
  const onAuthPage = AUTH_PATH_PREFIXES.some((prefix) => pathname?.startsWith(prefix));

  const { isLoaded, isSignedIn } = useUser();
  const { data } = useGetMeQuery(undefined, { skip: onAuthPage || !isLoaded || !isSignedIn });
  const [editProfile, { isLoading: isSaving }] = useEditProfileMutation();

  const user = data?.user;

  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [customSkill, setCustomSkill] = useState("");
  const [bio, setBio] = useState("");
  const [attempted, setAttempted] = useState(false);

  // Bio + skills only feed the learner profile/recommendations -- admin and
  // educator accounts have no use for this step, so it's learner-only
  // regardless of whether their bio/skills happen to be empty.
  const profileIsEmpty =
    !!user && user.role === "learner" && !user.bio && (!user.skills || user.skills.length === 0);
  const open = !onAuthPage && profileIsEmpty;

  useEffect(() => {
    if (profileIsEmpty) {
      setSelectedSkills(user?.skills || []);
      setBio(user?.bio || "");
    }
  }, [profileIsEmpty, user]);

  // Lock the page behind the modal from scrolling while it's open.
  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  if (!open) return null;

  const bioInvalid = attempted && bio.trim().length === 0;
  const skillsInvalid = attempted && selectedSkills.length === 0;

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill].slice(0, 20)
    );
  };

  const addCustomSkill = () => {
    const value = customSkill.trim();
    if (!value) return;
    setSelectedSkills((prev) => (prev.includes(value) ? prev : [...prev, value].slice(0, 20)));
    setCustomSkill("");
  };

  const customSkillKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addCustomSkill();
    }
  };

  const handleSave = async () => {
    setAttempted(true);
    if (bio.trim().length === 0 || selectedSkills.length === 0) {
      toast.error("Please add a bio and at least one skill to continue.");
      return;
    }

    try {
      await editProfile({
        name: user?.name,
        bio,
        skills: selectedSkills,
      }).unwrap();
      toast.success("Profile created successfully!");
    } catch {
      toast.error("Couldn't save that, please try again.");
    }
  };

  const extraSkills = selectedSkills.filter((s) => !SUGGESTED_SKILLS.includes(s));

  return (
    <div className="fixed inset-0 z-[100] bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 pb-20 sm:pb-4">
      <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl flex flex-col max-h-[80vh] sm:max-h-[90vh] font-sans my-auto">
        {/* Header */}
        <div className="px-4 py-3.5 sm:px-6 sm:py-5 border-b border-gray-100 flex-shrink-0">
          <h2 className="text-base sm:text-lg font-black text-black tracking-tight leading-snug">
            Welcome to LearnNexus{user?.name ? `, ${user.name}` : ""}!
          </h2>
          <p className="text-[11px] sm:text-xs text-gray-500 mt-0.5 sm:mt-1 font-medium leading-normal">
            Tell us a bit about yourself so we can personalize your experience.
          </p>
        </div>

        {/* Body */}
        <div className="px-4 py-3.5 sm:px-6 sm:py-5 space-y-4 sm:space-y-5 overflow-y-auto flex-1">
          {/* Bio */}
          <div className="space-y-1 sm:space-y-1.5">
            <label className="block text-[10px] sm:text-[11px] font-bold text-gray-700 uppercase tracking-wider">
              Intro / Bio <span className="text-red-500">*</span>
            </label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value.slice(0, 300))}
              placeholder="A short intro about yourself..."
              rows={2}
              maxLength={300}
              className={`w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl border text-xs font-medium text-black focus:outline-none focus:ring-2 transition-all resize-none ${
                bioInvalid
                  ? "border-red-400 focus:border-red-400 focus:ring-red-100"
                  : "border-gray-200 focus:border-brand-sage focus:ring-brand-sage/20"
              }`}
            />
            <div className="flex items-center justify-between">
              <p className={`text-[9px] sm:text-[10px] font-semibold ${bioInvalid ? "text-red-500" : "text-transparent"}`}>
                Bio is required
              </p>
              <p className="text-[9px] sm:text-[10px] text-gray-400">{bio.length}/300</p>
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-1.5">
            <label className="block text-[10px] sm:text-[11px] font-bold text-gray-700 uppercase tracking-wider">
              Pick your skills &amp; interests <span className="text-red-500">*</span>
            </label>
            <div className="flex flex-wrap gap-1 sm:gap-1.5 max-h-36 sm:max-h-none overflow-y-auto sm:overflow-visible pr-1">
              {SUGGESTED_SKILLS.map((skill) => {
                const selected = selectedSkills.includes(skill);
                return (
                  <button
                    type="button"
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    className={`inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-full border transition-all ${
                      selected
                        ? "bg-brand-sage text-white border-brand-sage"
                        : "bg-gray-50 text-gray-600 border-gray-200 hover:border-brand-sage/50"
                    }`}
                  >
                    {selected && <FiCheck size={10} />}
                    {skill}
                  </button>
                );
              })}
            </div>

            {/* Custom skill input */}
            <input
              type="text"
              value={customSkill}
              onChange={(e) => setCustomSkill(e.target.value)}
              onKeyDown={customSkillKeyDown}
              placeholder="Add skill, press Enter"
              className={`w-full px-3 py-2 sm:px-4 sm:py-2.5 mt-1 rounded-xl border text-xs font-medium text-black focus:outline-none focus:ring-2 transition-all ${
                skillsInvalid
                  ? "border-red-400 focus:border-red-400 focus:ring-red-100"
                  : "border-gray-200 focus:border-brand-sage focus:ring-brand-sage/20"
              }`}
            />
            <p className={`text-[9px] sm:text-[10px] font-semibold ${skillsInvalid ? "text-red-500" : "text-transparent"}`}>
              Select at least one skill
            </p>

            {extraSkills.length > 0 && (
              <div className="flex flex-wrap gap-1 sm:gap-1.5 pt-1">
                {extraSkills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 sm:px-2.5 sm:py-1 bg-brand-sage/10 text-brand-sage rounded-full"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => toggleSkill(skill)}
                      className="hover:text-red-500 transition-colors"
                      aria-label={`Remove ${skill}`}
                    >
                      <FiX size={10} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-3 sm:px-6 sm:py-4 border-t border-gray-100 flex items-center justify-end flex-shrink-0 bg-white">
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#8f9785] hover:bg-[#7a8271] text-white text-xs font-bold shadow-sm transition-all duration-200 disabled:opacity-50 cursor-pointer"
          >
            {isSaving ? "Saving..." : "Save & Continue"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingModal;
