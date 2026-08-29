"use client";

import { useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import socketIo, { Socket } from "socket.io-client";
import { useUser } from "@clerk/nextjs";
import { userApi } from "@/redux/features/user/userApi";
import type { AppDispatch } from "@/redux/store";

const ENDPOINT = process.env.NEXT_PUBLIC_SOCKET_SERVER_URI || "";

// Keeps one live socket connection for the whole app (mounted once in the
// root layout) so profile edits made from another tab, another device, or
// an admin action land here in real time instead of waiting for this tab's
// next manual refresh or query refetch.
const SocketProvider = () => {
  const { user, isLoaded, isSignedIn } = useUser();
  const dispatch = useDispatch<AppDispatch>();
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (!ENDPOINT) return;

    const socket = socketIo(ENDPOINT, {
      transports: ["websocket"],
    });
    socketRef.current = socket;

    socket.on("connect", () => {
      console.log("connected");
      // Re-join on every (re)connect, e.g. after a network drop — the
      // server has no memory of which room this socket was in before.
      if (user?.id) socket.emit("join", user.id);
    });

    // Pushed by the backend right after this account's profile (name, bio,
    // skills, avatar) changes anywhere. Patches the shared `getMe` cache
    // directly so every component reading it re-renders immediately —
    // same mechanism the optimistic updates in userApi.ts use for edits
    // made in this tab.
    socket.on("profileUpdated", (updatedUser) => {
      dispatch(
        userApi.util.upsertQueryData("getMe", undefined, {
          success: true,
          user: updatedUser,
        })
      );
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
    // Deliberately not re-running this on every `user` change — the
    // "join" effect below re-emits with the latest id on an already-open
    // socket instead of tearing the connection down and reconnecting.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch]);

  useEffect(() => {
    if (!isLoaded || !isSignedIn || !user?.id) return;
    socketRef.current?.emit("join", user.id);
  }, [isLoaded, isSignedIn, user?.id]);

  return null;
};

export default SocketProvider;
