/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client"
import React from 'react'
import Heading from '../utils/Heading'
import AdminSidebar from '../components/Admin/Sidebar/AdminSidebar'
import AdminDashboard from '../components/Admin/AdminDashboard'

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
          <AdminDashboard isDashboard={true} />
        </div>
      </div>
    </div>
  )
}

export default page