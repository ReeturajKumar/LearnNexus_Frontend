/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import React, { useState } from 'react'
import {
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  Label,
  YAxis,
  LabelList,
} from "recharts"
import Loader from '../../Loader/Loader'
import { useGetCoursesAnalyticsQuery } from '@/redux/features/analytics/analyticsApi'
import { styles } from '@/app/styless/style'

type Props = {}

const RANGE_OPTIONS = [
  { value: "this_week", label: "This Week" },
  { value: "this_month", label: "This Month" },
  { value: "last_3_months", label: "Last 3 Months" },
  { value: "last_6_months", label: "Last 6 Months" },
  { value: "last_year", label: "Last Year" },
  { value: "last_3_years", label: "Last 3 Years" },
  { value: "last_5_years", label: "Last 5 Years" },
];

const CourseAnalytics = (props: Props) => {
  const [range, setRange] = useState("last_year");
  const {data,isLoading} = useGetCoursesAnalyticsQuery(range);

  const analyticsData = Array.isArray(data?.courses)
  ? data.courses.map((item: any) => ({
      name: item?.name,
      uv: item?.count,
    }))
  : [];


  const minValue = 0;

  return (
    <>
    {
      isLoading? (
        <Loader/>
      ) : (
        <div className="h-screen">
          <div className="mt-[50px] flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 px-5">
            <div>
              <h1 className={`${styles.title} !text-start`}>
                Course Analytics
              </h1>
              <p className={`${styles.label}`}>
                {RANGE_OPTIONS.find((o) => o.value === range)?.label} analytics data{" "}
              </p>
            </div>
            <select
              value={range}
              onChange={(e) => setRange(e.target.value)}
              className="bg-transparent text-black dark:text-white text-sm border border-black/20 dark:border-white/20 rounded px-2 py-1.5 cursor-pointer outline-none"
            >
              {RANGE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value} className="text-black">
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div className="w-full h-[90%] flex items-center justify-center">
            <ResponsiveContainer width="90%" height="50%">
              <BarChart width={150} height={300} data={analyticsData}>
                <XAxis dataKey="name">
                  <Label offset={0} position="insideBottom" />
                </XAxis>
                <YAxis domain={[minValue,"auto"]} />
                  <Bar dataKey="uv" fill='#3faf82'>
                    <LabelList dataKey="uv" position="top" />
                  </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )
    }
    </>
  )
}

export default CourseAnalytics