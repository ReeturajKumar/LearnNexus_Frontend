/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
"use client";

import React, { FC, useState } from "react";
import dynamic from "next/dynamic";
import Heading from "./utils/Heading";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Route/Marquee";
import SectionSkeleton from "./components/Loader/SectionSkeleton";

const Courses = dynamic(() => import("./components/Route/Courses"), {
  loading: () => <SectionSkeleton rows={4} />,
});

const Reviews = dynamic(() => import("./components/Route/Reviews"), {
  loading: () => <SectionSkeleton rows={3} />,
});

const Webinars = dynamic(() => import("./components/Route/Webinars"), {
  loading: () => <SectionSkeleton rows={3} />,
});

const FAQ = dynamic(() => import("./components/Route/FAQ"), {
  loading: () => <SectionSkeleton rows={2} />,
});

const Footer = dynamic(() => import("./components/Footer/Footer"), {
  loading: () => (
    <div className="h-40 w-full animate-pulse bg-gray-200" />
  ),
});

interface Props {}

const Page: FC<Props> = (props) => {
  const [open, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(0);
  const [route, setRoute] = useState("Login");

  return (
    <div>
      <Heading
        title="LearnNexus"
        description="LearnNexus is a platform that provides a wide range of courses and resources for learning and self-improvement."
        keywords="Programming,MERN,Redux,React,Nextjs,Machine learning,Data science"
      />
      <Header
        open={open}
        setOpen={setOpen}
        activeItem={activeItem}
        setRoute={setRoute}
        route={route}
      />
      <Hero />
      <Marquee />
      <Courses />
      <Reviews />
      <Webinars />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Page;
