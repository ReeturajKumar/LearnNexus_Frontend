/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Box, Modal } from "@mui/material";
import { FiSearch, FiTrash2, FiMail } from "react-icons/fi";
import Loader from "@/app/components/Loader/Loader";
import { useDeleteUserMutation, useGetAllUsersQuery, useUpdateUserRoleMutation } from "@/redux/features/user/userApi";
import { useGetAllCoursesQuery } from "@/redux/features/courses/coursesApi";
import toast from "react-hot-toast";

const ROLE_OPTIONS = ["learner", "educator", "admin"];

const AllEducators = () => {
  const { isLoading, data, refetch } = useGetAllUsersQuery({}, { refetchOnMountOrArgChange: true });
  const { data: courseData } = useGetAllCoursesQuery({});
  const [open, setOpen] = useState(false);
  const [educatorIdToDelete, setEducatorIdToDelete] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const [deleteUser, { isSuccess, error }] = useDeleteUserMutation({});
  const [updateUserRole, { isSuccess: isRoleUpdateSuccess, error: roleUpdateError }] = useUpdateUserRoleMutation();

  const rawUsers = data?.users || [];
  const courses = courseData?.courses || [];

  const educators = rawUsers.filter((user: any) => user.role === "educator");

  const filteredEducators = educators.filter((user: any) => {
    if (searchTerm.trim() === "") return true;
    const q = searchTerm.toLowerCase();
    const matchName = user.name?.toLowerCase().includes(q);
    const matchEmail = user.email?.toLowerCase().includes(q);
    const matchId = user._id?.toLowerCase().includes(q);
    return matchName || matchEmail || matchId;
  });

  const columns = [
    {
      field: "name",
      headerName: "Name",
      flex: 0.45,
      renderCell: (params: any) => (
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-[#8f9785]/20 text-[#7a8271] font-extrabold text-[10px] flex items-center justify-center shrink-0 uppercase">
            {params.row.name ? params.row.name.charAt(0) : "U"}
          </div>
          <span className="font-bold text-[#1c1b1b] text-xs truncate">{params.row.name}</span>
        </div>
      ),
    },
    {
      field: "email",
      headerName: "Email",
      flex: 0.55,
      renderCell: (params: any) => (
        <span className="text-xs text-gray-600 font-medium truncate">{params.row.email}</span>
      ),
    },
    {
      field: "phone",
      headerName: "Phone",
      flex: 0.3,
      renderCell: (params: any) => (
        <span className="text-xs text-gray-600 font-medium truncate">{params.row.phone}</span>
      ),
    },
    {
      field: "coursesCreated",
      headerName: "Courses",
      flex: 0.25,
      renderCell: (params: any) => (
        <span className="text-[11px] font-extrabold text-gray-700">{params.row.coursesCreated}</span>
      ),
    },
    {
      field: "totalStudents",
      headerName: "Students",
      flex: 0.25,
      renderCell: (params: any) => (
        <span className="text-[11px] font-extrabold text-gray-700">{params.row.totalStudents.toLocaleString()}</span>
      ),
    },
    {
      field: "avgRating",
      headerName: "Avg Rating",
      flex: 0.25,
      renderCell: (params: any) => (
        <span className="text-xs font-semibold text-gray-600">{params.row.avgRating}</span>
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
      field: "role",
      headerName: "Role",
      flex: 0.3,
      renderCell: (params: any) => (
        <select
          value={params.row.role}
          onChange={(e) => updateUserRole({ id: params.row.id, role: e.target.value })}
          className="text-[11px] font-extrabold px-2 py-0.5 rounded-md border outline-none cursor-pointer transition-all bg-amber-50 text-amber-700 border-amber-200 hover:border-amber-400"
        >
          {ROLE_OPTIONS.map((role) => (
            <option key={role} value={role} className="text-gray-900 bg-white font-semibold">
              {role.charAt(0).toUpperCase() + role.slice(1)}
            </option>
          ))}
        </select>
      ),
    },
    {
      field: "created_at",
      headerName: "Member Since",
      flex: 0.35,
      renderCell: (params: any) => (
        <span className="text-xs text-gray-500 font-semibold">{params.row.created_at}</span>
      ),
    },
    {
      field: "actions",
      headerName: "Actions",
      flex: 0.25,
      sortable: false,
      renderCell: (params: any) => (
        <div className="flex items-center gap-1.5">
          <a
            href={`mailto:${params.row.email}`}
            title="Send Email"
            className="w-7 h-7 rounded-md bg-[#8f9785]/10 text-[#7a8271] hover:bg-[#8f9785]/20 flex items-center justify-center transition-colors"
          >
            <FiMail size={14} />
          </a>
          <button
            onClick={() => {
              setOpen(true);
              setEducatorIdToDelete(params.row.id);
            }}
            title="Delete Educator"
            className="w-7 h-7 rounded-md bg-rose-50 text-rose-600 hover:bg-rose-100 flex items-center justify-center transition-colors cursor-pointer"
          >
            <FiTrash2 size={14} />
          </button>
        </div>
      ),
    },
  ];

  const rows = filteredEducators.map((user: any) => {
    const theirCourses = courses.filter((c: any) => String(c.instructor) === String(user._id));
    const totalStudents = theirCourses.reduce((sum: number, c: any) => sum + (c.purchased || 0), 0);
    const revenue = theirCourses.reduce((sum: number, c: any) => sum + (c.purchased || 0) * (c.price || 0), 0);
    const avgRating =
      theirCourses.length > 0
        ? (theirCourses.reduce((sum: number, c: any) => sum + (c.ratings || 0), 0) / theirCourses.length).toFixed(1)
        : "0.0";

    return {
      id: user._id,
      name: user.name || "Unnamed User",
      email: user.email || "—",
      phone: user.phoneNumber || "—",
      role: user.role || "educator",
      coursesCreated: theirCourses.length,
      totalStudents,
      avgRating,
      revenue,
      created_at: user.createdAt
        ? new Date(user.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })
        : "—",
    };
  });

  const totalEducators = educators.length;
  const totalCoursesByEducators = courses.filter((c: any) =>
    educators.some((e: any) => String(e._id) === String(c.instructor))
  ).length;
  const totalRevenueByEducators = rows.reduce((sum: number, r: any) => sum + r.revenue, 0);

  useEffect(() => {
    if (isSuccess) {
      refetch();
      toast.success("Educator deleted successfully");
      setOpen(false);
    }
    if (error && "data" in error) {
      const errorData = error as any;
      toast.error(errorData.data?.message || "Failed to delete educator");
    }
  }, [isSuccess, error, refetch]);

  useEffect(() => {
    if (isRoleUpdateSuccess) {
      refetch();
      toast.success("Role updated successfully");
    }
    if (roleUpdateError && "data" in roleUpdateError) {
      const errorData = roleUpdateError as any;
      toast.error(errorData.data?.message || "Failed to update role");
    }
  }, [isRoleUpdateSuccess, roleUpdateError, refetch]);

  const handleDelete = () => {
    if (educatorIdToDelete) {
      deleteUser(educatorIdToDelete);
    }
  };

  return (
    <div className="w-full p-3 sm:p-5 text-[#1c1b1b]">

      <div className="flex items-center justify-between gap-2.5 flex-wrap mb-3">
        <div className="relative w-full sm:w-72">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
          <input
            type="text"
            placeholder="Search name, email, or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-medium text-gray-800 placeholder-gray-400 focus:bg-white focus:border-[#8f9785] focus:outline-none transition"
          />
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#8f9785] text-white shadow-2xs">
            {totalEducators} Educators
          </span>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-gray-100 text-gray-600">
            {totalCoursesByEducators} Courses
          </span>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-gray-100 text-gray-600">
            ₹{totalRevenueByEducators.toLocaleString()} Revenue
          </span>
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
      )}

      {open && (
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          aria-labelledby="delete-educator-modal"
        >
          <Box className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[92%] max-w-[420px] bg-white rounded-3xl shadow-2xl p-6 outline-none border border-gray-100 font-sans space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <FiTrash2 size={24} />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-lg font-extrabold text-[#1c1b1b]">
                Delete Educator Account?
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Are you sure you want to delete this educator? This action is permanent and will remove all associated user data.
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
                Delete Account
              </button>
            </div>
          </Box>
        </Modal>
      )}

    </div>
  );
};

export default AllEducators;
