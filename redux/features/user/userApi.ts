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
      // Patch the cached `getMe` result with the just-picked image right
      // away, so every component reading it (profile card, sidebar avatar,
      // header) updates the instant the crop is confirmed instead of
      // waiting on the Cloudinary round trip. `invalidatesTags` still
      // refetches afterwards to reconcile with the real hosted URL.
      async onQueryStarted(avatar, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          userApi.util.updateQueryData("getMe", undefined, (draft: any) => {
            if (draft?.user) {
              draft.user.avatar = { ...draft.user.avatar, url: avatar };
            }
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
      invalidatesTags: ["User"],
    }),
    editProfile: builder.mutation({
      query: ({ name, bio, skills }) => ({
        url: "update-user-info",
        method: "PUT",
        body: { name, bio, skills },
        credentials: "include" as const,
      }),
      // Same optimistic-patch idea as above: name/bio/skills show up
      // everywhere on the page immediately, before the server confirms.
      async onQueryStarted({ name, bio, skills }, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          userApi.util.updateQueryData("getMe", undefined, (draft: any) => {
            if (!draft?.user) return;
            if (name !== undefined) draft.user.name = name;
            if (bio !== undefined) draft.user.bio = bio;
            if (skills !== undefined) draft.user.skills = skills;
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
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

// Exported so SocketProvider can patch the `getMe` cache directly when the
// backend pushes a live "profileUpdated" event (edits made from another
// tab/device), the same way the optimistic updates above do for local edits.
export { userApi };
