"use client";;
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import { Source_Sans_3 } from "next/font/google";
import { Toaster } from "react-hot-toast";
import dynamic from "next/dynamic";
import { Providers } from "./Provider";

const SocketProvider = dynamic(
  () => import("./components/Socket/SocketProvider"),
  { ssr: false }
);

const Chatbot = dynamic(() => import("./components/Chatbot/Chatbot"), {
  ssr: false,
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-SourceSans",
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
        className={`${sourceSans.variable} font-sans bg-white text-black antialiased selection:bg-[#8f9785] selection:text-white duration-300 min-h-screen`}
      >
        <ClerkProvider>
          <Providers>
          {children}
          <SocketProvider />
          <Chatbot />
          <Toaster position="top-center" reverseOrder={false} />
          </Providers>
        </ClerkProvider>
      </body>
    </html>
  );
}