/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import React, { FC, useEffect, useState } from "react";
import axios from "axios";
import { styles } from "@/app/styless/style";
import { isValidMediaUrl } from "@/app/utils/isValidMediaUrl";
import { FiPlus, FiTrash2, FiChevronDown, FiEdit2, FiLink, FiRefreshCw } from "react-icons/fi";
import toast from "react-hot-toast";

type Props = {
  active: number;
  setActive: (active: number) => void;
  courseContentData: any;
  setCourseContentData: (courseContentData: any) => void;
  handleSubmit: any;
  hideNavButtons?: boolean;
};

const CourseContent: FC<Props> = ({
  active,
  setActive,
  courseContentData,
  setCourseContentData,
  handleSubmit: handleCourseSubmit,
  hideNavButtons,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(
    Array(courseContentData.length).fill(false)
  );

  const [activeSection, setActiveSection] = useState(1);

  // Video file upload: goes to the local uploads/ folder in dev, S3 in
  // production (see server/utils/storage.ts) - the endpoint returns a
  // direct playable URL, which we drop straight into videoUrl.
  const [videoUploadProgress, setVideoUploadProgress] = useState<
    Record<number, number>
  >({});
  const [videoUploading, setVideoUploading] = useState<Record<number, boolean>>(
    {}
  );
  const [videoDragging, setVideoDragging] = useState<Record<number, boolean>>(
    {}
  );
  // videoLength itself stays a whole number of minutes - that's the unit
  // every other duration display/sum in the app assumes. This just keeps
  // the exact seconds around so the admin sees the real "Xm Ys" length
  // instead of a minute figure rounded up.
  const [videoDurationSeconds, setVideoDurationSeconds] = useState<
    Record<number, number>
  >({});

  // Reads the real duration straight from a playable src (either an
  // objectURL for a freshly picked File, or the direct URL of an already
  // uploaded video) - no server round-trip needed.
  const getVideoDurationFromSrc = (src: string, revoke: boolean): Promise<number> => {
    return new Promise((resolve, reject) => {
      const video = document.createElement("video");
      video.preload = "metadata";
      video.muted = true;

      let resolved = false;
      const finish = (duration: number) => {
        if (resolved) return;
        resolved = true;
        if (revoke) URL.revokeObjectURL(src);
        resolve(duration);
      };

      video.onloadedmetadata = () => {
        // Some mp4/webm containers report an estimated (often wrong)
        // duration right after loadedmetadata - forcing a seek to the end
        // makes the browser scan the file and correct it.
        video.currentTime = Number.MAX_SAFE_INTEGER;
      };
      video.ondurationchange = () => {
        if (video.duration && video.duration !== Infinity) {
          finish(video.duration);
        }
      };
      video.onseeked = () => finish(video.duration);
      video.onerror = () => {
        if (!resolved) reject(new Error("Could not read video duration"));
      };

      // Safety net in case none of the above fire for an unusual file.
      setTimeout(() => finish(video.duration || 0), 4000);

      video.src = src;
    });
  };

  const getVideoDurationInSeconds = (file: File): Promise<number> =>
    getVideoDurationFromSrc(URL.createObjectURL(file), true);

  // Existing content items (loaded when editing a course) only have a
  // stored, already-rounded-to-whole-minutes videoLength - re-derive the
  // exact seconds from the actual uploaded video so the displayed length
  // matches what the player really shows instead of a rounded guess.
  useEffect(() => {
    courseContentData.forEach((item: any, index: number) => {
      if (!item.videoUrl || videoDurationSeconds[index] !== undefined) return;

      getVideoDurationFromSrc(item.videoUrl, false)
        .then((seconds) => {
          setVideoDurationSeconds((prev) => ({ ...prev, [index]: seconds }));
          setCourseContentData((prevData: any) => {
            const next = [...prevData];
            if (next[index]) {
              next[index] = { ...next[index], videoLength: Math.round(seconds / 60) };
            }
            return next;
          });
        })
        .catch(() => {});
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseContentData]);

  const formatDuration = (totalSeconds: number) => {
    const seconds = Math.round(totalSeconds);
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs.toString().padStart(2, "0")}s`;
  };

  const handleVideoFileUpload = async (index: number, file: File) => {
    setVideoUploading((prev) => ({ ...prev, [index]: true }));
    setVideoUploadProgress((prev) => ({ ...prev, [index]: 0 }));

    // Threaded through both steps so the duration update isn't clobbered by
    // the upload step re-spreading the pre-duration-update closure state.
    const updatedData = [...courseContentData];

    try {
      const seconds = await getVideoDurationInSeconds(file);
      setVideoDurationSeconds((prev) => ({ ...prev, [index]: seconds }));
      updatedData[index] = { ...updatedData[index], videoLength: Math.round(seconds / 60) };
      setCourseContentData([...updatedData]);
    } catch {
      // Duration detection failing shouldn't block the upload itself.
    }

    try {
      const formData = new FormData();
      formData.append("video", file);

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
            setVideoUploadProgress((prev) => ({ ...prev, [index]: percent }));
          },
        }
      );

      updatedData[index] = { ...updatedData[index], videoUrl: res.data.url };
      setCourseContentData([...updatedData]);
      toast.success("Video uploaded successfully");
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message || "Video upload failed"
      );
    } finally {
      setVideoUploading((prev) => ({ ...prev, [index]: false }));
    }
  };

  const handleReplaceVideo = (index: number, e: any) => {
    e.preventDefault();
    e.stopPropagation();
    document.getElementById(`videoFile-${index}`)?.click();
  };

  const handleRemoveVideo = (index: number, e: any) => {
    e.preventDefault();
    e.stopPropagation();
    const updatedData = [...courseContentData];
    updatedData[index] = { ...updatedData[index], videoUrl: "", videoLength: 0 };
    setCourseContentData(updatedData);
    setVideoDurationSeconds((prev) => {
      const next = { ...prev };
      delete next[index];
      return next;
    });
  };

  const handleVideoDragOver = (index: number, e: any) => {
    e.preventDefault();
    setVideoDragging((prev) => ({ ...prev, [index]: true }));
  };

  const handleVideoDragLeave = (index: number, e: any) => {
    e.preventDefault();
    setVideoDragging((prev) => ({ ...prev, [index]: false }));
  };

  const handleVideoDrop = (index: number, e: any) => {
    e.preventDefault();
    setVideoDragging((prev) => ({ ...prev, [index]: false }));
    const file = e.dataTransfer.files?.[0];
    if (file) handleVideoFileUpload(index, file);
  };

  const handleCollapseToggle = (index: number) => {
    const updatedIsCollapsed = [...isCollapsed];
    updatedIsCollapsed[index] = !updatedIsCollapsed[index];
    setIsCollapsed(updatedIsCollapsed);
  };

  const handleRemoveLink = (index: number, linkIndex: number) => {
    const updatedData = [...courseContentData];
    updatedData[index].links.splice(linkIndex, 1);
    setCourseContentData(updatedData);
  };

  const handleAddLink = (index: number) => {
    const updatedData = [...courseContentData];
    updatedData[index].links.push({ title: "", url: "" });
    setCourseContentData(updatedData);
  };

  const handleAddItem = (item: any) => {
    if (
      item.title === "" ||
      item.description === "" ||
      item.videoUrl === "" ||
      item.links[0].title === "" ||
      item.links[0].url === ""
    ) {
      toast.error("Please fill all the fields");
    } else {
      let newVideoSection = "";

      if (courseContentData.length > 0) {
        const lastVideoSection =
          courseContentData[courseContentData.length - 1].videoSection;

        if (lastVideoSection) {
          newVideoSection = lastVideoSection;
        }
      }

      const newContent = {
        videoUrl: "",
        title: "",
        description: "",
        videoLength: 0,
        videoSection: newVideoSection,
        links: [
          {
            title: "",
            url: "",
          },
        ],
      };

      setCourseContentData([...courseContentData, newContent]);
    }
  };

  const addNewSection = () => {
    if (
      courseContentData[courseContentData.length - 1].title === "" ||
      courseContentData[courseContentData.length - 1].description === "" ||
      courseContentData[courseContentData.length - 1].videoUrl === "" ||
      courseContentData[courseContentData.length - 1].links[0].title === "" ||
      courseContentData[courseContentData.length - 1].links[0].url === ""
    ) {
      toast.error("Please fill all the fields first");
    } else {
      setActiveSection(activeSection + 1);
      const newContent = {
        videoUrl: "",
        title: "",
        description: "",
        videoLength: 0,
        videoSection: `Untitled Section  ${activeSection}`,
        links: [
          {
            title: "",
            url: "",
          },
        ],
      };
      setCourseContentData([...courseContentData, newContent]);
    }
  };

  const prevButton = () => {
    setActive(active - 1);
  };

  const handleOptions = () => {
    if (
      courseContentData[courseContentData.length - 1].title === "" ||
      courseContentData[courseContentData.length - 1].description === "" ||
      courseContentData[courseContentData.length - 1].videoUrl === "" ||
      courseContentData[courseContentData.length - 1].links[0].title === "" ||
      courseContentData[courseContentData.length - 1].links[0].url === ""
    ) {
      toast.error("Section cannot be empty");
    } else {
      setActive(active + 1);
      handleCourseSubmit();
    }
  };

  return (
    <div className={`w-full ${hideNavButtons ? "" : "max-w-4xl mt-4"} m-auto`}>
      <div className="space-y-6">
        {courseContentData?.map((item: any, index: number) => {
          const showSectionInput =
            index === 0 ||
            item.videoSection !== courseContentData[index - 1].videoSection;
          return (
            <div
              key={index}
              className="w-full space-y-4 pb-6 mb-6 border-b border-gray-100 last:border-b-0 last:pb-0 last:mb-0"
            >
              <div className="flex w-full items-center justify-between gap-3 pb-2.5 border-b border-gray-200">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  {showSectionInput ? (
                    <>
                      <input
                        type="text"
                        className="text-sm sm:text-base font-bold text-[#1c1b1b] bg-transparent outline-none focus:border-[#8f9785] flex-1 min-w-0"
                        value={item.videoSection}
                        onChange={(e) => {
                          const updatedData = [...courseContentData];
                          updatedData[index].videoSection = e.target.value;
                          setCourseContentData(updatedData);
                        }}
                      />
                      <FiEdit2 className="text-gray-400 shrink-0" size={14} />
                    </>
                  ) : isCollapsed[index] && item.title ? (
                    <p className="text-sm font-semibold text-[#1c1b1b]">
                      {index + 1}. {item.title}
                    </p>
                  ) : (
                    <div />
                  )}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => {
                      if (index > 0) {
                        const updatedData = [...courseContentData];
                        updatedData.splice(index, 1);
                        setCourseContentData(updatedData);
                      }
                    }}
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors shrink-0 ${index > 0
                      ? "border-rose-100 text-rose-500 hover:bg-rose-50 cursor-pointer"
                      : "border-gray-100 text-gray-300 cursor-not-allowed"
                      }`}
                    title="Remove content"
                  >
                    <FiTrash2 size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCollapseToggle(index)}
                    className="w-8 h-8 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-100 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                    title={isCollapsed[index] ? "Expand" : "Collapse"}
                  >
                    <FiChevronDown
                      size={16}
                      style={{
                        transform: isCollapsed[index] ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.2s",
                      }}
                    />
                  </button>
                </div>
              </div>

              {!isCollapsed[index] && (
                <div className="space-y-3 pt-2.5">
                  <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-[#1c1b1b]">Video Title</label>
                      <input
                        type="text"
                        placeholder="Project Name"
                        className="w-full text-xs text-[#1c1b1b] bg-white border border-gray-200 rounded-lg h-[36px] px-3 mt-1 outline-none focus:border-[#8f9785] focus:ring-2 focus:ring-[#8f9785]/20 transition-all font-sans placeholder-gray-400"
                        value={item.title}
                        onChange={(e) => {
                          const updatedData = [...courseContentData];
                          updatedData[index].title = e.target.value;
                          setCourseContentData(updatedData);
                        }}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[#1c1b1b]">
                        Video Length
                      </label>
                      <input
                        type="text"
                        placeholder="Uploads a video to auto-fill"
                        readOnly
                        className="w-full text-xs text-gray-500 bg-gray-50 border border-gray-200 rounded-lg h-[36px] px-3 mt-1 outline-none font-sans placeholder-gray-400 cursor-not-allowed"
                        value={
                          videoDurationSeconds[index] !== undefined
                            ? formatDuration(videoDurationSeconds[index])
                            : item.videoLength
                            ? formatDuration(item.videoLength * 60)
                            : ""
                        }
                      />
                    </div>
                  </div>

                  <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
                    <div>
                      <label className="text-xs font-semibold text-[#1c1b1b] block mb-1">Video</label>
                      <input
                        type="file"
                        accept="video/*"
                        id={`videoFile-${index}`}
                        className="hidden"
                        disabled={videoUploading[index]}
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleVideoFileUpload(index, file);
                          e.target.value = "";
                        }}
                      />
                      <label
                        htmlFor={`videoFile-${index}`}
                        className={`relative w-full h-[110px] rounded-lg p-2.5 border-2 border-dashed flex items-center justify-center transition-colors ${videoUploading[index] ? "cursor-not-allowed opacity-70" : "cursor-pointer"
                          } ${videoDragging[index]
                            ? "border-[#8f9785] bg-[#8f9785]/5"
                            : "border-gray-300 bg-white hover:border-[#8f9785]/60"
                          }`}
                        onDragOver={(e) => handleVideoDragOver(index, e)}
                        onDragLeave={(e) => handleVideoDragLeave(index, e)}
                        onDrop={(e) => handleVideoDrop(index, e)}
                      >
                        {videoUploading[index] ? (
                          <span className="text-gray-500 font-medium text-xs text-center">
                            Uploading... {videoUploadProgress[index] ?? 0}%
                          </span>
                        ) : isValidMediaUrl(item.videoUrl) ? (
                          <>
                            <video src={item.videoUrl} controls className="w-full h-full object-cover rounded-md bg-black" />
                            <div className="absolute top-1.5 right-1.5 flex items-center gap-1">
                              <button
                                type="button"
                                onClick={(e) => handleReplaceVideo(index, e)}
                                className="w-6 h-6 rounded-md bg-white/90 hover:bg-white text-gray-600 shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                                title="Replace video"
                              >
                                <FiRefreshCw size={12} />
                              </button>
                              <button
                                type="button"
                                onClick={(e) => handleRemoveVideo(index, e)}
                                className="w-6 h-6 rounded-md bg-white/90 hover:bg-rose-50 text-rose-500 shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                                title="Delete video"
                              >
                                <FiTrash2 size={12} />
                              </button>
                            </div>
                          </>
                        ) : (
                          <span className="text-gray-500 font-medium text-xs text-center">
                            Drag and drop a video here, or click to select
                          </span>
                        )}
                      </label>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-[#1c1b1b] block mb-1">Video Description</label>
                      <textarea
                        rows={4}
                        placeholder="Project Description"
                        className="w-full text-xs text-[#1c1b1b] bg-white border border-gray-200 rounded-lg h-[110px] p-2.5 outline-none focus:border-[#8f9785] focus:ring-2 focus:ring-[#8f9785]/20 transition-all font-sans placeholder-gray-400 resize-none"
                        value={item.description}
                        onChange={(e) => {
                          const updatedData = [...courseContentData];
                          updatedData[index].description = e.target.value;
                          setCourseContentData(updatedData);
                        }}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    {item?.links.map((_link: any, linkIndex: number) => (
                      <div key={linkIndex} className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <div className="w-full flex items-center justify-between">
                            <label className="text-xs font-semibold text-[#1c1b1b]">
                              Link {linkIndex + 1} Title
                            </label>
                            {linkIndex > 0 && (
                              <button
                                type="button"
                                onClick={() => handleRemoveLink(index, linkIndex)}
                                className="w-5 h-5 rounded border border-rose-100 text-rose-500 hover:bg-rose-50 flex items-center justify-center transition-colors cursor-pointer"
                                title="Remove link"
                              >
                                <FiTrash2 size={11} />
                              </button>
                            )}
                          </div>
                          <input
                            type="text"
                            placeholder="Source Code... (Link title)"
                            className="w-full text-xs text-[#1c1b1b] bg-white border border-gray-200 rounded-lg h-[36px] px-3 mt-1 outline-none focus:border-[#8f9785] focus:ring-2 focus:ring-[#8f9785]/20 transition-all font-sans placeholder-gray-400"
                            value={item.links[linkIndex].title}
                            onChange={(e) => {
                              const updatedData = [...courseContentData];
                              updatedData[index].links[linkIndex].title =
                                e.target.value;
                              setCourseContentData(updatedData);
                            }}
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-[#1c1b1b]">Link {linkIndex + 1} URL</label>
                          <input
                            type="text"
                            placeholder="Source Code URL... (Link URL)"
                            className="w-full text-xs text-[#1c1b1b] bg-white border border-gray-200 rounded-lg h-[36px] px-3 mt-1 outline-none focus:border-[#8f9785] focus:ring-2 focus:ring-[#8f9785]/20 transition-all font-sans placeholder-gray-400"
                            value={item.links[linkIndex].url}
                            onChange={(e) => {
                              const updatedData = [...courseContentData];
                              updatedData[index].links[linkIndex].url =
                                e.target.value;
                              setCourseContentData(updatedData);
                            }}
                          />
                        </div>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => handleAddLink(index)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold text-[#7a8271] bg-[#8f9785]/10 hover:bg-[#8f9785]/20 rounded-md transition-all cursor-pointer mt-1"
                    >
                      <FiLink size={12} /> Add Link
                    </button>
                  </div>
                </div>
              )}

              {index === courseContentData.length - 1 && (
                <button
                  type="button"
                  onClick={() => handleAddItem(item)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 mt-3 text-xs font-bold text-[#7a8271] bg-[#8f9785]/10 hover:bg-[#8f9785]/20 rounded-lg transition-all cursor-pointer"
                >
                  <FiPlus size={13} /> Add New Content
                </button>
              )}
            </div>
          );
        })}

        <button
          type="button"
          onClick={() => addNewSection()}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-[#8f9785] hover:bg-[#7a8271] rounded-lg transition-all cursor-pointer"
        >
          <FiPlus size={13} /> Add New Section
        </button>
      </div>

      {!hideNavButtons && (
        <div className="w-full flex justify-between items-center font-sans mt-10 pt-4 border-t border-gray-100">
          <button
            type="button"
            className="w-full md:w-[180px] h-[45px] bg-white border border-gray-300 text-center text-black rounded-xl cursor-pointer flex items-center justify-center font-bold hover:bg-gray-100 transition-all"
            onClick={() => prevButton()}
          >
            Previous
          </button>
          <button
            type="button"
            className="w-full md:w-[180px] h-[45px] bg-[#8f9785] hover:bg-[#7a8271] text-center text-white font-bold rounded-xl cursor-pointer flex items-center justify-center transition-all"
            onClick={() => handleOptions()}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default CourseContent;
