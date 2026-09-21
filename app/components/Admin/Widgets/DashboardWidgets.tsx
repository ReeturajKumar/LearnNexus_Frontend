/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { FC, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FiPlus,
  FiArrowRight,
  FiArrowUpRight,
  FiVideo,
  FiCheckCircle,
  FiBarChart2,
  FiBookOpen,
  FiUsers,
  FiUserCheck,
  FiDollarSign,
  FiLayers,
  FiStar,
  FiGrid,
  FiList
} from "react-icons/fi";
import { TbCurrencyRupee } from "react-icons/tb";
import { format } from "timeago.js";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { useGetAllCoursesQuery } from "@/redux/features/courses/coursesApi";
import { useGetAllUsersQuery } from "@/redux/features/user/userApi";
import { useGetOrderQuery } from "@/redux/features/orders/ordersApi";
import {
  useGetCoursesAnalyticsQuery,
  useGetUsersAnalyticsQuery,
  useGetOrderAnalyticsQuery,
} from "@/redux/features/analytics/analyticsApi";
import businessImg from "../../../../public/assets/Business.png";
import UserAnalytics from "../Analytics/UserAnalytics";
import OrdersAnalytics from "../Analytics/OrdersAnalytics";
import AllInvoices from "../Invoices/AllInvoices";

type Props = {
  open: boolean;
};

const ANALYTICS_RANGE_OPTIONS = [
  { value: "this_week", label: "This Week" },
  { value: "this_month", label: "This Month" },
  { value: "last_3_months", label: "Last 3 Months" },
  { value: "last_6_months", label: "Last 6 Months" },
  { value: "last_year", label: "Last Year" },
  { value: "last_3_years", label: "Last 3 Years" },
  { value: "last_5_years", label: "Last 5 Years" },
];

