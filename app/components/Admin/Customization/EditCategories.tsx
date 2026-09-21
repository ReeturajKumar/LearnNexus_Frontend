/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} from "@/redux/features/categories/categoriesApi";
import { useGetAllCoursesQuery } from "@/redux/features/courses/coursesApi";
import React, { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Box, Modal } from "@mui/material";
import Loader from "../../Loader/Loader";
import { FiTrash2, FiPlus, FiEdit, FiSearch } from "react-icons/fi";
import toast from "react-hot-toast";

const EditCategories = () => {
  const { data, isLoading, refetch } = useGetCategoriesQuery({});
  const { data: courseData } = useGetAllCoursesQuery({});

  const [createCategory, { isLoading: isCreating }] = useCreateCategoryMutation();
  const [updateCategory, { isLoading: isUpdating }] = useUpdateCategoryMutation();
  const [deleteCategoryMutation, { isLoading: isDeleting }] = useDeleteCategoryMutation();
  const isSaving = isCreating || isUpdating || isDeleting;

  const [openAddModal, setOpenAddModal] = useState(false);
  const [newCategoryTitle, setNewCategoryTitle] = useState("");
  const [editingCategoryId, setEditingCategoryId] = useState<any>(null);
  const [editCategoryTitle, setEditCategoryTitle] = useState("");
  const [deleteCategoryId, setDeleteCategoryId] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const categories = data?.categories || [];
  const courses = courseData?.courses || [];

  const handleCategoryDelete = async () => {
    try {
      await deleteCategoryMutation(deleteCategoryId).unwrap();
      toast.success("Category deleted successfully");
      refetch();
      setDeleteCategoryId(null);
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to delete category");
    }
  };

  const handleCreateCategory = async () => {
    const title = newCategoryTitle.trim();
    if (!title) {
      toast.error("Category title cannot be empty");
      return;
    }
    const isDuplicate = categories.some((c: any) => c.title?.toLowerCase() === title.toLowerCase());
    if (isDuplicate) {
      toast.error("This category already exists");
      return;
    }
    try {
      await createCategory(title).unwrap();
      toast.success("Category created successfully");
      refetch();
      setOpenAddModal(false);
      setNewCategoryTitle("");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to create category");
    }
  };

  const handleUpdateCategory = async () => {
    const title = editCategoryTitle.trim();
    if (!title) {
      toast.error("Category title cannot be empty");
      return;
    }
    const isDuplicate = categories.some(
      (c: any) => c._id !== editingCategoryId && c.title?.toLowerCase() === title.toLowerCase()
    );
    if (isDuplicate) {
      toast.error("This category already exists");
      return;
    }
    try {
      await updateCategory({ id: editingCategoryId, title }).unwrap();
      toast.success("Category updated successfully");
      refetch();
      setEditingCategoryId(null);
      setEditCategoryTitle("");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to update category");
    }
  };

  const columns = [
    {
      field: "title",
      headerName: "Category",
      flex: 0.5,
      renderCell: (params: any) => (
        <span className="font-bold text-[#1c1b1b] text-xs truncate">{params.row.title}</span>
      ),
    },
    {
      field: "courseCount",
      headerName: "Courses",
      flex: 0.25,
      renderCell: (params: any) => (
        <span className="text-[11px] font-extrabold text-gray-700">
          {params.row.courseCount} {params.row.courseCount === 1 ? "Course" : "Courses"}
        </span>
      ),
    },
    {
      field: "enrolled",
      headerName: "Enrolled",
      flex: 0.25,
      renderCell: (params: any) => (
        <span className="text-xs text-gray-600 font-semibold">{params.row.enrolled.toLocaleString()}</span>
      ),
    },
    {
      field: "revenue",
      headerName: "Revenue",
      flex: 0.3,
      renderCell: (params: any) => (
        <span className="text-xs font-bold text-[#6c7464]">₹{params.row.revenue.toLocaleString()}</span>
      ),
    },
    {
      field: "actions",
      headerName: "Actions",
      flex: 0.25,
      sortable: false,
      renderCell: (params: any) => (
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => {
              setEditingCategoryId(params.row.id);
              setEditCategoryTitle(params.row.title);
            }}
            title="Edit Category"
            className="w-7 h-7 rounded-md bg-[#8f9785]/10 text-[#7a8271] hover:bg-[#8f9785]/20 flex items-center justify-center transition-colors cursor-pointer"
          >
            <FiEdit size={14} />
          </button>
          <button
            onClick={() => setDeleteCategoryId(params.row.id)}
            title="Delete Category"
            className="w-7 h-7 rounded-md bg-rose-50 text-rose-600 hover:bg-rose-100 flex items-center justify-center transition-colors cursor-pointer"
          >
            <FiTrash2 size={14} />
          </button>
        </div>
      ),
    },
  ];

  const rows = categories
    .filter((item: any) =>
      searchTerm.trim() === "" ? true : item.title?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .map((item: any) => {
      const matchingCourses = courses.filter(
        (c: any) => c.categories?.toLowerCase() === item.title?.toLowerCase()
      );
      return {
        id: item._id,
        title: item.title,
        courseCount: matchingCourses.length,
        enrolled: matchingCourses.reduce((sum: number, c: any) => sum + (c.purchased || 0), 0),
        revenue: matchingCourses.reduce((sum: number, c: any) => sum + (c.purchased || 0) * (c.price || 0), 0),
      };
    });

  return (
    <div className="w-full p-3 sm:p-5 text-[#1c1b1b]">
      {isLoading ? (
        <div className="py-20">
          <Loader />
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between gap-2.5 flex-wrap mb-3">
            <div className="relative w-full sm:w-72">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
              <input
                type="text"
                placeholder="Search category..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-medium text-gray-800 placeholder-gray-400 focus:bg-white focus:border-[#8f9785] focus:outline-none transition"
              />
            </div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                onClick={() => setOpenAddModal(true)}
                className="flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-lg bg-[#8f9785] text-white hover:bg-[#7a8271] transition cursor-pointer"
              >
                <FiPlus size={14} /> Add Category
              </button>
            </div>
          </div>

          <Box
            height="calc(100vh - 200px)"
            minHeight="350px"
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
            />
          </Box>
        </>
      )}

      {openAddModal && (
        <Modal
          open={openAddModal}
          onClose={() => setOpenAddModal(false)}
          aria-labelledby="add-category-modal"
        >
          <Box className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[92%] max-w-[420px] bg-white rounded-3xl shadow-2xl p-6 outline-none border border-gray-100 font-sans space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#8f9785]/10 text-[#7a8271] flex items-center justify-center mx-auto">
              <FiPlus size={24} />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-lg font-extrabold text-[#1c1b1b]">
                Create New Category
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Give this category a name. It will be available for courses right away.
              </p>
            </div>
            <input
              autoFocus
              value={newCategoryTitle}
              onChange={(e) => setNewCategoryTitle(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCreateCategory()}
              placeholder="e.g. Web Development"
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-800 placeholder-gray-400 focus:bg-white focus:border-[#8f9785] focus:outline-none transition"
            />
            <div className="flex items-center gap-3 pt-2">
              <button
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer"
                onClick={() => {
                  setOpenAddModal(false);
                  setNewCategoryTitle("");
                }}
              >
                Cancel
              </button>
              <button
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold text-white shadow-sm transition ${
                  isSaving ? "bg-gray-300 cursor-not-allowed" : "bg-[#8f9785] hover:bg-[#7a8271] cursor-pointer"
                }`}
                onClick={handleCreateCategory}
                disabled={isSaving}
              >
                Create Category
              </button>
            </div>
          </Box>
        </Modal>
      )}

      {editingCategoryId && (
        <Modal
          open={!!editingCategoryId}
          onClose={() => setEditingCategoryId(null)}
          aria-labelledby="edit-category-modal"
        >
          <Box className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[92%] max-w-[420px] bg-white rounded-3xl shadow-2xl p-6 outline-none border border-gray-100 font-sans space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#8f9785]/10 text-[#7a8271] flex items-center justify-center mx-auto">
              <FiEdit size={24} />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-lg font-extrabold text-[#1c1b1b]">
                Rename Category
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Update the category name. Courses tagged with it will reflect the change.
              </p>
            </div>
            <input
              autoFocus
              value={editCategoryTitle}
              onChange={(e) => setEditCategoryTitle(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleUpdateCategory()}
              placeholder="e.g. Web Development"
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-800 placeholder-gray-400 focus:bg-white focus:border-[#8f9785] focus:outline-none transition"
            />
            <div className="flex items-center gap-3 pt-2">
              <button
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer"
                onClick={() => setEditingCategoryId(null)}
              >
                Cancel
              </button>
              <button
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold text-white shadow-sm transition ${
                  isSaving ? "bg-gray-300 cursor-not-allowed" : "bg-[#8f9785] hover:bg-[#7a8271] cursor-pointer"
                }`}
                onClick={handleUpdateCategory}
                disabled={isSaving}
              >
                Save Changes
              </button>
            </div>
          </Box>
        </Modal>
      )}

      {deleteCategoryId && (
        <Modal
          open={!!deleteCategoryId}
          onClose={() => setDeleteCategoryId(null)}
          aria-labelledby="delete-category-modal"
        >
          <Box className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[92%] max-w-[420px] bg-white rounded-3xl shadow-2xl p-6 outline-none border border-gray-100 font-sans space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <FiTrash2 size={24} />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-lg font-extrabold text-[#1c1b1b]">
                Delete This Category?
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Are you sure you want to delete this category? This action is permanent.
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <button
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer"
                onClick={() => setDeleteCategoryId(null)}
              >
                Cancel
              </button>
              <button
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold text-white shadow-sm transition ${
                  isSaving ? "bg-gray-300 cursor-not-allowed" : "bg-rose-600 hover:bg-rose-700 cursor-pointer"
                }`}
                onClick={handleCategoryDelete}
                disabled={isSaving}
              >
                Delete Category
              </button>
            </div>
          </Box>
        </Modal>
      )}
    </div>
  );
};

export default EditCategories;
