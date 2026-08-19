"use client";
import "./globals.css";
import { Poppins, Josefin_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import dynamic from "next/dynamic";
import { Providers } from "./Provider";
import { SessionProvider } from "next-auth/react";
import AuthInitializer from "./components/Auth/AuthInitializer";

const SocketProvider = dynamic(
  () => import("./components/Socket/SocketProvider"),
  { ssr: false }
);

const Chatbot = dynamic(() => import("./components/Chatbot/Chatbot"), {
  ssr: false,
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-Poppins",
  display: "swap",
});

const josefin = Josefin_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-Josefin",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body
        className={`${poppins.variable} ${josefin.variable} bg-no-repeat bg-gradient-to-b from-gray-900 to-black duration-300`}
      >
        <Providers>
          <SessionProvider>
            <AuthInitializer />
            {children}
            <SocketProvider />
            <Chatbot />
            <Toaster position="top-center" reverseOrder={false} />
          </SessionProvider>
        </Providers>
      </body>
    </html>
  );
}
