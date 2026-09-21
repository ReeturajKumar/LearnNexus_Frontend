/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client"
import DashboardHeader from '../../../app/components/Admin/DashBoadrdHeader'
import AdminSidebar from '@/app/components/Admin/Sidebar/AdminSidebar';
import React from 'react'
import Heading from '@/app/utils/Heading';
import OrdersAnalytics from '@/app/components/Admin/Analytics/OrdersAnalytics';

type Props = {}

const Page = (props: Props) => {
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
          <OrdersAnalytics />
        </div>
      </div>
    </div>
  )
}

export default Page