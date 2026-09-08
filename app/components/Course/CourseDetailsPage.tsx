/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useGetCourseDetailsQuery } from "@/redux/features/courses/coursesApi";
import { useGetMeQuery } from "@/redux/features/user/userApi";
import { useUser } from "@clerk/nextjs";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import Loader from "../Loader/Loader";
import Heading from "@/app/utils/Heading";
import Header from "../Header";
import Footer from "../Footer/Footer";
import CourseDetails from "./CourseDetails";
import { useGetStripePublishableKeyQuery } from "@/redux/features/orders/ordersApi";
import { loadStripe } from "@stripe/stripe-js";

type Props = {
  id: string;
};

const CourseDetailsPage = ({ id }: Props) => {
  const [route, setRoute] = useState("Login");
  const [open, setOpen] = useState(false);
  const { data, isLoading } = useGetCourseDetailsQuery(id);

  // CourseCard links here with ?title=&category=&tags= so the page has
  // something real to show before its own fetch resolves. Real fetched
  // data (data.course) always wins once it's in; these are just the
  // instant fallback while isLoading is true.
  const searchParams = useSearchParams();
  const titleParam = searchParams?.get("title") || "";
  const categoryParam = searchParams?.get("category") || "";
  const tagsParam = searchParams?.get("tags") || "";

  const course = data?.course;
  const pageTitle = course?.name || titleParam || "Loading Course...";
  const pageTags = course?.tags?.length
    ? course.tags.join(", ")
    : tagsParam.split(",").filter(Boolean).join(", ");
  const pageDescription = course?.description
    ? course.description
    : categoryParam
    ? `Learn ${categoryParam}${
        titleParam ? ` with "${titleParam}"` : ""
      } on LearnNexus -- expert-led lessons and hands-on projects.`
    : "LearnNexus is a platform that provides a wide range of courses and resources for learning and self-improvement.";
  const { user: clerkUser, isLoaded } = useUser();
  const { data: meData } = useGetMeQuery(undefined, { skip: !isLoaded || !clerkUser });
  const user = meData?.user;
  const { data: config } = useGetStripePublishableKeyQuery({});
  const [stripePromise, setStripePromise] = useState<any>(null);

  // The PaymentIntent itself is created on demand, when the user actually
  // clicks "Enrol Now" (see CourseDetails) -- not eagerly here on page load.
  // Creating it eagerly meant every course-page visit fired an authenticated
  // Stripe request before the user (or their Clerk session) was even ready,
  // which could silently 401 and leave checkout broken.
  useEffect(() => {
    if (config) {
      const publishablekey = config?.publishableKey;
      setStripePromise(loadStripe(publishablekey));
    }
  }, [config]);

  return (
    <>
      <Heading
        title={pageTitle}
        description={pageDescription}
        keywords={pageTags}
      />
      {isLoading ? (
        <Loader />
      ) : (
        <div>
          <Header
            route={route}
            setRoute={setRoute}
            open={open}
            setOpen={setOpen}
            activeItem={1}
          />
          {stripePromise && (
            <CourseDetails
              data={data.course}
              user={user}
              stripePromise={stripePromise}
            />
          )}
          <Footer />
        </div>
      )}
    </>
  );
};

export default CourseDetailsPage;
