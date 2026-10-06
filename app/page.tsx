/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
"use client";

import React, { FC, useState } from "react";
import dynamic from "next/dynamic";
import Heading from "./utils/Heading";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Route/Marquee";
import CoursesSkeleton from "./components/Loader/CoursesSkeleton";

// Courses uses the same CoursesSkeleton here (while its chunk loads) as it
// does internally (while its data loads), so there's a single, consistent
// loading state shaped like the real content. The other sections render
// nothing until ready rather than showing mismatched gray boxes.
const Courses = dynamic(() => import("./components/Route/Courses"), {
  loading: () => <CoursesSkeleton />,
});

const Reviews = dynamic(() => import("./components/Route/Reviews"));

const Webinars = dynamic(() => import("./components/Route/Webinars"));

const FAQ = dynamic(() => import("./components/Route/FAQ"));

const Footer = dynamic(() => import("./components/Footer/Footer"));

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
