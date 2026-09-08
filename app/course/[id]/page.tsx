"use client"
import React from 'react'
import CourseDetailsPage from '../../components/Course/CourseDetailsPage'

type Props = {
  params: Promise<{ id: string }>;
};

// `params` is a Promise in this Next.js version -- unwrap it with
// React.use() rather than accessing `.id` directly (direct access still
// works today but is deprecated and will be removed).
const Page = ({ params }: Props) => {
  const { id } = React.use(params)
  return (
    <div>
      <CourseDetailsPage id={id}/>
    </div>
  )
}

export default Page