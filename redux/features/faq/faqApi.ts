import { apiSlice } from "../api/apiSlice";

const faqApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getFaqs: builder.query({
      query: () => ({
        url: "faqs",
        method: "GET",
        credentials: "include" as const,
      }),
    }),

    createFaq: builder.mutation({
      query: ({ question, answer }: { question: string; answer: string }) => ({
        url: "faqs",
        method: "POST",
        body: { question, answer },
        credentials: "include" as const,
      }),
    }),

    updateFaq: builder.mutation({
      query: ({ id, question, answer }: { id: string; question: string; answer: string }) => ({
        url: `faqs/${id}`,
        method: "PUT",
        body: { question, answer },
        credentials: "include" as const,
      }),
    }),

    deleteFaq: builder.mutation({
      query: (id: string) => ({
        url: `faqs/${id}`,
        method: "DELETE",
        credentials: "include" as const,
      }),
    }),
  }),
});

export const {
  useGetFaqsQuery,
  useCreateFaqMutation,
  useUpdateFaqMutation,
  useDeleteFaqMutation,
} = faqApi;
