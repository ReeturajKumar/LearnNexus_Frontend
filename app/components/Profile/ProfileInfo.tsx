/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from "next/image";
import React, { FC, useEffect, useState, useCallback } from "react";
import { AiOutlineCamera } from "react-icons/ai";
import { FiUser, FiMail, FiCalendar, FiCheck, FiSave, FiX, FiZoomIn } from "react-icons/fi";
import { useEditProfileMutation, useUpdateAvatarMutation } from "@/redux/features/user/userApi";
import toast from "react-hot-toast";
import Cropper from "react-easy-crop";
import { getCroppedImg } from "@/app/utils/cropImage";

type Props = {
  avatar: string | null;
  user: any;
};

const ProfileInfo: FC<Props> = ({ avatar, user }) => {
  const [name, setName] = useState(user?.name || "");
  const [localAvatar, setLocalAvatar] = useState(user?.avatar?.url || avatar);
  const [updateAvatar, { isSuccess: avatarSuccess, error: avatarError, isLoading: isAvatarLoading }] = useUpdateAvatarMutation();
  const [editProfile, { isLoading: isUpdating, isSuccess: profileSuccess, error: updateError }] = useEditProfileMutation();

  // Image Cropper States
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);
  const [isCropModalOpen, setIsCropModalOpen] = useState(false);

  const imageHandler = async (e: any) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        setImageSrc(reader.result as string);
        setCrop({ x: 0, y: 0 });
        setZoom(1);
        setIsCropModalOpen(true);
      };
      reader.readAsDataURL(file);
      // Reset input value so user can re-select same file if needed
      e.target.value = "";
    }
  };

  const onCropComplete = useCallback((_croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleCropSave = async () => {
    try {
      if (imageSrc && croppedAreaPixels) {
        const croppedImage = await getCroppedImg(imageSrc, croppedAreaPixels);
        setLocalAvatar(croppedImage);
        setIsCropModalOpen(false);
        setImageSrc(null);
        await updateAvatar(croppedImage);
      }
    } catch (err) {
      console.error(err);
      toast.error("Error cropping image");
    }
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
            title="Change & Crop Photo"
          >
            <AiOutlineCamera size={13} />
          </label>
        </div>

        <div className="space-y-0.5 text-center sm:text-left">
          <h3 className="text-xs font-bold text-black">Profile Picture</h3>
          <p className="text-[11px] text-gray-500 max-w-sm">
            PNG, JPG, or WEBP under 5MB. Click camera icon to crop &amp; upload a new picture.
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

      {/* ── Image Crop Modal ── */}
      {isCropModalOpen && imageSrc && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <h3 className="text-sm font-bold text-black">Crop Profile Picture</h3>
              <button
                onClick={() => {
                  setIsCropModalOpen(false);
                  setImageSrc(null);
                }}
                className="text-gray-400 hover:text-black transition-colors p-1 rounded-lg hover:bg-gray-100"
              >
                <FiX size={18} />
              </button>
            </div>

            {/* Cropper Area */}
            <div className="relative w-full h-72 bg-slate-900">
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onCropComplete}
              />
            </div>

            {/* Zoom Controls & Action Footer */}
            <div className="p-5 space-y-4 bg-white">
              {/* Zoom Slider */}
              <div className="flex items-center gap-3">
                <FiZoomIn size={16} className="text-gray-400 flex-shrink-0" />
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={0.05}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#8f9785]"
                />
                <span className="text-xs font-semibold text-gray-500 w-8 text-right">
                  {Math.round(zoom * 100)}%
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsCropModalOpen(false);
                    setImageSrc(null);
                  }}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleCropSave}
                  disabled={isAvatarLoading}
                  className="px-5 py-2 rounded-xl bg-[#8f9785] hover:bg-[#7a8271] text-white text-xs font-bold shadow-sm transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                  {isAvatarLoading ? "Uploading..." : "Apply & Save"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileInfo;
