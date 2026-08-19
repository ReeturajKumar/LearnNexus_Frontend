/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { useGetAllCoursesQuery } from '@/redux/features/courses/coursesApi'
import { Box } from '@mui/material'
import { DataGrid,GridToolbar } from '@mui/x-data-grid'
import React, { useEffect, useState } from 'react'
import Loader from '../../Loader/Loader'
import { format } from 'timeago.js'
import { AiOutlineMail } from 'react-icons/ai'
import { useGetOrderQuery } from '@/redux/features/orders/ordersApi'
import { useGetAllUsersQuery } from '@/redux/features/user/userApi'




type Props = {
  isDashboard?:boolean
}

const AllInvoices = ({isDashboard}: Props) => {
  const {isLoading,data} = useGetOrderQuery({});
  const {data:userData} = useGetAllUsersQuery({});
  const {data:courseData} = useGetAllCoursesQuery({});

  const [orderData,setOrderData] = useState<any>([]);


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
          price: course?.price ? `$${course.price}` : "N/A",
        };
      });
      setOrderData(temp);
    } else {
      setOrderData([]); // Ensure orderData is always an array
    }
  }, [data, userData, courseData]);
  
  

  const columns : any = [
    {field: "id", headerName: "ID", flex: 0.5},
    {field: "userName", headerName: "Name", flex: isDashboard ? 0.6 : 0.5},
    ...(isDashboard ? [] 
      : 
      [
        {field: "userEmail", headerName: "Email", flex: 1},
        {field: "title", headerName: "Course Title", flex: 1},
    ]),
    {field: "price", headerName: "Price", flex: 0.4},
    ...(isDashboard 
      ? [{field: "created_at", headerName: "Created At", flex: 0.5},
      ]
      : [
        {
      field: "",
      headerName: "Email",
      flex: 0.5,
      renderCell: (params: any) => {
        return (
         <div className="flex pt-4">
                     <a href={`mailto:${params.row.email}`}>
                       <AiOutlineMail className="text-white" size={20} />
                     </a>
                   </div>
        );
      },
    }
  ]),
  ];



  const rows : any = [
    {
      id: "123456789",
      userName: "John Doe",
      userEmail: "2CtX5@example.com",
      title: "React",
      price: "$100",
      created_at: "1 day ago",
    }           
  ]


  const rows2 = orderData.map((item: any) => ({
    id: item._id,
    userName: item.userName,
    userEmail: item.userEmail,
    title: item.title,
    price: item.price,
    created_at: format(item.createdAt),
  }));


  console.log("Orders:", data);
console.log("Users:", userData);
console.log("Courses:", courseData);
console.log("Processed Rows:", rows2);

  
  
  
  return (
    <div className={!isDashboard ? "mt-[80px]" : "mt-[0px]"}>
      {
        isLoading ? (
          <Loader/>
        ) : (
          <Box m={isDashboard ? "0" : "40px"}>
            <Box
            m="40px 0 0 0" height={isDashboard ? "300px" : "calc(100vh - 200px)"}
            width="100%"
            overflow={"hidden"}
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
                borderBottom: "1px solid #fff!important",
              },
              "& .MuiTablePagination-root": {
                color: "#fff",
              },
              "& .MuiDataGrid-cell": {
                borderBottom: "none!important",
            },
            "& .MuiDataGrid-columnHeaders": {
              backgroundColor: "#3e4396",
              borderBottom: "none",
              color: "#000",
            },
            "& .MuiDataGrid-virtualScroller": {
              backgroundColor: "#1F2A40",
            },
            "& .MuiDataGrid-footerContainer": {
              backgroundColor: "#3e4396",
              borderTop: "none",
              color: "#fff",
            },
            "& .MuiCheckbox-root": {
              color: "#b7ebde !important",
            },
            "& .MuiDataGrid-toolbarContainer .MuiButton-text": {
              color: `#fff !important`,
            },
            }}
            >
           <DataGrid
  checkboxSelection={isDashboard ? false : true}
  rows={rows2}
  columns={columns}
  slots={isDashboard ? {} : { toolbar: GridToolbar }}
/>

          </Box>
          </Box>
        )
      }
    </div>
  )
}

export default AllInvoices