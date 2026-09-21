/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import React, { FC, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter, usePathname } from "next/navigation";
import { useGetMeQuery } from "@/redux/features/user/userApi";
import Heading from "../utils/Heading";
import Loader from "../components/Loader/Loader";
import Profile from "../components/Profile/Profile";

const Page: FC = () => {
  const { user: clerkUser, isLoaded } = useUser();
  const router = useRouter();
  const pathname = usePathname();
  const { data, isLoading } = useGetMeQuery(undefined, { skip: !isLoaded || !clerkUser });
  const user = data?.user;
  const displayName =
    clerkUser?.username || clerkUser?.fullName || clerkUser?.firstName || "User";

  // /profile has nothing to show a guest -- previously this just silently
  // rendered a blank page (isLoading stayed false since useGetMeQuery is
  // skipped with no clerkUser, and `user` was never truthy). Send them to
  // the real sign-in page instead (not just a modal, since a direct URL
  // visit like this has no page underneath to fall back to) -- Clerk's
  // <SignIn/> reads ?redirect_url= and lands back here once they do.
  const isSignedOut = isLoaded && !clerkUser;
  useEffect(() => {
    if (isSignedOut) {
      router.replace(`/sign-in?redirect_url=${encodeURIComponent(pathname)}`);
    }
  }, [isSignedOut, router, pathname]);

  return (
    <>
      <Heading
        title={`${displayName} - LearnNexus`}
        description="LearnNexus is a platform that provides a wide range of courses and resources for learning and self-improvement."
        keywords="Programming, MERN, Redux, React, Next.js, Machine Learning, Data Science"
      />
      {!isLoaded || isLoading || isSignedOut ? <Loader /> : user && <Profile user={user} />}
    </>
  );
};

export default Page;
