import { apiSlice } from "../api/apiSlice";

const analyticsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCoursesAnalytics: builder.query({
      query: (range: string = "last_year") => ({
        url: `get-courses-analytics?range=${range}`,
        method: "GET",
        credentials: "include" as const,
      }),
    }),

    getUsersAnalytics: builder.query({
      query: (range: string = "last_year") => ({
        url: `get-users-analytics?range=${range}`,
        method: "GET",
        credentials: "include" as const,
      }),
    }),
    getOrderAnalytics: builder.query({
      query: (range: string = "last_year") => ({
        url: `get-orders-analytics?range=${range}`,
        method: "GET",
        credentials: "include" as const,
      }),
    }),
  }),
});

export const { useGetCoursesAnalyticsQuery, useGetUsersAnalyticsQuery, useGetOrderAnalyticsQuery } = analyticsApi;