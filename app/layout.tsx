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

const OnboardingModal = dynamic(
  () => import("./components/Onboarding/OnboardingModal"),
  { ssr: false }
);

const FloatingSidebar = dynamic(
  () => import("./components/FloatingSidebar/FloatingSidebar"),
  { ssr: false }
);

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
      {/*
        This app is light-mode only. Without this, a browser in OS dark
        mode paints its own dark default background during a real page
        navigation (e.g. the OAuth redirect back from choosing a Google
        account) for the brief moment before our CSS repaints it white —
        showing up as a "pure black screen" flash mid-login.
      */}
      <meta name="color-scheme" content="light" />
      <body
        className={`${sourceSans.variable} font-sans bg-white text-black antialiased selection:bg-[#8f9785] selection:text-white duration-300 min-h-screen`}
      >
        <ClerkProvider>
          <Providers>
          {children}
          <SocketProvider />
          <Chatbot />
          <OnboardingModal />
          <FloatingSidebar />
          {/* Themed to match the app's own card language (white, rounded-2xl,
              hairline border, soft shadow, brand-sage/red accents) instead
              of react-hot-toast's generic default look. */}
          <Toaster
            position="top-center"
            reverseOrder={false}
            toastOptions={{
              duration: 3500,
              style: {
                background: "#ffffff",
                color: "#000000",
                border: "1px solid #f3f4f6",
                borderRadius: "16px",
                boxShadow:
                  "0 4px 12px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.08)",
                padding: "10px 16px",
                fontFamily: "var(--font-SourceSans), 'Source Sans Pro', sans-serif",
                fontSize: "13px",
                fontWeight: 600,
                maxWidth: "380px",
              },
              success: {
                iconTheme: { primary: "#8f9785", secondary: "#ffffff" },
                style: { border: "1px solid rgba(143, 151, 133, 0.3)" },
              },
              error: {
                iconTheme: { primary: "#ef4444", secondary: "#ffffff" },
                style: { border: "1px solid rgba(239, 68, 68, 0.2)" },
              },
              loading: {
                iconTheme: { primary: "#8f9785", secondary: "#ffffff" },
              },
            }}
          />
          </Providers>
        </ClerkProvider>
      </body>
    </html>
  );
}