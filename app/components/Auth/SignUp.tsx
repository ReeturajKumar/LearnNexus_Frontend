/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { FC, useState, useCallback, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  AiOutlineEye,
  AiOutlineEyeInvisible,
  AiFillGithub,
} from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";

import { useRegisterMutation } from "@/redux/features/auth/authApi";
import toast from "react-hot-toast";

type Props = {
  setRoute: (route: string) => void;
};

// ✅ Form Validation Schema using Yup
const schema = Yup.object().shape({
  name: Yup.string().required("Please enter your name!"),
  email: Yup.string().email("Invalid email!").required("Please enter your email!"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .max(15, "Password must not exceed 15 characters")
    .required("Please enter your password!"),
});

const SignUp: FC<Props> = ({ setRoute }) => {
  const [show, setShow] = useState(false);
  const [register, {error, data,isSuccess }] = useRegisterMutation();
  

  useEffect(() => {
    if (isSuccess) {
      const message = data?.message || "Registration successful! Please check your email to activate your account.";
      toast.success(message);
      setRoute("Verification");
    }
    if (error) {
      if("data" in error){
        const errorData = error as any;
        toast.error(errorData.data.message);
      }
    }
  }, [isSuccess, error]);

  // ✅ Optimize password visibility toggle
  const togglePasswordVisibility = useCallback(() => setShow((prev) => !prev), []);


  // ✅ Formik for form handling
  const formik = useFormik({
    initialValues: { name: "", email: "", password: "" },
    validationSchema: schema,
    onSubmit: async ({ name, email, password }) => {
      const data = { name, email, password , activation_token: "",
        activation_code: "", };
      await register(data);
    },
  });

  const { touched, errors, values, handleChange, handleBlur, handleSubmit } = formik;

  return (
    <div className="w-full font-sans">
      <h1 className="text-xl max-[360px]:text-lg sm:text-[25px] text-black font-[700] font-sans text-center py-1 sm:py-2">
        Join With <span className="text-[#8f9785] font-bold pl-1 font-sans">LearnNexus</span>
      </h1>
      <form onSubmit={handleSubmit} className="space-y-2.5 sm:space-y-4">
        {/* ✅ Name Input */}
        <div className="flex flex-col">
          <label htmlFor="name" className="text-xs sm:text-[16px] font-sans text-black font-semibold mb-0.5 sm:mb-1">
            Enter your name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            autoComplete="name"
            aria-label="Name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Enter your name"
            className={`border px-3 py-1.5 sm:py-2.5 rounded-xl text-xs sm:text-base text-black bg-white font-sans outline-none transition-all
              ${errors.name && touched.name ? "border-red-500" : "border-gray-300 focus:border-[#8f9785]"}`}
          />
          {errors.name && touched.name && <span className="text-red-500 text-xs sm:text-sm mt-0.5">{errors.name}</span>}
        </div>

        {/* ✅ Email Input */}
        <div className="flex flex-col">
          <label htmlFor="email" className="text-xs sm:text-[16px] font-sans text-black font-semibold mb-0.5 sm:mb-1">
            Enter your email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            autoComplete="email"
            aria-label="Email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Enter your email"
            className={`border px-3 py-1.5 sm:py-2.5 rounded-xl text-xs sm:text-base text-black bg-white font-sans outline-none transition-all
              ${errors.email && touched.email ? "border-red-500" : "border-gray-300 focus:border-[#8f9785]"}`}
          />
          {errors.email && touched.email && <span className="text-red-500 text-xs sm:text-sm mt-0.5">{errors.email}</span>}
        </div>

        {/* ✅ Password Input */}
        <div className="flex flex-col relative">
          <label htmlFor="password" className="text-xs sm:text-[16px] font-sans text-black font-semibold mb-0.5 sm:mb-1">
            Enter your password
          </label>
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              name="password"
              id="password"
              autoComplete="new-password"
              aria-label="Password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your password"
              className={`border px-3 py-1.5 sm:py-2.5 rounded-xl w-full text-xs sm:text-base text-black bg-white font-sans outline-none transition-all
                ${errors.password && touched.password ? "border-red-500" : "border-gray-300 focus:border-[#8f9785]"}`}
            />
            <button
              type="button"
              className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-black"
              onClick={togglePasswordVisibility}
              aria-label="Toggle password visibility"
            >
              {show ? <AiOutlineEye className="w-4 h-4 sm:w-5 sm:h-5" /> : <AiOutlineEyeInvisible className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>
          </div>
          {errors.password && touched.password && <span className="text-red-500 text-xs sm:text-sm mt-0.5">{errors.password}</span>}
        </div>

        {/* ✅ Submit Button */}
        <div className="w-full mt-2 sm:mt-4">
          <button type="submit" className="flex flex-row justify-center items-center py-2 sm:py-3 px-6 rounded-full cursor-pointer bg-[#8f9785] hover:bg-[#7a8271] text-white min-h-[38px] sm:min-h-[45px] w-full text-xs sm:text-[16px] font-sans font-bold transition-all duration-200">
            Sign Up
          </button>
        </div>

        <h5 className="text-center pt-1 sm:pt-2 font-sans text-[11px] sm:text-[14px] text-[#474545] font-medium">
          Or Join with
        </h5>

        {/* ✅ Google & GitHub Login */}
        <div className="flex items-center justify-center space-x-3 sm:space-x-4 my-1 sm:my-2">
          <button type="button" aria-label="Sign up with Google" className="p-1.5 sm:p-2.5 bg-white border border-gray-300 rounded-full hover:border-[#8f9785] transition-colors">
            <FcGoogle className="w-5 h-5 sm:w-6 sm:h-6 cursor-pointer" />
          </button>
          <button type="button" aria-label="Sign up with GitHub" className="p-1.5 sm:p-2.5 bg-white border border-gray-300 rounded-full hover:border-[#8f9785] transition-colors">
            <AiFillGithub className="w-5 h-5 sm:w-6 sm:h-6 cursor-pointer text-black" />
          </button>
        </div>

        <h5 className="text-center pt-1 sm:pt-2 font-sans text-[11px] sm:text-[14px] text-[#474545]">
          Already have an account?{" "}
          <span className="text-[#8f9785] font-bold cursor-pointer hover:underline" onClick={() => setRoute("Login")}>
            Sign In
          </span>
        </h5>
      </form>
    </div>
  );
};

export default SignUp;
