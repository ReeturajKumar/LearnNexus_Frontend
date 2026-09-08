/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { FC, useEffect, useRef, useState } from "react";
import {
  FiMoreVertical,
  FiPlus,
  FiCheck,
  FiFolder,
  FiEdit2,
  FiTrash2,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiArchive,
  FiRotateCcw,
} from "react-icons/fi";
import toast from "react-hot-toast";
import CourseCard from "../Course/CourseCard";
import {
  useCreateCourseListMutation,
  useUpdateCourseListMutation,
  useDeleteCourseListMutation,
  useToggleArchiveCourseMutation,
} from "@/redux/features/user/userApi";

const NAME_MAX = 60;

type List = { _id: string; name: string; courseIds: string[]; createdAt?: string };

// ─────────────────────────────────────────────────────────────────────────
// CourseListMenu — the "⋯" control that sits on an enrolled course card
// (All Courses / Archived / My Lists). Hover the card to reveal it; click
// to open a popover for toggling the course in/out of existing lists,
// creating a new one, or archiving/restoring it. This is the ONLY place a
// list can be created. It lives inside the CourseCard <Link>, so every
// interactive element here stops the click from bubbling into navigation.
//
// `archived` is optional -- pass it (from the caller's own archivedCourses
// check) to show the archive/restore row; omit it on cards where
// archiving doesn't apply.
// ─────────────────────────────────────────────────────────────────────────
export const CourseListMenu: FC<{
  courseId: string;
  courseLists: List[];
  align?: "left" | "right";
  archived?: boolean;
}> = ({ courseId, courseLists, align = "right", archived }) => {
  const [open, setOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState("");
  const wrapRef = useRef<HTMLDivElement>(null);

  const [createCourseList, { isLoading: isCreating }] = useCreateCourseListMutation();
  const [updateCourseList] = useUpdateCourseListMutation();
  const [toggleArchiveCourse, { isLoading: isArchiving }] = useToggleArchiveCourseMutation();

  // Close on outside click / Escape.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      setCreating(false);
      setNewName("");
    }
  }, [open]);

  const stop = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const toggleInList = async (list: List) => {
    const inList = list.courseIds.includes(courseId);
    try {
      await updateCourseList({
        listId: list._id,
        ...(inList ? { removeCourseId: courseId } : { addCourseId: courseId }),
      }).unwrap();
      toast.success(inList ? `Removed from "${list.name}"` : `Added to "${list.name}"`);
    } catch (err: any) {
      toast.error(err?.data?.message || "Couldn't update list");
    }
  };

  const submitNewList = async () => {
    const name = newName.trim();
    if (!name) return;
    try {
      await createCourseList({ name, courseId }).unwrap();
      toast.success(`Created "${name}" and added this course`);
      setCreating(false);
      setNewName("");
      setOpen(false);
    } catch (err: any) {
      toast.error(err?.data?.message || "Couldn't create list");
    }
  };

  const handleToggleArchive = async () => {
    if (isArchiving) return;
    try {
      await toggleArchiveCourse(courseId).unwrap();
      toast.success(archived ? "Moved back to All Courses" : "Course archived");
      setOpen(false);
    } catch (err: any) {
      toast.error(err?.data?.message || "Couldn't update archive");
    }
  };

  return (
    <div ref={wrapRef} className="absolute top-2 right-2 z-20" onClick={stop}>
      <button
        type="button"
        aria-label="Add this course to a list"
        title="Add to list"
        onClick={(e) => {
          stop(e);
          setOpen((o) => !o);
        }}
        className={`flex items-center justify-center w-8 h-8 rounded-full bg-white/95 backdrop-blur-sm border border-gray-200 shadow-sm text-gray-600 hover:text-black hover:border-brand-sage/40 transition-all ${open
          ? "opacity-100"
          : "opacity-0 group-hover/card:opacity-100 focus-visible:opacity-100"
          }`}
      >
        <FiMoreVertical size={15} />
      </button>

      {open && (
        <div
          className={`absolute mt-1.5 w-60 bg-white rounded-xl border border-gray-200 shadow-xl overflow-hidden ${align === "right" ? "right-0" : "left-0"
            }`}
        >
          <div className="px-3 py-2 border-b border-gray-100">
            <p className="text-[11px] font-bold text-gray-700 uppercase tracking-wider">
              Add to list
            </p>
          </div>

          <div className="max-h-52 overflow-y-auto py-1">
            {courseLists.length === 0 ? (
              <p className="px-3 py-2 text-[11px] text-gray-400">
                No lists yet — create one below.
              </p>
            ) : (
              courseLists.map((list) => {
                const inList = list.courseIds.includes(courseId);
                return (
                  <button
                    key={list._id}
                    type="button"
                    onClick={(e) => {
                      stop(e);
                      toggleInList(list);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-1.5 text-left hover:bg-gray-50 transition-colors"
                  >
                    <span
                      className={`flex items-center justify-center w-4 h-4 rounded border flex-shrink-0 ${inList
                        ? "bg-brand-sage border-brand-sage text-white"
                        : "border-gray-300"
                        }`}
                    >
                      {inList && <FiCheck size={11} />}
                    </span>
                    <span className="text-xs font-medium text-gray-800 truncate">
                      {list.name}
                    </span>
                    <span className="ml-auto text-[10px] text-gray-400">
                      {list.courseIds.length}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          <div className="border-t border-gray-100 p-1.5">
            {creating ? (
              <div className="flex items-center gap-1.5">
                <input
                  autoFocus
                  value={newName}
                  maxLength={NAME_MAX}
                  onChange={(e) => setNewName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      submitNewList();
                    }
                  }}
                  placeholder="List name"
                  className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-gray-200 text-xs font-medium text-black focus:outline-none focus:border-brand-sage"
                />
                <button
                  type="button"
                  disabled={isCreating || !newName.trim()}
                  onClick={(e) => {
                    stop(e);
                    submitNewList();
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-[#8f9785] hover:bg-[#7a8271] text-white text-xs font-bold disabled:opacity-50"
                >
                  Add
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={(e) => {
                  stop(e);
                  setCreating(true);
                }}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-brand-sage hover:bg-brand-sage/10 transition-colors"
              >
                <FiPlus size={14} />
                <span className="text-xs font-bold">Create new list</span>
              </button>
            )}
          </div>

          {/* Archive / Restore -- only rendered when the caller passes
              `archived`, i.e. on cards where archiving actually applies. */}
          {archived !== undefined && (
            <div className="border-t border-gray-100 p-1.5">
              <button
                type="button"
                disabled={isArchiving}
                onClick={(e) => {
                  stop(e);
                  handleToggleArchive();
                }}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-black transition-colors disabled:opacity-50"
              >
                {archived ? <FiRotateCcw size={14} /> : <FiArchive size={14} />}
                <span className="text-xs font-bold">
                  {archived ? "Restore to All Courses" : "Archive course"}
                </span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────
// CourseListsPanel — the "My Lists" dashboard tab. It shows ONLY the
// list cards (not courses). Click a card to drill into that list and see
// its courses. Lists can be renamed / deleted here, but NOT created --
// creation lives solely on the All Courses page (CourseListMenu).
// ─────────────────────────────────────────────────────────────────────────
export const CourseListsPanel: FC<{
  user: any;
  courses: any[];
  onOpenAllCourses: () => void;
}> = ({ user, courses, onOpenAllCourses }) => {
  const lists: List[] = user?.courseLists || [];
  const [openId, setOpenId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const [updateCourseList] = useUpdateCourseListMutation();
  const [deleteCourseList] = useDeleteCourseListMutation();

  // The drilled-into list may vanish (deleted here or from another tab) --
  // fall back to the card grid.
  useEffect(() => {
    if (openId && !lists.some((l) => l._id === openId)) setOpenId(null);
  }, [openId, lists]);

  const coursesInList = (list: List) => {
    const ids = new Set(list.courseIds);
    return courses.filter((c: any) => ids.has(c._id));
  };

  const archivedIds: string[] = user?.archivedCourses || [];

  const handleRename = async (list: List) => {
    const name = editName.trim();
    if (!name || name === list.name) {
      setEditingId(null);
      return;
    }
    try {
      await updateCourseList({ listId: list._id, name }).unwrap();
      toast.success("List renamed");
      setEditingId(null);
    } catch (err: any) {
      toast.error(err?.data?.message || "Couldn't rename list");
    }
  };

  const handleDelete = async (list: List) => {
    if (!window.confirm(`Delete the list "${list.name}"? Your courses stay enrolled.`)) {
      return;
    }
    try {
      await deleteCourseList(list._id).unwrap();
      toast.success(`Deleted "${list.name}"`);
    } catch (err: any) {
      toast.error(err?.data?.message || "Couldn't delete list");
    }
  };

  const openList = lists.find((l) => l._id === openId) || null;

  // ── Drill-in: a single list's courses ──────────────────────────────
  if (openList) {
    const inList = coursesInList(openList);
    return (
      <div className="w-full">
        <button
          type="button"
          onClick={() => setOpenId(null)}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-sage hover:text-[#7a8271] transition-colors mb-4"
        >
          <FiChevronLeft size={16} />
          All lists
        </button>

        <div className="mb-3">
          <h1 className="text-xl sm:text-2xl font-black text-black tracking-tight flex items-center gap-2">
            <FiFolder size={20} className="text-brand-sage" />
            {openList.name}
          </h1>
          <p className="text-gray-400 text-xs mt-0.5 font-medium">
            {inList.length} course{inList.length !== 1 ? "s" : ""}
          </p>
        </div>

        {inList.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {inList.map((item: any) => (
              <div key={item._id} className="relative group/card">
                <CourseCard item={item} isProfile={true} />
                <CourseListMenu
                  courseId={item._id}
                  courseLists={lists}
                  archived={archivedIds.includes(item._id)}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mb-3">
              <FiFolder size={22} className="text-gray-400" />
            </div>
            <h3 className="text-base font-bold text-black mb-1">
              &quot;{openList.name}&quot; is empty
            </h3>
            <p className="text-gray-500 text-sm max-w-xs">
              Add courses from{" "}
              <button
                type="button"
                onClick={onOpenAllCourses}
                className="font-semibold text-brand-sage hover:underline"
              >
                All Courses
              </button>{" "}
              — open a course&apos;s ⋯ menu and pick this list.
            </p>
          </div>
        )}
      </div>
    );
  }

  // ── Default: grid of list cards only ──────────────────────────────
  return (
    <div className="w-full">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
          My Lists
        </h1>
        <p className="text-gray-500 text-sm mt-1 font-medium">
          Organize and access your courses faster!
          <button
            type="button"
            onClick={onOpenAllCourses}
            className="font-semibold text-brand-sage hover:underline ml-2"
          >
            All Courses
          </button>
        </p>
      </div>

      {lists.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 rounded-full bg-brand-sage/10 text-brand-sage flex items-center justify-center mb-4">
            <FiFolder size={26} />
          </div>
          <h3 className="text-lg font-bold text-black mb-2">No lists yet</h3>
          <p className="text-gray-500 text-sm max-w-xs mb-5">
            Go to All Courses, open any course&apos;s ⋯ menu, and choose
            &quot;Create new list&quot;.
          </p>
          <button
            type="button"
            onClick={onOpenAllCourses}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8f9785] hover:bg-[#7a8271] text-white font-bold text-sm transition-all"
          >
            Go to All Courses
            <FiChevronRight size={15} />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {lists.map((list) => {
            const count = coursesInList(list).length;
            const isEditing = editingId === list._id;
            return (
              <div
                key={list._id}
                className="group/listcard relative bg-white border border-gray-200 rounded-2xl p-4 hover:border-brand-sage/40 hover:shadow-md transition-all"
              >
                {isEditing ? (
                  <div className="flex items-center gap-1.5">
                    <input
                      autoFocus
                      value={editName}
                      maxLength={NAME_MAX}
                      onChange={(e) => setEditName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleRename(list);
                        if (e.key === "Escape") setEditingId(null);
                      }}
                      className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-gray-200 text-sm font-semibold text-black focus:outline-none focus:border-brand-sage"
                    />
                    <button
                      type="button"
                      onClick={() => handleRename(list)}
                      aria-label="Save name"
                      className="text-brand-sage hover:text-[#7a8271] p-1"
                    >
                      <FiCheck size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      aria-label="Cancel rename"
                      className="text-gray-400 hover:text-black p-1"
                    >
                      <FiX size={15} />
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="absolute top-3 right-3 flex items-center gap-1 opacity-0 group-hover/listcard:opacity-100 focus-within:opacity-100 transition-opacity">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(list._id);
                          setEditName(list.name);
                        }}
                        aria-label={`Rename ${list.name}`}
                        className="p-1 rounded-lg text-gray-400 hover:text-black hover:bg-gray-100"
                      >
                        <FiEdit2 size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(list)}
                        aria-label={`Delete ${list.name}`}
                        className="p-1 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50"
                      >
                        <FiTrash2 size={13} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setOpenId(list._id)}
                      className="w-full text-left"
                    >
                      <div className="flex items-center gap-3 mb-3 pr-12">
                        <div className="w-10 h-10 rounded-xl bg-brand-sage/10 text-brand-sage flex items-center justify-center flex-shrink-0">
                          <FiFolder size={18} />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-black truncate">
                            {list.name}
                          </h3>
                          <p className="text-[11px] text-gray-400 font-semibold uppercase tracking-wider">
                            {count} course{count !== 1 ? "s" : ""}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-sage">
                        View courses
                        <FiChevronRight size={13} />
                      </span>
                    </button>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
