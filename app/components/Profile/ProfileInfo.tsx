/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from "next/image";
import React, { FC, useEffect, useState } from "react";
import { AiOutlineCamera } from "react-icons/ai";
import { FiUser, FiMail, FiShield, FiCalendar, FiCheck, FiSave } from "react-icons/fi";
import { useEditProfileMutation, useUpdateAvatarMutation } from "@/redux/features/user/userApi";
import toast from "react-hot-toast";

type Props = {
  avatar: string | null;
  user: any;
};

const ProfileInfo: FC<Props> = ({ avatar, user }) => {
  const [name, setName] = useState(user?.name || "");
  const [localAvatar, setLocalAvatar] = useState(user?.avatar?.url || avatar);
  const [updateAvatar, { isSuccess: avatarSuccess, error: avatarError }] = useUpdateAvatarMutation();
  const [editProfile, { isLoading: isUpdating, isSuccess: profileSuccess, error: updateError }] = useEditProfileMutation();

  const imageHandler = async (e: any) => {
    if (!e.target.files?.[0]) return;
    const fileReader = new FileReader();
    fileReader.onload = () => {
      if (fileReader.readyState === 2) {
        const newAvatar = fileReader.result;
        setLocalAvatar(newAvatar);
        updateAvatar(newAvatar);
      }
    };
    fileReader.readAsDataURL(e.target.files[0]);
  };

  useEffect(() => {
    if (avatarError) {
      toast.error("Failed to update avatar");
    }
    if (avatarSuccess) {
      toast.success("Avatar updated successfully!");
    }
  }, [avatarSuccess, avatarError]);

  useEffect(() => {
    if (updateError) {
      toast.error("Failed to update profile info");
    }
    if (profileSuccess) {
      toast.success("Profile updated successfully!");
    }
  }, [profileSuccess, updateError]);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (name.trim() !== "") {
      await editProfile({
        name: name,
      });
    }
  };

  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    })
    : "N/A";

  return (
    <div className="w-full space-y-5 font-sans">
      <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
        <div>
          <h2 className="text-base font-bold text-black tracking-tight">Personal Details</h2>
          <p className="text-xs text-gray-400 font-medium">Update your photo and personal details</p>
        </div>
      </div>

      {/* Avatar Section */}
      <div className="flex flex-col sm:flex-row items-center gap-4 p-3.5 rounded-xl bg-gray-50/80 border border-gray-100 mb-5">
        <div className="relative group flex-shrink-0">
          <Image
            src={localAvatar}
            alt="Avatar"
            width={68}
            height={68}
            className="w-[68px] h-[68px] rounded-full object-cover ring-2 ring-white shadow-sm"
          />
          <input
            type="file"
            onChange={imageHandler}
            className="hidden"
            id="avatar-upload"
            name="avatar"
            accept="image/png, image/jpeg, image/jpg, image/webp"
          />
          <label
            htmlFor="avatar-upload"
            className="absolute bottom-0 right-0 w-6 h-6 bg-brand-sage text-white rounded-full flex justify-center items-center cursor-pointer shadow-md hover:bg-[#7a8271] transition-colors"
            title="Change Photo"
          >
            <AiOutlineCamera size={13} />
          </label>
        </div>

        <div className="space-y-0.5 text-center sm:text-left">
          <h3 className="text-xs font-bold text-black">Profile Picture</h3>
          <p className="text-[11px] text-gray-500 max-w-sm">
            PNG, JPG, or WEBP under 5MB. Click camera icon to upload a new picture.
          </p>
        </div>
      </div>

      {/* Profile Edit Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider">
              Full Name
            </label>
            <div className="relative flex items-center">
              <FiUser className="absolute left-3 text-gray-400" size={15} />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter full name"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs font-medium text-black focus:outline-none focus:border-brand-sage focus:ring-2 focus:ring-brand-sage/20 transition-all"
                required
              />
            </div>
          </div>

          {/* Email Address */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider">
              Email Address
            </label>
            <div className="relative flex items-center">
              <FiMail className="absolute left-3 text-gray-400" size={15} />
              <input
                type="email"
                value={user?.email || ""}
                disabled
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-100 bg-gray-50 text-xs font-medium text-gray-500 cursor-not-allowed select-none"
              />
              <span className="absolute right-3 text-[10px] font-bold px-1.5 py-0.5 rounded bg-gray-200 text-gray-600">
                Locked
              </span>
            </div>
          </div>
        </div>

        {/* Account Meta Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 bg-gray-50/50">
            <div className="w-7 h-7 rounded-lg bg-brand-sage/10 flex items-center justify-center text-brand-sage flex-shrink-0">
              <FiCalendar size={14} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Account Created</p>
              <p className="text-xs font-bold text-black">{joinedDate}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 bg-gray-50/50">
            <div className="w-8 h-8 rounded-lg bg-brand-sage/10 flex items-center justify-center text-brand-sage flex-shrink-0">
              <FiCheck size={14} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Account Status</p>
              <p className="text-xs font-bold text-green-600 flex items-center gap-1">
                Active &amp; Verified
              </p>
            </div>
          </div>
        </div>

        {/* Form Action */}
        <div className="pt-3 border-t border-gray-100 flex justify-end">
          <button
            type="submit"
            disabled={isUpdating}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#8f9785] hover:bg-[#7a8271] text-white text-xs font-bold shadow-sm transition-all duration-200 cursor-pointer disabled:opacity-50"
          >
            {isUpdating ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfileInfo;
