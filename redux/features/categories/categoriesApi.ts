import { apiSlice } from "../api/apiSlice";

const categoriesApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCategories: builder.query({
      query: () => ({
        url: "categories",
        method: "GET",
        credentials: "include" as const,
      }),
    }),

    createCategory: builder.mutation({
      query: (title: string) => ({
        url: "categories",
        method: "POST",
        body: { title },
        credentials: "include" as const,
      }),
    }),

    updateCategory: builder.mutation({
      query: ({ id, title }: { id: string; title: string }) => ({
        url: `categories/${id}`,
        method: "PUT",
        body: { title },
        credentials: "include" as const,
      }),
    }),

    deleteCategory: builder.mutation({
      query: (id: string) => ({
        url: `categories/${id}`,
        method: "DELETE",
        credentials: "include" as const,
      }),
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = categoriesApi;
