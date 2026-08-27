import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// NOTE: manual auth (cookie refresh-on-401, session bootstrap) was removed here.
// This will be replaced by Clerk-aware request handling.
export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_SERVER_URI,
    credentials: "include",
  }),
  tagTypes: ["User"],
  keepUnusedDataFor: 300,
  endpoints: () => ({}),
});
