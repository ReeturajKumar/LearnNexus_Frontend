/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */

import React, { FC, useEffect, useMemo, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Box, Button, Modal } from "@mui/material";
import { AiOutlineDelete, AiOutlineMail } from "react-icons/ai";
import { format } from "timeago.js";
import Loader from "@/app/components/Loader/Loader";
import { useDeleteUserMutation, useGetAllUsersQuery, useUpdateUserRoleMutation } from "@/redux/features/user/userApi";
import { styles } from "@/app/styless/style";
import toast from "react-hot-toast";

type Props = {
  isTeam: boolean;
};

const ROLE_OPTIONS = ["learner", "educator", "admin"];

const AllUsers: FC<Props> = ({ isTeam }) => {
  const { isLoading, data,refetch } = useGetAllUsersQuery({});
    const [open, setOpen] = useState(false);
    const [usereId, setUsereId] = useState("");
    const [deleteUser,{isSuccess,error}] = useDeleteUserMutation({});
    const [updateUserRole, { isSuccess: isRoleUpdateSuccess, error: roleUpdateError }] = useUpdateUserRoleMutation();

  const columns = [
    { field: "id", headerName: "ID", flex: 0.5 },
    { field: "name", headerName: "Name", flex: 0.2 },
    { field: "email", headerName: "Email", flex: 0.5 },
    {
      field: "role",
      headerName: "Role",
      flex: 0.25,
      renderCell: (params: any) => (
        <select
          value={params.row.role}
          onChange={(e) => updateUserRole({ id: params.row.id, role: e.target.value })}
          className="bg-transparent text-white text-sm capitalize border border-white/20 rounded px-1 py-1 cursor-pointer outline-none"
        >
          {ROLE_OPTIONS.map((role) => (
            <option key={role} value={role} className="text-black">
              {role}
            </option>
          ))}
        </select>
      ),
    },
    { field: "courses", headerName: "Purchased Courses", flex: 0.4 },
    { field: "created_at", headerName: "Joined At", flex: 0.5 },
    {
      field: "",
      headerName: "Delete",
      flex: 0.2,
      renderCell: (params: any) => {
        return (
          <>
            <Button
            onClick={() => {
              setOpen(!open);
              setUsereId(params.row.id);
            }}
            >
              <AiOutlineDelete
                className="text-white"
                size={20}
              />
            </Button>
          </>
        );
      },
    },
    {
      field: "  ",
      headerName: "Email",
      flex: 0.2,
      renderCell: (params: any) => {
        return (
          <div className="flex pt-4">
            <a href={`mailto:${params.row.email}`}>
              <AiOutlineMail className="text-white" size={20} />
            </a>
          </div>
        );
      },
    },
  ];

  const rows: any = [];

  if (isTeam) {
    // "Team" = staff, i.e. everyone above a learner.
    const newData = data?.users?.filter((user: any) => user.role === "admin" || user.role === "educator");
    newData?.map((user: any) => {
      rows.push({
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        courses: user.courses.length,
        created_at: format(user.createdAt),
      });
    });
  } else {
    data?.users?.map((user: any) => {
      rows.push({
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        courses: user.courses.length,
        created_at: format(user.createdAt),
      });
    });
  }


  useEffect(() => {
    if (isSuccess) {
      refetch();
      toast.success("User Deleted Successfully");
      setOpen(false);
    }
    if(error){
      if("data" in error){
        const errorData = error as any;
        toast.error(errorData.data.message);
      }
    }
  }, [isSuccess, error, refetch]);

  useEffect(() => {
    if (isRoleUpdateSuccess) {
      refetch();
      toast.success("Role updated successfully");
    }
    if (roleUpdateError) {
      if ("data" in roleUpdateError) {
        const errorData = roleUpdateError as any;
        toast.error(errorData.data.message);
      }
    }
  }, [isRoleUpdateSuccess, roleUpdateError, refetch]);

  const handleDelete = () => {
    const id = usereId;
    deleteUser(id);
  };

  return (
    <div className="mt-[100px]">
      {isLoading ? (
        <Loader />
      ) : (
        <Box m="20px">
          <Box
            m="40px 0 0 0"
            height="calc(100vh - 200px)"
            width="100%"
            sx={{
              "& .MuiDataGrid-root": {
                border: "none",
                outline: "none",
              },
              "& .css-pqjvzy-MuiSvgIcon-root-MuiSelect-icon": {
                color: "#fff",
              },
              "& .MuiDataGrid-sortIcon": {
                color: "#fff",
              },
              "& .MuiDataGrid-row": {
                color: "#fff",
                borderBottom: "1px solid #ffffff30 !important",
              },
              "& .MuiTablePagination-root": {
                color: "#fff",
              },
              "& .MuiDataGrid-cell": {
                borderBottom: "none",
              },
              "& .name-column--cell": {
                color: "#fff",
              },
              "&. MuiDataGrid-columnHeaders": {
                backgroundColor: "#3e4396",
                borderBottom: "none",
                color: "#fff",
              },
              "& .MuiDataGrid-virtualScroller": {
                backgroundColor: "#1F2A40",
              },
              "& .MuiDataGrid-footerContainer": {
                color: "#fff",
                borderTop: "none",
                backgroundColor: "#3e4396",
              },
              "& .MuiCheckbox-root": {
                color: `#b7ebde !important`,
              },
              "& .MuiDataGrid-toolbarContainer .MuiButton-text": {
                color: `#fff !important`,
              },
            }}
          >
            <DataGrid checkboxSelection rows={rows} columns={columns} />
          </Box>
          {open && (
            <Modal
              open={open}
              onClose={() => setOpen(!open)}
              aria-labelledby="modal-modal-title"
              aria-describedby="modal-modal-description"
            >
              <Box className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[450px] bg-slate-900 rounded-[8px] shadow p-4 outline-none">
                <h1 className={`${styles.title}`}>
                  Are you sure you want to delete this user?
                </h1>
                <div className="flex items-center justify-between w-full">
                  <div
                    className={`${styles.button} !w-[120px] !h-[40px] !text-[16px]`}
                    onClick={() => setOpen(!open)}
                  >
                    Cancel
                  </div>
                  <div
                    className={`${styles.button} !w-[120px] !h-[40px] !text-[16px] bg-[#FF0000]`}
                    onClick={handleDelete}
                  >
                    Delete
                  </div>
                </div>
              </Box>
            </Modal>
          )}
        </Box>
      )}
    </div>
  );
};

export default AllUsers;
