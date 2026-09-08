/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Loader from "@/app/components/Loader/Loader";
import React, { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useGetMeQuery } from "@/redux/features/user/userApi";
import CourseContentUser from "../../components/Course/CourseContentUser";

type Props = {
  params: Promise<{ id: string }>;
};

// NOTE: manual-auth purchase/session checks (useAuthUser, hasAuthSession) were
// removed here. This route is unprotected until Clerk is wired in.
const Page = ({ params }: Props) => {
  const [resolvedParams, setResolvedParams] = useState<{ id: string } | null>(null);
  const { user: clerkUser, isLoaded } = useUser();
  const { data, isLoading } = useGetMeQuery(undefined, { skip: !isLoaded || !clerkUser });
  const user = data?.user;

  useEffect(() => {
    params.then(setResolvedParams);
  }, [params]);

  return !resolvedParams || !isLoaded || isLoading ? (
    <Loader />
  ) : (
    <CourseContentUser id={resolvedParams.id} user={user} />
  );
};

export default Page;
