"use client";
import { useEffect, useRef } from "react";
import { useAuth } from "@clerk/nextjs";
import { useDispatch } from "react-redux";
import { clearClientState } from "@/app/hooks/useLogout";
import type { AppDispatch } from "@/redux/store";

// Catches sign-outs that don't go through useLogout() -- Clerk's own
// <UserButton> "Sign out", a session expiring, or signing out in another
// tab -- and clears local state the same way when the user flips from
// signed-in to signed-out.
const SignOutCleanup = () => {
  const { isLoaded, isSignedIn } = useAuth();
  const dispatch = useDispatch<AppDispatch>();
  const wasSignedIn = useRef(false);

  useEffect(() => {
    if (!isLoaded) return;
    if (wasSignedIn.current && !isSignedIn) {
      clearClientState(dispatch);
    }
    wasSignedIn.current = !!isSignedIn;
  }, [isLoaded, isSignedIn, dispatch]);

  return null;
};

export default SignOutCleanup;
