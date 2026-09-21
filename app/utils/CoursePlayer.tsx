import React, { FC } from "react";
import { isValidMediaUrl } from "./isValidMediaUrl";

type Props = {
  videoUrl: string;
  title: string;
  // Shorter aspect ratio for contexts like a purchase-card preview, where a
  // full 16:9 lesson-player box is too tall. Lesson playback (the default)
  // keeps the standard 16:9 ratio.
  compact?: boolean;
};

// Lessons store a direct, playable URL in videoUrl (S3) from the
// upload-video endpoint - play it straight with a <video> tag.
const CoursePlayer: FC<Props> = ({ videoUrl, compact }) => {
  return (
    <div style={{position: "relative", paddingTop: compact ? "38%" : "56.25%", overflow: "hidden"}}>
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
