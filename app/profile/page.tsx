/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import React, { FC, useState } from "react";
import { useUser } from "@clerk/nextjs";
import Header from "../components/Header";
import Heading from "../utils/Heading";
import Profile from "../components/Profile/Profile";
import Footer from "../components/Footer/Footer";

// NOTE: manual-auth route protection (Protected/state.auth.user) was removed here.
// This page has no source of the full backend user profile (courses, role, etc.)
// until Clerk is wired into the backend; only the tab title uses Clerk's user.
const Page: FC = () => {
  const [open, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(5);
  const [route, setRoute] = useState("Login");
  const { user: clerkUser } = useUser();
  const user: any = null;
  const displayName =
    clerkUser?.username || clerkUser?.fullName || clerkUser?.firstName || "User";

  return (
    <>
      <div className="min-h-screen">
        <Heading
          title={`${displayName} - LearnNexus`}
          description="LearnNexus is a platform that provides a wide range of courses and resources for learning and self-improvement."
          keywords="Programming, MERN, Redux, React, Next.js, Machine Learning, Data Science"
        />
        <Header
          open={open}
          setOpen={setOpen}
          activeItem={activeItem}
          setRoute={setRoute}
          route={route}
        />
        {user && <Profile user={user} />}
      </div>
      <Footer />
    </>
  );
};

export default Page;