const DashboardWidgets: FC<Props> = ({ open }) => {
  const [courseAnalyticsRange, setCourseAnalyticsRange] = useState("last_year");
  const [userAnalyticsRange, setUserAnalyticsRange] = useState("last_year");
  const [orderAnalyticsRange, setOrderAnalyticsRange] = useState("last_year");

  const { data: courseData } = useGetAllCoursesQuery({});
  const { data: userData } = useGetAllUsersQuery({});
  const { data: orderData } = useGetOrderQuery({});
  const { data: coursesAnalyticsData } = useGetCoursesAnalyticsQuery(courseAnalyticsRange);
  const {
    data: usersAnalyticsData,
    isLoading: usersAnalyticsLoading,
    isError: usersAnalyticsError,
  } = useGetUsersAnalyticsQuery(userAnalyticsRange);
  const {
    data: ordersAnalyticsData,
    isLoading: ordersAnalyticsLoading,
    isError: ordersAnalyticsError,
  } = useGetOrderAnalyticsQuery(orderAnalyticsRange);

  const courses = courseData?.courses || [];
  const users = userData?.users || [];
  const orders = orderData?.order || [];

  const courseAnalyticsList = Array.isArray(coursesAnalyticsData?.courses) && coursesAnalyticsData.courses.length > 0
    ? coursesAnalyticsData.courses.map((item: any) => ({
      name: item?.name ? item.name.split(" ")[0] : "",
      count: item?.count || 0,
    }))
    : [
      { name: "Jul", count: 2 },
      { name: "Aug", count: 3 },
      { name: "Sep", count: 5 },
      { name: "Oct", count: 4 },
      { name: "Nov", count: 6 },
      { name: "Dec", count: 8 },
    ];

  const userAnalyticsList = Array.isArray(usersAnalyticsData?.users)
    ? usersAnalyticsData.users.map((item: any) => ({
      name: item?.name ? item.name.split(" ")[0] : "",
      count: item?.count || 0,
    }))
    : [];
  const hasUserAnalyticsData = userAnalyticsList.some((item: any) => item.count > 0);

  const orderAnalyticsList = Array.isArray(ordersAnalyticsData?.orders)
    ? ordersAnalyticsData.orders.map((item: any) => ({
      name: item?.name ? item.name.split(" ")[0] : "",
      count: item?.count || 0,
    }))
    : [];
  const hasOrderAnalyticsData = orderAnalyticsList.some((item: any) => item.count > 0);

  // Dynamic stat computations
  const totalLearners = users.filter((u: any) => u.role === "learner").length;
  const totalEducators = users.filter((u: any) => u.role === "educator" || u.role === "admin").length;
  const totalUsers = users.length;
  const totalRevenue = orders.reduce((sum: number, order: any) => {
    const course = courses.find((c: any) => c._id === order.courseId);
    return sum + (course?.price || 0);
  }, 0);

  // orders already arrive sorted newest-first from the API, so the first 5
  // are the 5 most recently enrolled -- just resolve user/course by id.
  const recentEnrollments = orders.slice(0, 5).map((order: any) => ({
    order,
    user: users.find((u: any) => u._id === order.userId),
    course: courses.find((c: any) => c._id === order.courseId),
  }));

  return (
    <div className="w-full p-2 sm:p-4 lg:p-5 pt-1 sm:pt-2 space-y-4 sm:space-y-5 text-[#1c1b1b] min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

        {/* LEFT MAIN COLUMN (7 cols on lg) */}
        <div className="lg:col-span-7 space-y-5">

          {/* 1. TOP HERO BANNER */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#8f9785] via-[#858d7c] to-[#717869] text-white p-4 sm:p-5 py-8 sm:py-10 shadow-sm w-full">
            {/* Background Geometric Vector Circles */}
            <div className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-white/10 blur-xl pointer-events-none" />
            <div className="absolute right-32 -top-12 w-48 h-48 rounded-full bg-white/10 blur-lg pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-[1fr_auto] items-start gap-4">
              <div className="space-y-0.5 -mt-3 sm:-mt-5">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
                  Master {courses.length > 0 ? `${courses.length}` : "12"}+ In-Demand Skills That Get You Hired Faster
                </h1>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                  Real-world projects, expert mentorship, and career-ready content — built to move you forward faster.
                </p>
                <div className="pt-0.5">
                  <Link
                    href="/courses"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#7a8271] bg-white hover:bg-gray-100 shadow-md px-3.5 py-1.5 rounded-xl transition-all duration-200"
                  >
                    Go Premium <FiArrowUpRight size={14} />
                  </Link>
                </div>
              </div>

              {/* Business Illustration Image on Right End */}
              <div className="shrink-0 relative w-52 sm:w-64 md:w-72 h-32 sm:h-36 flex items-center justify-end">
                <Image
                  src={businessImg}
                  alt="Business Illustration"
                  fill
                  priority
                  className="object-contain object-right drop-shadow-md scale-[1.3] sm:scale-[1.4] md:scale-[1.5] transform origin-right pointer-events-none"
                />
              </div>
            </div>
          </div>

          {/* 2. FEATURED COURSES TABLE CARD */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#1c1b1b]">Top-Performing Courses</h2>
                <p className="text-[11px] font-semibold text-gray-400">Your best courses, ranked by enrollment</p>
              </div>
              <Link href="/admin/courses" className="text-xs font-bold text-gray-400 hover:text-black flex items-center gap-1 transition">
                View all <FiArrowRight size={13} />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full table-fixed text-left text-xs text-gray-500 border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 text-[11px] uppercase tracking-wider text-gray-400 font-bold">
                    <th className="pb-3 pr-2 font-bold w-[34%]">Course</th>
                    <th className="pb-3 px-2 font-bold w-[16%]">Level</th>
                    <th className="pb-3 px-2 font-bold w-[16%]">Lessons</th>
                    <th className="pb-3 px-2 font-bold w-[18%]">Category</th>
                    <th className="pb-3 pl-0.5 pr-2 font-bold text-right w-[16%]">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 font-semibold">
                  {courses.length > 0 ? (
                    [...courses]
                      .sort((a: any, b: any) => (b.purchased || 0) - (a.purchased || 0))
                      .slice(0, 5)
                      .map((course: any, idx: number) => (
                        <tr key={course._id || idx} className="hover:bg-gray-50/80 transition">
                          <td className="py-2 pr-2">
                            <p className="text-[11px] font-bold text-[#1c1b1b] truncate">{course.name}</p>
                          </td>
                          <td className="py-2 px-2 text-[#1c1b1b] capitalize truncate">{course.level || "N/A"}</td>
                          <td className="py-2 px-2 text-[#1c1b1b] whitespace-nowrap">{course.courseData?.length || 0} lessons</td>
                          <td className="py-2 px-2">
                            <span className="bg-[#8f9785] text-white text-[10px] font-extrabold px-2.5 py-1 rounded-lg uppercase whitespace-nowrap">
                              {course.categories || "General"}
                            </span>
                          </td>
                          <td className="py-2 pl-0.5 pr-2 text-right text-[#1c1b1b] whitespace-nowrap">
                            ₹{(course.price ?? 0).toLocaleString()}
                          </td>
                        </tr>
                      ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-gray-400 font-semibold">
                        No courses published yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* 3. RECENTLY ENROLLED USERS TABLE CARD */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#1c1b1b]">Recently Enrolled Users</h2>
                <p className="text-[11px] font-semibold text-gray-400">The 5 most recent course enrollments</p>
              </div>
              <Link href="/admin/orders" className="text-xs font-bold text-gray-400 hover:text-black flex items-center gap-1 transition">
                View all <FiArrowRight size={13} />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full table-fixed text-left text-xs text-gray-500 border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 text-[11px] uppercase tracking-wider text-gray-400 font-bold">
                    <th className="pb-3 pr-2 font-bold w-[20%]">User</th>
                    <th className="pb-3 px-2 font-bold w-[26%]">Email</th>
                    <th className="pb-3 px-2 font-bold w-[24%]">Course</th>
                    <th className="pb-3 px-2 font-bold w-[15%]">Enrolled</th>
                    <th className="pb-3 pl-0.5 pr-2 font-bold text-right w-[15%]">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 font-semibold">
                  {recentEnrollments.length > 0 ? (
                    recentEnrollments.map(({ order, user, course }: any, idx: number) => (
                      <tr key={order._id || idx} className="hover:bg-gray-50/80 transition">
                        <td className="py-2 pr-2 text-[#1c1b1b] truncate">{user?.name || "Unknown user"}</td>
                        <td className="py-2 px-2 text-[#1c1b1b] truncate">{user?.email || "—"}</td>
                        <td className="py-2 px-2 text-[#1c1b1b] truncate">{course?.name || "Deleted course"}</td>
                        <td className="py-2 px-2 text-[#1c1b1b] whitespace-nowrap">{format(order.createdAt)}</td>
                        <td className="py-2 pl-0.5 pr-2 text-right text-[#1c1b1b] whitespace-nowrap">
                          ₹{(course?.price ?? 0).toLocaleString()}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-gray-400 font-semibold">
                        No enrollments yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* 4. RECENT ORDERS TABLE CARD */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#1c1b1b]">Recent Orders</h2>
                <p className="text-[11px] font-semibold text-gray-400">The 5 most recent orders placed</p>
              </div>
              <Link href="/admin/orders" className="text-xs font-bold text-gray-400 hover:text-black flex items-center gap-1 transition">
                View all <FiArrowRight size={13} />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full table-fixed text-left text-xs text-gray-500 border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 text-[11px] uppercase tracking-wider text-gray-400 font-bold">
                    <th className="pb-3 pr-2 font-bold w-[20%]">Order ID</th>
                    <th className="pb-3 px-2 font-bold w-[28%]">Course</th>
                    <th className="pb-3 px-2 font-bold w-[17%]">Status</th>
                    <th className="pb-3 px-2 font-bold w-[20%]">Date</th>
                    <th className="pb-3 pl-0.5 pr-2 font-bold text-right w-[15%]">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 font-semibold">
                  {recentEnrollments.length > 0 ? (
                    recentEnrollments.map(({ order, course }: any, idx: number) => (
                      <tr key={order._id || idx} className="hover:bg-gray-50/80 transition">
                        <td className="py-2 pr-2 text-[#1c1b1b] truncate">#{String(order._id).slice(-6).toUpperCase()}</td>
                        <td className="py-2 px-2 text-[#1c1b1b] truncate">{course?.name || "Deleted course"}</td>
                        <td className="py-2 px-2">
                          <span className="bg-[#8f9785] text-white text-[10px] font-extrabold px-2.5 py-1 rounded-lg uppercase whitespace-nowrap">
                            {!course?.price ? "Free" : order.payment_info?.status || "Completed"}
                          </span>
                        </td>
                        <td className="py-2 px-2 text-[#1c1b1b] whitespace-nowrap">{format(order.createdAt)}</td>
                        <td className="py-2 pl-0.5 pr-2 text-right text-[#1c1b1b] whitespace-nowrap">
                          ₹{(course?.price ?? 0).toLocaleString()}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-gray-400 font-semibold">
                        No orders yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* RIGHT SIDEBAR COLUMN (5 cols on lg) */}
        <div className="lg:col-span-5 space-y-5">

          {/* 1. DYNAMIC STATS CARDS GRID (3 Columns x 2 Rows = 6 Cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {/* Card 1: Courses */}
            <div className="bg-white p-3 sm:p-3.5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-2.5 hover:border-gray-200 transition min-w-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#8f9785] text-white flex items-center justify-center shrink-0 shadow-xs">
                <FiBookOpen size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] sm:text-[11px] font-semibold text-gray-500 leading-tight truncate">Courses Published</p>
                <p className="text-lg sm:text-xl font-extrabold text-[#1c1b1b] mt-0.5 leading-none">{courses.length}</p>
              </div>
            </div>

            {/* Card 2: Learners */}
            <div className="bg-white p-3 sm:p-3.5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-2.5 hover:border-gray-200 transition min-w-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#8f9785] text-white flex items-center justify-center shrink-0 shadow-xs">
                <FiUsers size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] sm:text-[11px] font-semibold text-gray-500 leading-tight truncate">Active Students</p>
                <p className="text-lg sm:text-xl font-extrabold text-[#1c1b1b] mt-0.5 leading-none">{totalLearners.toLocaleString()}</p>
              </div>
            </div>

            {/* Card 3: Orders */}
            <div className="bg-white p-3 sm:p-3.5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-2.5 hover:border-gray-200 transition min-w-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#8f9785] text-white flex items-center justify-center shrink-0 shadow-xs">
                <FiLayers size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] sm:text-[11px] font-semibold text-gray-500 leading-tight truncate">Total Orders</p>
                <p className="text-lg sm:text-xl font-extrabold text-[#1c1b1b] mt-0.5 leading-none">{orders.length}</p>
              </div>
            </div>

            {/* Card 4: Revenue */}
            <div className="bg-white p-3 sm:p-3.5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-2.5 hover:border-gray-200 transition min-w-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#8f9785] text-white flex items-center justify-center shrink-0 shadow-xs">
                <TbCurrencyRupee size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] sm:text-[11px] font-semibold text-gray-500 leading-tight truncate">Total Revenue</p>
                <p className="text-base sm:text-lg font-extrabold text-[#1c1b1b] mt-0.5 leading-none truncate">{totalRevenue.toLocaleString()}</p>
              </div>
            </div>

            {/* Card 5: Total Users */}
            <div className="bg-white p-3 sm:p-3.5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-2.5 hover:border-gray-200 transition min-w-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#8f9785] text-white flex items-center justify-center shrink-0 shadow-xs">
                <FiUsers size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] sm:text-[11px] font-semibold text-gray-500 leading-tight truncate">Total Users</p>
                <p className="text-lg sm:text-xl font-extrabold text-[#1c1b1b] mt-0.5 leading-none">{totalUsers.toLocaleString()}</p>
              </div>
            </div>

            {/* Card 6: Total Educators */}
            <div className="bg-white p-3 sm:p-3.5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-2.5 hover:border-gray-200 transition min-w-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#8f9785] text-white flex items-center justify-center shrink-0 shadow-xs">
                <FiUserCheck size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] sm:text-[11px] font-semibold text-gray-500 leading-tight truncate">Total Educators</p>
                <p className="text-lg sm:text-xl font-extrabold text-[#1c1b1b] mt-0.5 leading-none">{totalEducators.toLocaleString()}</p>
              </div>
            </div>
          </div>

          {/* 2. DYNAMIC MONTHLY COURSE CREATION BAR CHART CARD */}
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <h2 className="text-base font-bold text-[#1c1b1b]">Course Creation Analytics</h2>
                <p className="text-[11px] font-semibold text-gray-400">
                  {ANALYTICS_RANGE_OPTIONS.find((o) => o.value === courseAnalyticsRange)?.label} courses created breakdown
                </p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={courseAnalyticsRange}
                  onChange={(e) => setCourseAnalyticsRange(e.target.value)}
                  className="text-xs font-semibold bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1 text-gray-600 outline-none cursor-pointer"
                >
                  {ANALYTICS_RANGE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Recharts Bar Chart Container */}
            <div className="w-full h-56 pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={courseAnalyticsList} margin={{ top: 15, right: 10, left: -25, bottom: 0 }}>
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#1c1b1b", borderRadius: "12px", border: "none", color: "#fff", fontSize: "11px" }}
                    itemStyle={{ color: "#fff" }}
                    cursor={{ fill: "rgba(143, 151, 133, 0.08)" }}
                  />
                  <Bar dataKey="count" fill="#8f9785" radius={[6, 6, 0, 0]}>
                    {courseAnalyticsList.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={index === courseAnalyticsList.length - 1 ? "#7a8271" : "#8f9785"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 3. DYNAMIC ACTIVE USERS BAR CHART CARD */}
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <h2 className="text-base font-bold text-[#1c1b1b]">Active Users Analytics</h2>
                <p className="text-[11px] font-semibold text-gray-400">
                  {ANALYTICS_RANGE_OPTIONS.find((o) => o.value === userAnalyticsRange)?.label} user growth breakdown
                </p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={userAnalyticsRange}
                  onChange={(e) => setUserAnalyticsRange(e.target.value)}
                  className="text-xs font-semibold bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1 text-gray-600 outline-none cursor-pointer"
                >
                  {ANALYTICS_RANGE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="w-full h-56 pt-2 flex items-center justify-center">
              {usersAnalyticsLoading ? (
                <span className="text-xs font-semibold text-gray-400">Loading analytics...</span>
              ) : usersAnalyticsError ? (
                <span className="text-xs font-semibold text-red-500">Couldn&apos;t load user analytics.</span>
              ) : !hasUserAnalyticsData ? (
                <span className="text-xs font-semibold text-gray-400">
                  No new users recorded for {ANALYTICS_RANGE_OPTIONS.find((o) => o.value === userAnalyticsRange)?.label.toLowerCase()}.
                </span>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={userAnalyticsList} margin={{ top: 15, right: 10, left: -25, bottom: 0 }}>
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} allowDecimals={false} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1c1b1b", borderRadius: "12px", border: "none", color: "#fff", fontSize: "11px" }}
                      itemStyle={{ color: "#fff" }}
                      cursor={{ fill: "rgba(143, 151, 133, 0.08)" }}
                    />
                    <Bar dataKey="count" fill="#8f9785" radius={[6, 6, 0, 0]}>
                      {userAnalyticsList.map((entry: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={index === userAnalyticsList.length - 1 ? "#7a8271" : "#8f9785"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* 4. DYNAMIC TOTAL ORDERS BAR CHART CARD */}
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <h2 className="text-base font-bold text-[#1c1b1b]">Order Analytics</h2>
                <p className="text-[11px] font-semibold text-gray-400">
                  {ANALYTICS_RANGE_OPTIONS.find((o) => o.value === orderAnalyticsRange)?.label} orders breakdown
                </p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={orderAnalyticsRange}
                  onChange={(e) => setOrderAnalyticsRange(e.target.value)}
                  className="text-xs font-semibold bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1 text-gray-600 outline-none cursor-pointer"
                >
                  {ANALYTICS_RANGE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="w-full h-56 pt-2 flex items-center justify-center">
              {ordersAnalyticsLoading ? (
                <span className="text-xs font-semibold text-gray-400">Loading analytics...</span>
              ) : ordersAnalyticsError ? (
                <span className="text-xs font-semibold text-red-500">Couldn&apos;t load order analytics.</span>
              ) : !hasOrderAnalyticsData ? (
                <span className="text-xs font-semibold text-gray-400">
                  No orders recorded for {ANALYTICS_RANGE_OPTIONS.find((o) => o.value === orderAnalyticsRange)?.label.toLowerCase()}.
                </span>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={orderAnalyticsList} margin={{ top: 15, right: 10, left: -25, bottom: 0 }}>
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} allowDecimals={false} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1c1b1b", borderRadius: "12px", border: "none", color: "#fff", fontSize: "11px" }}
                      itemStyle={{ color: "#fff" }}
                      cursor={{ fill: "rgba(143, 151, 133, 0.08)" }}
                    />
                    <Bar dataKey="count" fill="#8f9785" radius={[6, 6, 0, 0]}>
                      {orderAnalyticsList.map((entry: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={index === orderAnalyticsList.length - 1 ? "#7a8271" : "#8f9785"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default DashboardWidgets;
