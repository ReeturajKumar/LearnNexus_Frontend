import React, { FC } from "react";
import { isValidMediaUrl } from "./isValidMediaUrl";

type Props = {
  videoUrl: string;
  title: string;
  // Shorter aspect ratio for contexts like a purchase-card preview, where a
  // full 16:9 lesson-player box is too tall. Lesson playback (the default)
  // keeps the standard 16:9 ratio.
  compact?: boolean;
  // Sizes the player box with classes instead of the fixed padding ratio,
  // e.g. "aspect-video max-h-[70vh]" to keep 16:9 but cap its height. The
  // video letterboxes inside (default object-fit: contain).
  className?: string;
};

// Lessons store a direct, playable URL in videoUrl (S3) from the
// upload-video endpoint - play it straight with a <video> tag.
const CoursePlayer: FC<Props> = ({ videoUrl, compact, className }) => {
  return (
    <div
      className={className ? `relative w-full overflow-hidden ${className}` : undefined}
      style={
        className
          ? undefined
          : { position: "relative", paddingTop: compact ? "38%" : "56.25%", overflow: "hidden" }
      }
    >
      {isValidMediaUrl(videoUrl) ? (
        <video
          src={videoUrl}
          controls
          controlsList="nodownload"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            border: "0",
            background: "#000",
          }}
        />
      ) : (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#000",
            color: "#9ca3af",
            fontSize: "0.8rem",
          }}
        >
          Video unavailable
        </div>
      )}
    </div>
  );
};

export default CoursePlayer;
