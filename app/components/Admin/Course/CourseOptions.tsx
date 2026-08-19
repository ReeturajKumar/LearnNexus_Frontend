/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react'
import { IoMdCheckmark } from "react-icons/io";

type Props = {
  active: number,
  setActive: (active: number) => void
}

const CourseOptions = ({active, setActive}: any) => {
  const options = [
    "Course Information",
    "Course Options",
    "Course Content",
    "Course Preview"
  ]
  return (
    <div>
     {
      options.map((option:any, index:number) => (
        <div key={index} className={`w-full flex py-5`}>
          <div
          className={`w-[35px] h-[35px] rounded-full flex items-center justify-center cursor-pointer ${active + 1 > index ? "bg-blue-500" : "bg-gray-200"} relative`}
          >
           <IoMdCheckmark className='text-[25px]'/>
           {index !== options.length -1 && (
             <div
             className={`absolute h-[30px] w-1 ${active + 1 > index ? "bg-blue-500" : "bg-gray-200"} bottom-[-100%]`}
             >
             </div>
           )}
          </div>
          <h5
          className="pl-3 text-white text-[20px]"
          >
            {option}
          </h5>
        </div>
      ))
     }
    </div>
  )
}

export default CourseOptions