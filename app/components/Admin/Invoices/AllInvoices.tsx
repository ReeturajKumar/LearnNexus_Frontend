/* eslint-disable @typescript-eslint/no-explicit-any */
import { useGetAllCoursesQuery } from '@/redux/features/courses/coursesApi'
import { Box } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import React, { useEffect, useState } from 'react'
import Loader from '../../Loader/Loader'
import { FiSearch, FiMail } from 'react-icons/fi'
import { useGetOrderQuery } from '@/redux/features/orders/ordersApi'
import { useGetAllUsersQuery } from '@/redux/features/user/userApi'

type Props = {
  isDashboard?: boolean
}

const AllInvoices = ({ isDashboard }: Props) => {
  const { isLoading, data } = useGetOrderQuery({});
  const { data: userData } = useGetAllUsersQuery({});
  const { data: courseData } = useGetAllCoursesQuery({});

  const [searchTerm, setSearchTerm] = useState("");
  const [priceFilter, setPriceFilter] = useState("all");

  const [orderData, setOrderData] = useState<any>([]);

  useEffect(() => {
    if (data?.order && userData?.users && courseData?.courses) {
      const temp = data.order.map((item: any) => {
        const user = userData.users.find((user: any) => user._id === item.userId);
        const course = courseData.courses.find((course: any) => course._id === item.courseId);
        return {
          ...item,
          userName: user?.name || "Unknown",
          userEmail: user?.email || "N/A",
          title: course?.name || "N/A",
          price: course?.price ?? 0,
        };
      });
      setOrderData(temp);
    } else {
      setOrderData([]);
    }
  }, [data, userData, courseData]);

  const filteredOrders = orderData.filter((item: any) => {
    if (priceFilter === "paid" && !item.price) return false;
    if (priceFilter === "free" && item.price) return false;
    if (searchTerm.trim() !== "") {
      const q = searchTerm.toLowerCase();
      const matchName = item.userName?.toLowerCase().includes(q);
      const matchEmail = item.userEmail?.toLowerCase().includes(q);
      const matchTitle = item.title?.toLowerCase().includes(q);
      const matchId = item._id?.toLowerCase().includes(q);
      return matchName || matchEmail || matchTitle || matchId;
    }
    return true;
  });

  const totalCount = orderData.length;
  const paidCount = orderData.filter((item: any) => item.price).length;
  const freeCount = orderData.filter((item: any) => !item.price).length;

  const columns: any = [
    {
      field: "id",
      headerName: "Order ID",
      flex: isDashboard ? 0.4 : 0.35,
      renderCell: (params: any) => (
        <span className="text-[11px] font-extrabold text-gray-500 uppercase truncate">
          #{String(params.row.id).slice(-6)}
        </span>
      ),
    },
    {
      field: "userName",
      headerName: "Name",
      flex: isDashboard ? 0.6 : 0.5,
      renderCell: (params: any) => (
        <span className="font-bold text-[#1c1b1b] text-xs truncate">{params.row.userName}</span>
      ),
    },
    ...(isDashboard
      ? []
      : [
          {
            field: "userEmail",
            headerName: "Email",
            flex: 1,
            renderCell: (params: any) => (
              <span className="text-xs text-gray-600 font-medium truncate">{params.row.userEmail}</span>
            ),
          },
          {
            field: "title",
            headerName: "Course",
            flex: 1,
            renderCell: (params: any) => (
              <span className="text-xs text-[#1c1b1b] font-medium truncate">{params.row.title}</span>
            ),
          },
        ]),
    {
      field: "price",
      headerName: "Amount",
      flex: 0.35,
      renderCell: (params: any) => (
        <span className="text-xs font-bold text-[#1c1b1b]">
          {params.row.price ? `₹${params.row.price.toLocaleString()}` : "Free"}
        </span>
      ),
    },
    {
      field: "created_at",
      headerName: "Date",
      flex: 0.45,
      renderCell: (params: any) => (
        <span className="text-xs text-gray-500 font-semibold">{params.row.created_at}</span>
      ),
    },
    ...(isDashboard
      ? []
      : [
          {
            field: "actions",
            headerName: "Actions",
            flex: 0.3,
            sortable: false,
            renderCell: (params: any) => (
              <a
                href={`mailto:${params.row.userEmail}`}
                title="Send Email"
                className="w-7 h-7 rounded-md bg-[#8f9785]/10 text-[#7a8271] hover:bg-[#8f9785]/20 flex items-center justify-center transition-colors"
              >
                <FiMail size={14} />
              </a>
            ),
          },
        ]),
  ];

  const rows = filteredOrders.map((item: any) => ({
    id: item._id,
    userName: item.userName,
    userEmail: item.userEmail,
    title: item.title,
    price: item.price,
    created_at: item.createdAt
      ? new Date(item.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })
      : "—",
  }));

  return (
    <div className={!isDashboard ? "w-full p-3 sm:p-5 text-[#1c1b1b]" : "w-full"}>

      {!isDashboard && (
        <div className="flex items-center justify-between gap-2.5 flex-wrap mb-3">
          <div className="relative w-full sm:w-72">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
            <input
              type="text"
              placeholder="Search name, email, course, or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-medium text-gray-800 placeholder-gray-400 focus:bg-white focus:border-[#8f9785] focus:outline-none transition"
            />
          </div>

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
        </div>
      )}

      {isLoading ? (
        <div className="py-20">
          <Loader />
        </div>
      ) : (
        <Box
          height={isDashboard ? "320px" : "calc(100vh - 160px)"}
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
      )}
    </div>
  );
};

export default AllInvoices;
