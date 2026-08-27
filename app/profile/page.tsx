/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import React, { FC } from "react";
import { useUser } from "@clerk/nextjs";
import { useGetMeQuery } from "@/redux/features/user/userApi";
import Heading from "../utils/Heading";
import Loader from "../components/Loader/Loader";
import Profile from "../components/Profile/Profile";

const Page: FC = () => {
  const { user: clerkUser, isLoaded } = useUser();
  const { data, isLoading } = useGetMeQuery(undefined, { skip: !isLoaded || !clerkUser });
  const user = data?.user;
  const displayName =
    clerkUser?.username || clerkUser?.fullName || clerkUser?.firstName || "User";

  return (
    <>
      <Heading
        title={`${displayName} - LearnNexus`}
        description="LearnNexus is a platform that provides a wide range of courses and resources for learning and self-improvement."
        keywords="Programming, MERN, Redux, React, Next.js, Machine Learning, Data Science"
      />
      {!isLoaded || isLoading ? <Loader /> : user && <Profile user={user} />}
    </>
  );
};

export default Page;
