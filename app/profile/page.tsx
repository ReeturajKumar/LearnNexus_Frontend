/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import React, { FC, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useGetMeQuery } from "@/redux/features/user/userApi";
import Header from "../components/Header";
import Heading from "../utils/Heading";
import Loader from "../components/Loader/Loader";
import Profile from "../components/Profile/Profile";
import Footer from "../components/Footer/Footer";

const Page: FC = () => {
  const [open, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(5);
  const [route, setRoute] = useState("Login");
  const { user: clerkUser, isLoaded } = useUser();
  const { data, isLoading } = useGetMeQuery(undefined, { skip: !isLoaded || !clerkUser });
  const user = data?.user;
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
        {!isLoaded || isLoading ? <Loader /> : user && <Profile user={user} />}
      </div>
      <Footer />
    </>
  );
};

export default Page;
