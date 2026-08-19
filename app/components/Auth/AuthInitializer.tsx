"use client";

import { useEffect } from "react";
import { useLazyLoadeUserQuery } from "@/redux/features/api/apiSlice";
import { hasAuthSession } from "@/lib/authSession";

const AuthInitializer = () => {
  const [loadUser] = useLazyLoadeUserQuery();

  useEffect(() => {
    if (hasAuthSession()) {
      loadUser(undefined);
    }
  }, [loadUser]);

  return null;
};

export default AuthInitializer;
