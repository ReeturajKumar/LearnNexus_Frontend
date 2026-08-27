/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Loader from "@/app/components/Loader/Loader";
import React, { useEffect, useState } from "react";
import CourseContentUser from "../../components/Course/CourseContentUser";

type Props = {
  params: Promise<{ id: string }>;
};

// NOTE: manual-auth purchase/session checks (useAuthUser, hasAuthSession) were
// removed here. This route is unprotected until Clerk is wired in.
const Page = ({ params }: Props) => {
  const [resolvedParams, setResolvedParams] = useState<{ id: string } | null>(null);
  const user: any = null;

  useEffect(() => {
    params.then(setResolvedParams);
  }, [params]);

  return !resolvedParams ? (
    <Loader />
  ) : (
    <CourseContentUser id={resolvedParams.id} user={user} />
  );
};

export default Page;
