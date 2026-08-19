/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Loader from "@/app/components/Loader/Loader";
import { useAuthUser } from "@/hooks/useAuthUser";
import { hasAuthSession } from "@/lib/authSession";
import { redirect } from "next/navigation";
import React, { useEffect, useState } from "react";
import CourseContentUser from "../../components/Course/CourseContentUser";

type Props = {
  params: Promise<{ id: string }>;
};

const Page = ({ params }: Props) => {
  const [resolvedParams, setResolvedParams] = useState<{ id: string } | null>(null);
  const [mounted, setMounted] = useState(false);
  const { user, isLoading, error } = useAuthUser();

  useEffect(() => {
    params.then(setResolvedParams);
  }, [params]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (mounted && !hasAuthSession()) {
    redirect("/");
  }

  if (error) {
    redirect("/");
  }

  if (!isLoading && user && resolvedParams) {
    const isPurchased = user?.courses?.some(
      (item: any) => item._id === resolvedParams.id
    );

    if (!isPurchased) {
      redirect("/");
    }
  }

  return isLoading || !resolvedParams ? (
    <Loader />
  ) : (
    <CourseContentUser id={resolvedParams.id} user={user} />
  );
};

export default Page;
