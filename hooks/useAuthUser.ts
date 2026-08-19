"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useLoadeUserQuery } from "@/redux/features/api/apiSlice";
import { hasAuthSession } from "@/lib/authSession";

export const useAuthUser = () => {
  const [mounted, setMounted] = useState(false);
  const authUser = useSelector((state: any) => state.auth.user);

  useEffect(() => {
    setMounted(true);
  }, []);

  const shouldFetch = mounted && hasAuthSession();

  const { data, isLoading, isFetching, error, refetch } = useLoadeUserQuery(
    undefined,
    { skip: !shouldFetch }
  );

  return {
    user: data?.user || authUser || null,
    isLoading: shouldFetch && (isLoading || isFetching),
    error,
    refetch,
    isAuthenticated: shouldFetch,
  };
};
