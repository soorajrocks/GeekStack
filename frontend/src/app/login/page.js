'use client';

import React, {useState} from 'react';
import Link from 'next/link';
import axios from 'axios';
import { useRouter } from "next/navigation";

export default function LoginPage() {

const router = useRouter();

const [formData, setFormData] = useState({
  email: "",
  password: "",
});

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://localhost:5000/api/auth/login",
      formData
    );

    alert(response.data.message);

    localStorage.setItem(
      "token",
      response.data.token
    );

    localStorage.setItem(
      "user",
      JSON.stringify(response.data.user)
    );

    router.push("/chat");
  } catch (error) {
    console.error(error);

    alert(
      error.response?.data?.message ||
      error.message ||
      "Login failed"
    );
  }
};

  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-white font-sans text-slate-800">
      
      {/* LEFT SIDE */}
      <div className="flex flex-1 flex-col p-8 md:p-12 lg:p-16">

        {/* Top spacer */}
        <div className="hidden md:block"></div>

        {/* FORM CONTAINER ONLY */}
        <div className="mx-auto w-[673px] h-auto max-w-md space-y-8 my-auto rounded-2xl bg-white p-8 shadow-lg">
          
          {/* Logo & Header */}
          <div className="flex flex-col items-center text-center">
            <div className="w-[153px] h-[66px] ">
            <img
              src="icon.svg"
              alt="Logo"
              className="w-full h-full object-contain"
            />
          </div>
            <h1 className="text-2xl font-bold text-slate-900">Login</h1>
            <p className="mt-1 text-sm text-slate-500">
              welcome back.! Sign in to your account.
            </p>
          </div>

          {/* Form */}
          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-5">
              
              <div className="relative">
                <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-green-700">
                  Email address
                </label>
                <input
                  type="email"
                  name='email'
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full rounded-lg border border-green-700 px-3 py-3 text-sm focus:border-teal-800 focus:outline-none"
                  required
                />
              </div>

              <div className="relative">
                <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-green-700">
                  Password
                </label>
                <input
                  type="password"
                  name='password'
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full rounded-md border border-green-700 px-3 py-3 text-sm focus:border-teal-800 focus:outline-none"
                  required
                />
              </div>

            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-[#298170] py-3 text-center text-sm font-semibold text-white transition hover:bg-[#165e53]"
            >
              Login
            </button>
          </form>

          {/* Login Link */}
          <div className="text-center text-sm text-slate-500">
            Don't have an account?<br/>
            <Link href="/register" className="font-medium text-[#1e7a6d] hover:underline">
              Register now
            </Link>
          </div>
        </div>

        {/* FOOTER OUTSIDE CONTAINER */}
        <div className="text-center text-[11px] text-slate-400 mt-8">
          ©2025 Chatzkeep. All rights reserved
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="flex flex-1 items-center justify-center bg-center bg-cover bg-no-repeat w-full min-h-screen"
          style={{ backgroundImage: "url('/login_background.png')" }}
        >
        
      </div>

    </div>
  );
}