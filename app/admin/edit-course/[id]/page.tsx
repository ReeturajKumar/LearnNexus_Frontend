/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import DashboardHeader from "@/app/components/Admin/DashBoadrdHeader";
import AdminSidebar from "@/app/components/Admin/Sidebar/AdminSidebar";
import EditCourse from "@/app/components/Admin/Course/EditCourse";
import React, { use } from "react";
import Heading from "@/app/utils/Heading";

const Page = ({ params }: any) => {
  const { id } = use(params) as { id: string };

  return (
    <div>
      <Heading
        title="LearnNexus - Admin"
        description="LearnNexus is a platform that provides a wide range of courses and resources for learning and self-improvement."
        keywords="Programming,MERN,Redux,React,Nextjs,Machine learning,Data science"
      />
      <div className="flex min-h-screen bg-white">
        <AdminSidebar />
        <div className="flex-1 min-w-0 flex flex-col">
          <DashboardHeader />
          <EditCourse id={id} />
        </div>
      </div>
    </div>
  );
};

export default Page;
