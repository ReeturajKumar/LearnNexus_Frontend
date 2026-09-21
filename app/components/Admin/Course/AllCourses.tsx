'use client'
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Box, Modal } from "@mui/material";
import { FiEdit, FiTrash2, FiSearch, FiPlus } from "react-icons/fi";
import {
  useDeleteCourseMutation,
  useGetAllCoursesQuery,
} from "@/redux/features/courses/coursesApi";
import Loader from "../../Loader/Loader";
import toast from "react-hot-toast";
import Link from "next/link";
import { useRouter } from "next/navigation";
import CreateCourse from "./CreateCourse";

const editCourseHref = (row: { id: string; title?: string; category?: string; tags?: string }) => {
  const query = new URLSearchParams({
    title: row.title || "",
    category: row.category || "",
    tags: row.tags || "",
  }).toString();
  return `/admin/edit-course/${row.id}?${query}`;
};

const AllCourses = () => {
  const router = useRouter();
  const { isLoading, data, refetch } = useGetAllCoursesQuery(
    {},
    { refetchOnMountOrArgChange: true }
  );
  const [open, setOpen] = useState(false);
  const [courseId, setCourseId] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [priceFilter, setPriceFilter] = useState("all");
  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [deleteCourse, { isSuccess, error }] = useDeleteCourseMutation({});

  const rawCourses = data?.courses || [];

  const filteredCourses = rawCourses.filter((course: any) => {
    if (priceFilter === "paid" && !course.price) return false;
    if (priceFilter === "free" && course.price) return false;
    if (searchTerm.trim() !== "") {
      const q = searchTerm.toLowerCase();
      const matchTitle = course.name?.toLowerCase().includes(q);
      const matchCategory = course.categories?.toLowerCase().includes(q);
      const matchId = course._id?.toLowerCase().includes(q);
      return matchTitle || matchCategory || matchId;
    }
    return true;
  });

  const totalCount = rawCourses.length;
  const paidCount = rawCourses.filter((c: any) => c.price).length;
  const freeCount = rawCourses.filter((c: any) => !c.price).length;

  const columns = [
    {
      field: "title",
      headerName: "Course",
      flex: 0.7,
      renderCell: (params: any) => (
        <span className="font-bold text-[#1c1b1b] text-xs truncate">{params.row.title}</span>
      ),
    },
    {
      field: "category",
      headerName: "Category",
      flex: 0.35,
      renderCell: (params: any) => (
        <span className="bg-[#8f9785] text-white text-[10px] font-extrabold leading-none px-2.5 py-[3px] rounded-full uppercase whitespace-nowrap">
          {params.row.category || "General"}
        </span>
      ),
    },
    {
      field: "level",
      headerName: "Level",
      flex: 0.3,
      renderCell: (params: any) => (
        <span className="text-xs text-[#1c1b1b] font-medium capitalize">{params.row.level || "N/A"}</span>
      ),
    },
    {
      field: "lessons",
      headerName: "Lessons",
      flex: 0.25,
      renderCell: (params: any) => (
        <span className="text-xs text-gray-600 font-semibold">{params.row.lessons}</span>
      ),
    },
    {
      field: "ratings",
      headerName: "Ratings",
      flex: 0.25,
      renderCell: (params: any) => (
        <span className="text-xs font-semibold text-gray-600">{params.row.ratings?.toFixed(1) ?? "0.0"}</span>
      ),
    },
    {
      field: "purchased",
      headerName: "Enrolled",
      flex: 0.3,
      renderCell: (params: any) => (
        <span className="text-[11px] font-extrabold text-gray-700">{params.row.purchased || 0}</span>
      ),
    },
    {
      field: "price",
      headerName: "Price",
      flex: 0.3,
      renderCell: (params: any) => (
        <span className="text-xs font-bold text-[#1c1b1b]">
          {params.row.price ? `₹${params.row.price.toLocaleString()}` : "Free"}
        </span>
      ),
    },
    {
      field: "revenue",
      headerName: "Revenue",
      flex: 0.35,
      renderCell: (params: any) => (
        <span className="text-xs font-bold text-[#6c7464]">₹{params.row.revenue.toLocaleString()}</span>
      ),
    },
    {
      field: "created_at",
      headerName: "Published On",
      flex: 0.4,
      renderCell: (params: any) => (
        <span className="text-xs text-gray-500 font-semibold">{params.row.created_at}</span>
      ),
    },
    {
      field: "actions",
      headerName: "Actions",
      flex: 0.3,
      sortable: false,
      renderCell: (params: any) => (
        <div className="flex items-center gap-1.5">
          <Link
            href={editCourseHref(params.row)}
            title="Edit Course"
            onClick={(e) => e.stopPropagation()}
            className="w-7 h-7 rounded-md bg-[#8f9785]/10 text-[#7a8271] hover:bg-[#8f9785]/20 flex items-center justify-center transition-colors"
          >
            <FiEdit size={14} />
          </Link>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setOpen(true);
              setCourseId(params.row.id);
            }}
            title="Delete Course"
            className="w-7 h-7 rounded-md bg-rose-50 text-rose-600 hover:bg-rose-100 flex items-center justify-center transition-colors cursor-pointer"
          >
            <FiTrash2 size={14} />
          </button>
        </div>
      ),
    },
  ];

  const rows = filteredCourses.map((course: any) => ({
    id: course._id,
    title: course.name,
    category: course.categories,
    tags: Array.isArray(course.tags) ? course.tags.join(", ") : course.tags || "",
    level: course.level,
    lessons: course.courseData?.length || 0,
    ratings: course.ratings,
    purchased: course.purchased,
    price: course.price,
    revenue: (course.purchased || 0) * (course.price || 0),
    created_at: course.createdAt
      ? new Date(course.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })
      : "—",
  }));

  useEffect(() => {
    if (isSuccess) {
      refetch();
      toast.success("Course deleted successfully");
      setOpen(false);
    }
    if (error && "data" in error) {
      const errorData = error as any;
      toast.error(errorData.data?.message || "Failed to delete course");
    }
  }, [isSuccess, error, refetch]);

  const handleDelete = () => {
    if (courseId) {
      deleteCourse(courseId);
    }
  };

  return (
    <div className="w-full p-3 sm:p-5 text-[#1c1b1b]">

      <div className="flex items-center justify-between gap-2.5 flex-wrap mb-3">
        <div className="relative w-full sm:w-72">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
          <input
            type="text"
            placeholder="Search title, category, or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-medium text-gray-800 placeholder-gray-400 focus:bg-white focus:border-[#8f9785] focus:outline-none transition"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              onClick={() => setPriceFilter("all")}
              className={`text-[11px] font-bold px-2.5 py-1 rounded-lg transition cursor-pointer ${
                priceFilter === "all"
                  ? "bg-[#8f9785] text-white shadow-2xs"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              All ({totalCount})
            </button>
            <button
              onClick={() => setPriceFilter("paid")}
              className={`text-[11px] font-bold px-2.5 py-1 rounded-lg transition cursor-pointer ${
                priceFilter === "paid"
                  ? "bg-[#8f9785] text-white shadow-2xs"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Paid ({paidCount})
            </button>
            <button
              onClick={() => setPriceFilter("free")}
              className={`text-[11px] font-bold px-2.5 py-1 rounded-lg transition cursor-pointer ${
                priceFilter === "free"
                  ? "bg-[#8f9785] text-white shadow-2xs"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Free ({freeCount})
            </button>
          </div>

          <button
            onClick={() => setOpenCreateModal(true)}
            className="flex items-center gap-1.5 bg-[#8f9785] hover:bg-[#7a8271] text-white text-xs font-bold px-3.5 py-2 rounded-lg shadow-sm transition-colors cursor-pointer"
          >
            <FiPlus size={15} />
            Create Course
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="py-20">
          <Loader />
        </div>
      ) : (
        <Box
          height="calc(100vh - 160px)"
          minHeight="450px"
          width="100%"
          sx={{
            "& .MuiDataGrid-root": {
              border: "none",
              outline: "none",
              fontFamily: "inherit",
              borderRadius: "12px",
              backgroundColor: "#ffffff",
            },
            "& .MuiDataGrid-columnHeaders": {
              backgroundColor: "#f8f9fa",
              borderBottom: "1px solid #e5e7eb",
              color: "#1c1b1b",
              fontSize: "11px",
              fontWeight: "700",
              textTransform: "uppercase",
              letterSpacing: "0.04em",
              minHeight: "38px !important",
              maxHeight: "38px !important",
              lineHeight: "38px !important",
            },
            "& .MuiDataGrid-columnHeaderTitle": {
              fontWeight: "700",
              color: "#4b5563",
            },
            "& .MuiDataGrid-sortIcon": {
              color: "#8f9785",
            },
            "& .MuiDataGrid-row": {
              color: "#1c1b1b",
              borderBottom: "1px solid #f3f4f6 !important",
              transition: "background-color 0.15s ease",
              cursor: "pointer",
              "&:hover": {
                backgroundColor: "rgba(143, 151, 133, 0.04) !important",
              },
              "&.Mui-selected": {
                backgroundColor: "transparent !important",
              },
            },
            "& .MuiDataGrid-cell": {
              borderBottom: "none",
              display: "flex",
              alignItems: "center",
              paddingY: "2px",
            },
            "& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within": {
              outline: "none !important",
            },
            "& .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within": {
              outline: "none !important",
            },
            "& .MuiDataGrid-virtualScroller": {
              backgroundColor: "#ffffff",
            },
            "& .MuiDataGrid-footerContainer": {
              color: "#4b5563",
              borderTop: "1px solid #e5e7eb",
              backgroundColor: "#f9fafb",
              minHeight: "44px !important",
            },
            "& .MuiTablePagination-root": {
              color: "#4b5563",
              fontSize: "11px",
            },
            "& .MuiTablePagination-selectIcon": {
              color: "#8f9785",
            },
          }}
        >
          <DataGrid
            checkboxSelection={false}
            disableRowSelectionOnClick
            disableColumnMenu
            hideFooterSelectedRowCount
            rows={rows}
            columns={columns}
            rowHeight={44}
            columnHeaderHeight={38}
            onRowClick={(params) => router.push(editCourseHref(params.row))}
          />
        </Box>
      )}

      {open && (
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          aria-labelledby="delete-course-modal"
        >
          <Box className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[92%] max-w-[420px] bg-white rounded-3xl shadow-2xl p-6 outline-none border border-gray-100 font-sans space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <FiTrash2 size={24} />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-lg font-extrabold text-[#1c1b1b]">
                Delete This Course?
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Are you sure you want to delete this course? This action is permanent and will remove all associated course data.
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <button
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer"
                onClick={() => setOpen(false)}
              >
                Cancel
              </button>
              <button
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-xs font-bold text-white shadow-sm transition cursor-pointer"
                onClick={handleDelete}
              >
                Delete Course
              </button>
            </div>
          </Box>
        </Modal>
      )}

      {openCreateModal && (
        <Modal
          open={openCreateModal}
          onClose={() => setOpenCreateModal(false)}
          aria-labelledby="create-course-modal"
        >
          <Box className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[94%] max-w-5xl h-[90vh] bg-white rounded-3xl shadow-2xl outline-none border border-gray-100/80 overflow-hidden flex flex-col">
            <CreateCourse
              onClose={() => setOpenCreateModal(false)}
              onSuccess={() => {
                setOpenCreateModal(false);
                refetch();
              }}
            />
          </Box>
        </Modal>
      )}
    </div>
  );
};

export default AllCourses;
