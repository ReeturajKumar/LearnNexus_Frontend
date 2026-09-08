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
      query: ({ name, bio, skills, phoneNumber }) => ({
        url: "update-user-info",
        method: "PUT",
        body: { name, bio, skills, phoneNumber },
        credentials: "include" as const,
      }),
      // Same optimistic-patch idea as above: name/bio/skills/phone show up
      // everywhere on the page immediately, before the server confirms.
      async onQueryStarted({ name, bio, skills, phoneNumber }, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          userApi.util.updateQueryData("getMe", undefined, (draft: any) => {
            if (!draft?.user) return;
            if (name !== undefined) draft.user.name = name;
            if (bio !== undefined) draft.user.bio = bio;
            if (skills !== undefined) draft.user.skills = skills;
            if (phoneNumber !== undefined) draft.user.phoneNumber = phoneNumber;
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
    // Learner-only: record the lesson just opened as "recently watched".
    // Fired every time a learner switches videos, so this stays live --
    // the cache is patched immediately (move-to-front, capped at 3) and
    // reconciled with the server's copy once the request resolves.
    updateRecentlyWatched: builder.mutation({
      query: (entry) => ({
        url: "update-recently-watched",
        method: "PUT",
        body: entry,
        credentials: "include" as const,
      }),
      async onQueryStarted(entry, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          userApi.util.updateQueryData("getMe", undefined, (draft: any) => {
            if (!draft?.user) return;
            const existing: any[] = draft.user.recentlyWatched || [];
            const withoutThis = existing.filter(
              (item) => !(item.courseId === entry.courseId && item.contentId === entry.contentId)
            );
            draft.user.recentlyWatched = [
              { ...entry, watchedAt: new Date().toISOString() },
              ...withoutThis,
            ].slice(0, 3);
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

    // ── Course Lists (Udemy-style "My Lists") ──
    // Custom groupings of a learner's enrolled courses. All three return
    // the full updated user; the cache is refreshed via `User` tag
    // invalidation, and the frequent add/remove-course action is also
    // patched optimistically so the checkbox flips instantly.
    createCourseList: builder.mutation({
      query: ({ name, courseId }: { name: string; courseId?: string }) => ({
        url: "create-course-list",
        method: "PUT",
        body: { name, courseId },
        credentials: "include" as const,
      }),
      invalidatesTags: ["User"],
    }),
    updateCourseList: builder.mutation({
      query: ({
        listId,
        name,
        addCourseId,
        removeCourseId,
      }: {
        listId: string;
        name?: string;
        addCourseId?: string;
        removeCourseId?: string;
      }) => ({
        url: "update-course-list",
        method: "PUT",
        body: { listId, name, addCourseId, removeCourseId },
        credentials: "include" as const,
      }),
      async onQueryStarted(
        { listId, name, addCourseId, removeCourseId },
        { dispatch, queryFulfilled }
      ) {
        const patchResult = dispatch(
          userApi.util.updateQueryData("getMe", undefined, (draft: any) => {
            const list = draft?.user?.courseLists?.find(
              (l: any) => l._id === listId
            );
            if (!list) return;
            if (name !== undefined) list.name = name;
            if (addCourseId && !list.courseIds.includes(addCourseId)) {
              list.courseIds.push(addCourseId);
            }
            if (removeCourseId) {
              list.courseIds = list.courseIds.filter(
                (id: string) => id !== removeCourseId
              );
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
    deleteCourseList: builder.mutation({
      query: (listId: string) => ({
        url: `delete-course-list/${listId}`,
        method: "DELETE",
        credentials: "include" as const,
      }),
      async onQueryStarted(listId, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          userApi.util.updateQueryData("getMe", undefined, (draft: any) => {
            if (!draft?.user?.courseLists) return;
            draft.user.courseLists = draft.user.courseLists.filter(
              (l: any) => l._id !== listId
            );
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

    // ── Wishlist ──
    // Toggles one course in/out of the current user's wishlist. Optimistic
    // patch so the heart on a CourseCard flips instantly everywhere it's
    // rendered (catalog, home, profile, lists) instead of waiting on the
    // round trip.
    toggleWishlist: builder.mutation({
      query: (courseId: string) => ({
        url: "toggle-wishlist",
        method: "PUT",
        body: { courseId },
        credentials: "include" as const,
      }),
      async onQueryStarted(courseId, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          userApi.util.updateQueryData("getMe", undefined, (draft: any) => {
            if (!draft?.user) return;
            const list: string[] = draft.user.wishlist || [];
            draft.user.wishlist = list.includes(courseId)
              ? list.filter((id) => id !== courseId)
              : [...list, courseId];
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

    // ── Archived Courses ──
    // Toggles one enrolled course in/out of the learner's "Archived"
    // bucket -- it disappears from All Courses without touching
    // enrollment. Optimistic patch, same pattern as toggleWishlist.
    toggleArchiveCourse: builder.mutation({
      query: (courseId: string) => ({
        url: "toggle-archive-course",
        method: "PUT",
        body: { courseId },
        credentials: "include" as const,
      }),
      async onQueryStarted(courseId, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          userApi.util.updateQueryData("getMe", undefined, (draft: any) => {
            if (!draft?.user) return;
            const list: string[] = draft.user.archivedCourses || [];
            draft.user.archivedCourses = list.includes(courseId)
              ? list.filter((id) => id !== courseId)
              : [...list, courseId];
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
      providesTags: ["User"],
    }),

    // Admin-only: reassign a user between learner / educator / admin.
    updateUserRole: builder.mutation({
      query: ({ id, role }) => ({
        url: "update-user-role",
        method: "PUT",
        body: { id, role },
        credentials: "include" as const,
      }),
      invalidatesTags: ["User"],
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

export const { useGetMeQuery, useUpdateAvatarMutation, useEditProfileMutation, useUpdateRecentlyWatchedMutation, useCreateCourseListMutation, useUpdateCourseListMutation, useDeleteCourseListMutation, useToggleWishlistMutation, useToggleArchiveCourseMutation, useGetAllUsersQuery, useUpdateUserRoleMutation, useDeleteUserMutation } = userApi;

// Exported so SocketProvider can patch the `getMe` cache directly when the
// backend pushes a live "profileUpdated" event (edits made from another
// tab/device), the same way the optimistic updates above do for local edits.
export { userApi };
