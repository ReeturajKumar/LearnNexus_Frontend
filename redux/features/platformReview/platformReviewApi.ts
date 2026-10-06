import { apiSlice } from "../api/apiSlice";

// Ratings people leave about the platform itself (the floating "Give Us
// Rating" button), as opposed to reviews on an individual course.
// Reading is public; every write requires a signed-in user and the backend
// keeps exactly one review per account.
const platformReviewApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Public list + summary (average, total, per-star distribution).
    getPlatformReviews: builder.query({
      query: ({ page = 1, limit = 10 }: { page?: number; limit?: number } = {}) => ({
        url: `platform-reviews?page=${page}&limit=${limit}`,
        method: "GET",
        credentials: "include" as const,
      }),
      providesTags: ["PlatformReview"],
    }),

    // The signed-in user's own review, or `null` if they haven't left one.
    // Used to prefill the modal and decide create-vs-update.
    getMyPlatformReview: builder.query({
      query: () => ({
        url: "platform-reviews/me",
        method: "GET",
        credentials: "include" as const,
      }),
      providesTags: ["PlatformReview"],
    }),

    createPlatformReview: builder.mutation({
      query: ({ rating, comment }: { rating: number; comment?: string }) => ({
        url: "platform-reviews",
        method: "POST",
        body: { rating, comment },
        credentials: "include" as const,
      }),
      invalidatesTags: ["PlatformReview"],
    }),

    updateMyPlatformReview: builder.mutation({
      query: ({ rating, comment }: { rating: number; comment?: string }) => ({
        url: "platform-reviews/me",
        method: "PUT",
        body: { rating, comment },
        credentials: "include" as const,
      }),
      invalidatesTags: ["PlatformReview"],
    }),

    deleteMyPlatformReview: builder.mutation({
      query: () => ({
        url: "platform-reviews/me",
        method: "DELETE",
        credentials: "include" as const,
      }),
      invalidatesTags: ["PlatformReview"],
    }),
  }),
});

export const {
  useGetPlatformReviewsQuery,
  useGetMyPlatformReviewQuery,
  useCreatePlatformReviewMutation,
  useUpdateMyPlatformReviewMutation,
  useDeleteMyPlatformReviewMutation,
} = platformReviewApi;
