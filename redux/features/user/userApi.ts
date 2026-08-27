import { apiSlice } from "../api/apiSlice";

const userApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // The backend user record (Mongo doc: courses, role, avatar, etc.) for
    // whoever the Clerk session belongs to. Auto-created on first call if
    // this Clerk user has never hit the backend before.
    getMe: builder.query({
      query: () => ({
        url: "me",
        method: "GET",
        credentials: "include" as const,
      }),
      providesTags: ["User"],
    }),
    updateAvatar: builder.mutation({
      query: (avatar) => ({
        url: "update-user-avatar",
        method: "PUT",
        body: { avatar },
        credentials: "include" as const,
      }),
      invalidatesTags: ["User"],
    }),
    editProfile: builder.mutation({
      query: ({ name }) => ({
        url: "update-user-info",
        method: "PUT",
        body: { name },
        credentials: "include" as const,
      }),
      invalidatesTags: ["User"],
    }),
    getAllUsers: builder.query({
      query: () => ({
        url: "get-users",
        method: "GET",
        credentials: "include" as const,
      }),
    }),

    deleteUser: builder.mutation({
      query: (id) => ({
        url: `delete-user/${id}`,
        method: "DELETE",
        credentials: "include" as const,
      }),
    })
  }),
});

export const { useGetMeQuery, useUpdateAvatarMutation, useEditProfileMutation, useGetAllUsersQuery, useDeleteUserMutation } = userApi;
