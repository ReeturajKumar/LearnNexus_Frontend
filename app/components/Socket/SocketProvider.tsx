"use client";

import { useEffect } from "react";
import socketIo from "socket.io-client";

const ENDPOINT = process.env.NEXT_PUBLIC_SOCKET_SERVER_URI || "";

const SocketProvider = () => {
  useEffect(() => {
    if (!ENDPOINT) return;

    let socket: ReturnType<typeof socketIo> | null = null;

    const timer = window.setTimeout(() => {
      socket = socketIo(ENDPOINT, {
        transports: ["websocket"],
      });

      socket.on("connect", () => {
        console.log("connected");
      });
    }, 2500);

    return () => {
      window.clearTimeout(timer);
      socket?.disconnect();
    };
  }, []);

  return null;
};

export default SocketProvider;
