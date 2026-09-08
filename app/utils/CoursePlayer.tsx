import React, { FC, useEffect, useState } from "react";
import axios from "axios";

type Props = {
  videoUrl: string;
  title: string;
  // Shorter aspect ratio for contexts like a purchase-card preview, where a
  // full 16:9 lesson-player box is too tall. Lesson playback (the default)
  // keeps the standard 16:9 ratio.
  compact?: boolean;
};

// Older courses store a bare VdoCipher video ID in videoUrl and rely on the
// OTP flow below. Videos uploaded through the newer upload-video endpoint
// (local uploads/ folder in dev, S3 in production) store a direct, playable
// URL instead - play those straight with a <video> tag.
const isDirectVideoUrl = (videoUrl: string) => /^https?:\/\//i.test(videoUrl);

const CoursePlayer: FC<Props> = ({ videoUrl, compact }) => {
  const [videoData, setVideoData] = useState({
    otp: "",
    playbackInfo: "",
  });

  const directUrl = isDirectVideoUrl(videoUrl);

  useEffect(() => {
    if (directUrl) return;
    axios
      .post(`${process.env.NEXT_PUBLIC_SERVER_URI}getVdoCipherOTP`, {
        videoId: videoUrl,
      })
      .then((res) => {
        setVideoData(res.data);
      });
  }, [videoUrl, directUrl]);

  return (
    <div style={{position: "relative", paddingTop: compact ? "38%" : "56.25%", overflow: "hidden"}}>
      {directUrl ? (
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
        videoData.otp &&
        videoData.playbackInfo !== "" && (
          <iframe
            src={`https://player.vdocipher.com/v2/?otp=${videoData?.otp}&playbackInfo=${videoData.playbackInfo}&player=Rs35HopcHbKT3GPj`}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              border: "0",
            }}
            allowFullScreen={true}
            allow="encrypted-media"
          ></iframe>
        )
      )}
    </div>
  );
};

export default CoursePlayer;
