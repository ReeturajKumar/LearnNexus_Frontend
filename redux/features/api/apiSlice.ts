import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// This backend is a separate origin from the Next.js app, so Clerk's own
// session cookie (scoped to this app's origin) never reaches it. Instead we
// attach the Clerk session token as a Bearer header on every request; the
// backend verifies it via @clerk/express's clerkMiddleware()/getAuth().
export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_SERVER_URI,
    credentials: "include",
    prepareHeaders: async (headers) => {
      try {
        const token = await (window as any).Clerk?.session?.getToken();
        if (token) {
          headers.set("Authorization", `Bearer ${token}`);
        }
      } catch {
        // Clerk not loaded yet / no active session — request goes out
        // unauthenticated, backend will 401 as appropriate.
      }
      return headers;
    },
  }),
  tagTypes: ["User", "PlatformReview"],
  keepUnusedDataFor: 300,
  endpoints: () => ({}),
});
