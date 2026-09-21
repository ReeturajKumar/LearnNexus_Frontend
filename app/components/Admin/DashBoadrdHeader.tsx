/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { FC, useEffect, useState, useRef, useCallback } from "react";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import socketIo from "socket.io-client";
import { useGetAllNotificationsQuery, useUpdateNotificationStatusMutation } from "@/redux/features/notifications/notificationApi";
import { format } from "timeago.js";
import { useUser, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import avatarDefault from "../../../public/assets/avatar.webp";
import Link from "next/link";

const ENDPOINT = process.env.NEXT_PUBLIC_SOCKET_SERVER_URI || "";

type Props = {
  open?: boolean;
  setOpen?: (value: boolean) => void;
};

const DashboardHeader: FC<Props> = ({ open = false, setOpen = () => { } }) => {
  const { user: clerkUser } = useUser();
  const socket = useRef<any>(null);
  const { data, refetch } = useGetAllNotificationsQuery(undefined, { refetchOnMountOrArgChange: true });
  const [updateNotificationStatus, { isSuccess }] = useUpdateNotificationStatusMutation();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [currentTime, setCurrentTime] = useState<Date | null>(null);

  const avatarUrl = clerkUser?.imageUrl || avatarDefault;
  const userName = clerkUser?.fullName || clerkUser?.primaryEmailAddress?.emailAddress?.split("@")[0] || "Admin";
  const userRole = (clerkUser?.publicMetadata?.role as string) || "Admin";

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setCurrentTime(new Date());
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = (date: Date | null) => {
    if (!date) return "Welcome back";
    const hour = date.getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  const formatDateTime = (date: Date | null) => {
    if (!date) return "";
    const dateStr = date.toLocaleDateString("en-US", {
      weekday: "long",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
    const timeStr = date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
    return `${dateStr} • ${timeStr}`;
  };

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

    socket.current.on("newNotification", () => {
      refetch();
      playNotificationSound();
    });

    return () => {
      // Only disconnect a socket that actually finished connecting -- in dev,
      // React Strict Mode mounts/cleans up/remounts this effect immediately,
      // and disconnecting mid-handshake is what throws the browser's
      // "WebSocket is closed before the connection is established" warning.
      if (socket.current?.connected) {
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
    <header className="w-full h-16 bg-white border-b border-gray-200/80 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-40 font-sans shadow-2xs">
      {/* Left side: Dynamic User Greeting & Real-Time Clock */}
      <div className="flex flex-col justify-center py-1 min-w-0">
        <h2 className="text-sm sm:text-base font-bold text-gray-900 leading-snug truncate flex items-center gap-1.5">
          <span>{getGreeting(currentTime)},</span>
          <span className="text-[#8f9785]">{userName}</span>
        </h2>
        {currentTime && (
          <p className="text-[11px] font-medium text-gray-500 tracking-tight leading-tight truncate">
            {formatDateTime(currentTime)}
          </p>
        )}
      </div>

      {/* Right side: Notifications & User Profile */}
      <div className="flex items-center gap-3.5">

        {/* Notifications Icon Button */}
        <div className="relative cursor-pointer" onClick={() => setOpen(!open)}>
          <div className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200/80 text-gray-700 flex items-center justify-center transition-colors">
            <NotificationsOutlinedIcon style={{ fontSize: "18px" }} />
          </div>
          {notifications.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-rose-500 text-white font-bold rounded-full w-4 h-4 text-[10px] flex items-center justify-center animate-pulse">
              {notifications.length}
            </span>
          )}

          {/* Notifications Dropdown */}
          {open && (
            <div className="w-[340px] max-h-[60vh] overflow-y-auto py-3 px-3 border border-gray-200 bg-white absolute right-0 top-11 rounded-2xl shadow-xl font-sans z-50 animate-in fade-in duration-150">
              <h5 className="text-center py-2 text-gray-900 text-xs font-bold border-b border-gray-100 uppercase tracking-wider">
                Notifications ({notifications.length})
              </h5>
              {notifications.length === 0 ? (
                <p className="text-center text-gray-500 my-6 text-xs font-medium">
                  No new notifications
                </p>
              ) : (
                notifications.map((item: any, index: number) => (
                  <div
                    key={item._id || index}
                    className="mt-2.5 p-3 rounded-xl bg-gray-50 border border-gray-100 font-sans space-y-1"
                  >
                    <div className="flex justify-between items-start">
                      <p className="font-bold text-gray-900 text-xs">{item.title}</p>
                      <button
                        className="text-[10px] text-[#8f9785] font-bold hover:underline cursor-pointer"
                        onClick={() => handleNotificationStatusChange(item._id)}
                      >
                        Mark read
                      </button>
                    </div>
                    <p className="text-xs text-gray-600 leading-snug">{item.message}</p>
                    <p className="text-[10px] text-gray-400">{format(item.createdAt)}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* User Profile Avatar / Clerk Button */}
        <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
          {clerkUser ? (
            <div className="flex items-center gap-2">
              <UserButton />
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-gray-900 leading-none">{userName}</p>
                <p className="text-[10px] font-semibold text-gray-500 capitalize leading-tight mt-0.5">{userRole}</p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Image
                src={avatarUrl}
                alt={userName}
                width={30}
                height={30}
                className="w-7 h-7 rounded-full object-cover border border-gray-200"
              />
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-gray-900 leading-none">{userName}</p>
                <p className="text-[10px] font-semibold text-gray-500 capitalize leading-tight mt-0.5">{userRole}</p>
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};

export default DashboardHeader;
