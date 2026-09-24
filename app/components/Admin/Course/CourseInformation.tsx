/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { styles } from "@/app/styless/style";
import { useGetCategoriesQuery } from "@/redux/features/categories/categoriesApi";
import React, { FC, useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { FiRefreshCw, FiTrash2 } from "react-icons/fi";

type Props = {
  courseInfo: any;
  setCourseInfo: (courseInfo: any) => void;
  active: number;
  setActive: (active: number) => void;
  hideNavButtons?: boolean;
};

const CourseInformation: FC<Props> = ({
  courseInfo,
  setCourseInfo,
  active,
  setActive,
  hideNavButtons,
}) => {
  const [dragging, setDragging] = useState(false);

  const { data } = useGetCategoriesQuery({});
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    if (data?.categories) {
      setCategories(data.categories);
    }
  }, [data]);

  const isFormValid =
    courseInfo.name.trim() !== "" &&
    courseInfo.description.trim() !== "" &&
    String(courseInfo.price).trim() !== "" &&
    courseInfo.tags.trim() !== "" &&
    courseInfo.categories.trim() !== "" &&
    courseInfo.level.trim() !== "" &&
    courseInfo.demoUrl.trim() !== "" &&
    courseInfo.thumbnail !== "";

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!isFormValid) return;
    setActive(active + 1);
  };

  const handleFileChange = (e: any) => {
    const file = e.target.files?.[0];
    if (file) {
      resizeImage(file, (resizedImage) => {
        setCourseInfo({ ...courseInfo, thumbnail: resizedImage });
      });
    }
  };

  const handleDragOver = (e: any) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = (e: any) => {
    e.preventDefault();
    setDragging(false);
  };

  const handleDrop = (e: any) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      resizeImage(file, (resizedImage) => {
        setCourseInfo({ ...courseInfo, thumbnail: resizedImage });
      });
    }
  };

  const [demoVideoUploading, setDemoVideoUploading] = useState(false);
  const [demoVideoUploadProgress, setDemoVideoUploadProgress] = useState(0);
  const [demoVideoDragging, setDemoVideoDragging] = useState(false);

  // Demo video is just a short trailer, not full course content, so it's
  // capped much tighter than lecture videos. Backend enforces the same
  // limit (see uploadCourseVideo) - this is just to fail fast client-side.
  const MAX_DEMO_VIDEO_SIZE = 50 * 1024 * 1024; // 50MB

  // Same generic upload-video endpoint used for lecture videos - returns a
  // direct, playable URL (local uploads/ in dev, S3 in production) that we
  // drop straight into demoUrl.
  const handleDemoVideoUpload = async (file: File) => {
    if (file.type !== "video/mp4") {
      toast.error("Demo video must be in MP4 format");
      return;
    }

    if (file.size > MAX_DEMO_VIDEO_SIZE) {
      toast.error("Demo video must be 50MB or smaller");
      return;
    }

    setDemoVideoUploading(true);
    setDemoVideoUploadProgress(0);
    try {
      const formData = new FormData();
      formData.append("video", file);
      formData.append("type", "demo");

      const token = await (window as any).Clerk?.session?.getToken();

      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_SERVER_URI}upload-video`,
        formData,
        {
          headers: token ? { Authorization: `Bearer ${token}` } : undefined,
          onUploadProgress: (event) => {
            const percent = event.total
              ? Math.round((event.loaded * 100) / event.total)
              : 0;
            setDemoVideoUploadProgress(percent);
          },
        }
      );

      setCourseInfo({ ...courseInfo, demoUrl: res.data.url });
      toast.success("Demo video uploaded successfully");
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Demo video upload failed");
    } finally {
      setDemoVideoUploading(false);
    }
  };

  const handleReplaceDemoVideo = (e: any) => {
    e.preventDefault();
    e.stopPropagation();
    document.getElementById("demoVideoFile")?.click();
  };

  const handleRemoveDemoVideo = (e: any) => {
    e.preventDefault();
    e.stopPropagation();
    setCourseInfo({ ...courseInfo, demoUrl: "" });
  };

  const handleDemoVideoDragOver = (e: any) => {
    e.preventDefault();
    setDemoVideoDragging(true);
  };

  const handleDemoVideoDragLeave = (e: any) => {
    e.preventDefault();
    setDemoVideoDragging(false);
  };

  const handleDemoVideoDrop = (e: any) => {
    e.preventDefault();
    setDemoVideoDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleDemoVideoUpload(file);
  };

  // Only downscales images larger than this -- preserves the original aspect
  // ratio instead of stretching everything into a fixed box, which is what
  // was making thumbnails look distorted/blurry before.
  const MAX_THUMBNAIL_WIDTH = 1280;
  const MAX_THUMBNAIL_HEIGHT = 720;

  const resizeImage = (file: File, callback: (resizedImage: string) => void) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event: any) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        let { width, height } = img;
        const scale = Math.min(MAX_THUMBNAIL_WIDTH / width, MAX_THUMBNAIL_HEIGHT / height, 1);
        width = Math.round(width * scale);
        height = Math.round(height * scale);

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, 0, 0, width, height);
        const resizedImage = canvas.toDataURL("image/jpeg", 0.92);
        callback(resizedImage);
      };
    };
  };

  return (
    <div className={`w-full ${hideNavButtons ? "" : "max-w-3xl"}`}>
      {!hideNavButtons && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-[#1c1b1b]">Course Information</h2>
          <p className="text-[11px] font-semibold text-gray-400">Basic details that describe your course</p>
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <label className={`${styles.label}`} htmlFor="name">Course Name</label>
            <input
              type="text"
              required
              maxLength={50}
              value={courseInfo.name}
              onChange={(e: any) =>
                setCourseInfo({ ...courseInfo, name: e.target.value })
              }
              className={`${styles.input}`}
              id="name"
              placeholder="MERN Stack LMS platform"
            />
          </div>
          <div>
            <label className={`${styles.label}`}>Course Price</label>
            <input
              type="number"
              required
              maxLength={6}
              value={courseInfo.price}
              onChange={(e: any) => {
                if (e.target.value.length <= 6) {
                  setCourseInfo({ ...courseInfo, price: e.target.value });
                }
              }}
              className={`${styles.input}`}
              id="price"
              placeholder="1000"
            />
          </div>
          <div>
            <label className={`${styles.label}`}>Course Categories</label>
            <select
              required
              className={`${styles.input} cursor-pointer`}
              value={courseInfo.categories}
              onChange={(e: any) =>
                setCourseInfo({ ...courseInfo, categories: e.target.value })
              }
            >
              <option value="">Select Category</option>
              {categories.map((category: any) => (
                <option value={category.title} key={category._id}>
                  {category.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className={`${styles.label}`}>Course Description</label>
          <textarea
            cols={30}
            rows={4}
            required
            maxLength={300}
            placeholder="MERN Stack LMS platform using nextjs and tailwindcss"
            className={`${styles.input} !h-min !py-2`}
            value={courseInfo.description}
            onChange={(e: any) =>
              setCourseInfo({ ...courseInfo, description: e.target.value })
            }
          ></textarea>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <label className={`${styles.label}`}>
              Estimated Price (optional)
            </label>
            <input
              type="number"
              maxLength={6}
              value={courseInfo.estimatedPrice}
              onChange={(e: any) => {
                if (e.target.value.length <= 6) {
                  setCourseInfo({ ...courseInfo, estimatedPrice: e.target.value });
                }
              }}
              className={`${styles.input}`}
              id="estimatedPrice"
              placeholder="500"
            />
          </div>
          <div>
            <label className={`${styles.label}`}>Course Tags</label>
            <input
              type="text"
              required
              maxLength={300}
              value={courseInfo.tags}
              onChange={(e: any) =>
                setCourseInfo({ ...courseInfo, tags: e.target.value })
              }
              className={`${styles.input}`}
              id="tags"
              placeholder="MERN Stack, Nextjs, Tailwindcss"
            />
          </div>
          <div>
            <label className={`${styles.label}`}>Course Level</label>
            <select
              required
              className={`${styles.input} cursor-pointer`}
              value={courseInfo.level}
              onChange={(e: any) =>
                setCourseInfo({ ...courseInfo, level: e.target.value })
              }
              id="level"
            >
              <option value="">Select Level</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advance">Advance</option>
            </select>
          </div>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="w-full">
            <label className={`${styles.label} block mb-2`}>Course Thumbnail</label>
            <input type="file" accept="image/*" id="file" className="hidden" onChange={handleFileChange} />
            <label
              htmlFor="file"
              className={`w-full h-[200px] rounded-xl p-4 border-2 border-dashed flex items-center justify-center cursor-pointer transition-colors ${
                dragging ? "border-[#8f9785] bg-[#8f9785]/5" : "border-gray-300 bg-gray-50 hover:border-[#8f9785]/60"
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              {courseInfo.thumbnail ? (
                <img src={courseInfo.thumbnail} alt="Thumbnail" className="w-full h-full object-cover rounded-lg" />
              ) : (
                <span className="text-gray-500 font-medium text-sm text-center">
                  Drag and drop a file here, or click to select a file
                </span>
              )}
            </label>
          </div>

          <div className="w-full">
            <label className={`${styles.label} block mb-2`}>Demo Video (MP4 only, max 50MB)</label>
            <input
              type="file"
              accept="video/mp4,.mp4"
              id="demoVideoFile"
              className="hidden"
              disabled={demoVideoUploading}
              onChange={(e: any) => {
                const file = e.target.files?.[0];
                if (file) handleDemoVideoUpload(file);
                e.target.value = "";
              }}
            />
            <label
              htmlFor="demoVideoFile"
              className={`relative w-full h-[200px] rounded-xl p-4 border-2 border-dashed flex items-center justify-center transition-colors ${
                demoVideoUploading ? "cursor-not-allowed opacity-70" : "cursor-pointer"
              } ${
                demoVideoDragging ? "border-[#8f9785] bg-[#8f9785]/5" : "border-gray-300 bg-gray-50 hover:border-[#8f9785]/60"
              }`}
              onDragOver={handleDemoVideoDragOver}
              onDragLeave={handleDemoVideoDragLeave}
              onDrop={handleDemoVideoDrop}
            >
              {demoVideoUploading ? (
                <span className="text-gray-500 font-medium text-sm text-center">
                  Uploading... {demoVideoUploadProgress}%
                </span>
              ) : courseInfo.demoUrl ? (
                <>
                  <video src={courseInfo.demoUrl} controls className="w-full h-full object-cover rounded-lg bg-black" />
                  <div className="absolute top-2 right-2 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleReplaceDemoVideo}
                      className="w-7 h-7 rounded-md bg-white/90 hover:bg-white text-gray-600 shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                      title="Replace video"
                    >
                      <FiRefreshCw size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={handleRemoveDemoVideo}
                      className="w-7 h-7 rounded-md bg-white/90 hover:bg-rose-50 text-rose-500 shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                      title="Delete video"
                    >
                      <FiTrash2 size={13} />
                    </button>
                  </div>
                </>
              ) : (
                <span className="text-gray-500 font-medium text-sm text-center">
                  Drag and drop a file here, or click to select a file
                </span>
              )}
            </label>
          </div>
        </div>

        {!hideNavButtons && (
          <div className="w-full flex justify-end items-center pt-2">
            <button
              type="submit"
              disabled={!isFormValid}
              className={`w-full md:w-[180px] h-[45px] text-white font-bold text-center rounded-xl font-sans transition-all ${
                isFormValid
                  ? "bg-[#8f9785] hover:bg-[#7a8271] cursor-pointer"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              Next
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

export default CourseInformation;
