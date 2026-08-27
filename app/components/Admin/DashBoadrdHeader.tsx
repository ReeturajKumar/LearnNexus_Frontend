/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { FC, useEffect, useState, useRef, useCallback } from "react";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import socketIo from "socket.io-client";
import { useGetAllNotificationsQuery, useUpdateNotificationStatusMutation } from "@/redux/features/notifications/notificationApi";
import { format } from "timeago.js";

const ENDPOINT = process.env.NEXT_PUBLIC_SOCKET_SERVER_URI || "";

type Props = {
  open?: boolean;
  setOpen?: (value: boolean) => void;
};

const DashboardHeader: FC<Props> = ({ open = false, setOpen = () => {} }) => {
  const socket = useRef<any>(null);
  const { data, refetch } = useGetAllNotificationsQuery(undefined, { refetchOnMountOrArgChange: true });
  const [updateNotificationStatus, { isSuccess }] = useUpdateNotificationStatusMutation();
  const [notifications, setNotifications] = useState<any[]>([]);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playNotificationSound = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(err => console.log("Audio play failed:", err));
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      audioRef.current = new Audio("https://res.cloudinary.com/drlhqtqeb/video/upload/v1743866939/ds28oih02progkl8pk7w.mp3");
    }

    socket.current = socketIo(ENDPOINT, {
      transports: ["websocket"],
    });

    socket.current.on("newNotification", (data: any) => {
      console.log("New notification received:", data);
      refetch();
      playNotificationSound();
    });

    return () => {
      if (socket.current) {
        socket.current.disconnect();
      }
    };
  }, [playNotificationSound, refetch]);

  useEffect(() => {
    if (data) {
      setNotifications(data.notifications.filter((item: any) => item.status === "unread"));
    }

    if (isSuccess) {
      refetch();
    }

    if (audioRef.current) {
      audioRef.current.load();
    }
  }, [data, isSuccess, refetch]);

  const handleNotificationStatusChange = async (id: string) => {
    await updateNotificationStatus(id);
  };

  return (
    <div className="w-full flex items-center justify-end p-3 fixed top-5 right-0 z-50">
      <div className="relative cursor-pointer ml-3" onClick={() => setOpen(!open)}>
        <NotificationsOutlinedIcon className="text-2xl text-black" />
        {notifications.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-[#8f9785] text-white font-bold rounded-full w-[20px] h-[20px] text-[12px] flex items-center justify-center">
            {notifications.length}
          </span>
        )}

        {/* Dropdown */}
        {open && (
          <div className="w-[350px] max-h-[60vh] overflow-y-auto py-3 px-3 border border-gray-200 bg-white absolute right-0 top-12 rounded-2xl font-sans">
            <h5 className="text-center py-2 text-black text-[18px] font-sans font-bold border-b border-gray-200">
              Notifications
            </h5>
            {notifications.length === 0 ? (
              <p className="text-center text-[#474545] my-6 font-sans">
                No new notifications
              </p>
            ) : (
              notifications.map((item: any, index: number) => (
                <div
                  key={item._id || index}
                  className="mt-3 p-3 rounded-xl bg-white border border-gray-200 font-sans"
                >
                  <div className="flex justify-between items-start mb-1">
                    <p className="font-semibold text-black text-sm">{item.title}</p>
                    <button
                      className="text-xs text-[#8f9785] font-bold hover:underline"
                      onClick={() => handleNotificationStatusChange(item._id)}
                    >
                      Mark as read
                    </button>
                  </div>
                  <p className="text-xs text-[#474545]">{item.message}</p>
                  <p className="text-[11px] text-gray-500 mt-1">{format(item.createdAt)}</p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardHeader;
