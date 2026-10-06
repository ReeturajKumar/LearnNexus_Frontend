"use client";
import { useCallback } from "react";
import { useClerk } from "@clerk/nextjs";
import { useDispatch } from "react-redux";
import { apiSlice } from "@/redux/features/api/apiSlice";
import type { AppDispatch } from "@/redux/store";

// Wipes everything this browser holds for the signed-in user: RTK Query's
// cached API data, localStorage and sessionStorage. Safe to call more than
// once (the sign-out watcher and logout() may both run it).
export const clearClientState = (dispatch: AppDispatch) => {
  dispatch(apiSlice.util.resetApiState());
  try {
    localStorage.clear();
  } catch {
    // storage blocked (private mode / disabled site data) -- nothing to clear
  }
  try {
    sessionStorage.clear();
  } catch {
    // same as above
  }
};

// Single logout used everywhere: ends the Clerk session, clears all local
// state, then does a full page load of "/" (not router.push) so no
// in-memory React/Redux state from the old session survives.
export const useLogout = () => {
  const { signOut } = useClerk();
  const dispatch = useDispatch<AppDispatch>();

  return useCallback(async () => {
    try {
      await signOut();
    } finally {
      clearClientState(dispatch);
      window.location.replace("/");
    }
  }, [signOut, dispatch]);
};
