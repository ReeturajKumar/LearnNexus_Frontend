/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { FC, useMemo } from "react";
import { HiOutlineBookOpen, HiOutlineShoppingBag } from "react-icons/hi2";
import { PiUsersFourLight } from "react-icons/pi";
import { TbCurrencyRupee } from "react-icons/tb";
import { useGetAllCoursesQuery } from "@/redux/features/courses/coursesApi";
import { useGetAllUsersQuery } from "@/redux/features/user/userApi";
import { useGetOrderQuery } from "@/redux/features/orders/ordersApi";

type StatCardProps = {
  label: string;
  value: string;
  icon: React.ReactNode;
  loading: boolean;
};

const StatCard: FC<StatCardProps> = ({ label, value, icon, loading }) => (
  <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-brand-sage/30 transition-all duration-200 flex items-center gap-4">
    <div className="w-11 h-11 shrink-0 rounded-xl bg-brand-sage/10 text-brand-sage flex items-center justify-center text-[22px]">
      {icon}
    </div>
    <div className="min-w-0">
      {loading ? (
        <div className="h-6 w-16 rounded bg-gray-100 animate-pulse mb-1" />
      ) : (
        <p className="text-2xl font-bold text-[#1c1b1b] leading-tight truncate">
          {value}
        </p>
      )}
      <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mt-0.5">
        {label}
      </p>
    </div>
  </div>
);

const StatsCards = () => {
  const { data: courseData, isLoading: coursesLoading } = useGetAllCoursesQuery({});
  const { data: userData, isLoading: usersLoading } = useGetAllUsersQuery({});
  const { data: orderData, isLoading: ordersLoading } = useGetOrderQuery({});

  const stats = useMemo(() => {
    const courses: any[] = courseData?.courses || [];
    const users: any[] = userData?.users || [];
    const orders: any[] = orderData?.order || [];

    const totalLearners = users.filter((u) => u.role === "learner").length;

    const totalRevenue = orders.reduce((sum, order) => {
      const course = courses.find((c) => c._id === order.courseId);
      return sum + (course?.price || 0);
    }, 0);

    return {
      totalCourses: courses.length,
      totalLearners,
      totalEnrollments: orders.length,
      totalRevenue,
    };
  }, [courseData, userData, orderData]);

  const isLoading = coursesLoading || usersLoading || ordersLoading;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Total Courses"
        value={stats.totalCourses.toString()}
        icon={<HiOutlineBookOpen />}
        loading={isLoading}
      />
      <StatCard
        label="Total Learners"
        value={stats.totalLearners.toLocaleString()}
        icon={<PiUsersFourLight />}
        loading={isLoading}
      />
      <StatCard
        label="Total Enrollments"
        value={stats.totalEnrollments.toLocaleString()}
        icon={<HiOutlineShoppingBag />}
        loading={isLoading}
      />
      <StatCard
        label="Total Revenue"
        value={stats.totalRevenue.toLocaleString("en-IN")}
        icon={<TbCurrencyRupee />}
        loading={isLoading}
      />
    </div>
  );
};

export default StatsCards;
