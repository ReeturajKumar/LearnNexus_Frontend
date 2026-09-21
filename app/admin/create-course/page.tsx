/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-empty-object-type */
"use client"
import DashboardHeader from '../../../app/components/Admin/DashBoadrdHeader'
import AdminSidebar from '@/app/components/Admin/Sidebar/AdminSidebar';
import CreateCourse from '../../components/Admin/Course/CreateCourse'

import React from 'react'
import Heading from '@/app/utils/Heading';

type Props = {}

const page = (props: Props) => {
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
          <CreateCourse />
        </div>
      </div>
    </div>
  )
}

export default page