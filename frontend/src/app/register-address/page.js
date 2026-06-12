'use client';

import React, {useState} from 'react';
import Link from 'next/link';
import { useRouter } from "next/navigation";

import axios from "axios";

export default function RegisterPage() {

  const router = useRouter();

  const [formData, setFormData] = useState({
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();

 
    const firstPageData = JSON.parse(
      localStorage.getItem("registrationData")
    );

    const finalData = {
      ...firstPageData,
      ...formData,
    };

 try {
  const response = await axios.post(
    "http://localhost:5000/api/auth/register",
    finalData
  );

  alert(response.data.message);

  localStorage.removeItem("registrationData");

  router.push("/login");

} catch (error) {
  alert(
    error.response?.data?.message ||
    "Something went wrong"
  );
}
  
}

  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-white font-sans text-slate-800">
      
      {/* LEFT SIDE */}
      <div className="flex flex-1 flex-col p-8 md:p-12 lg:p-16">

        {/* Top spacer */}
        <div className="hidden md:block"></div>

        {/* FORM CONTAINER ONLY */}
        <div className="mx-auto w-[673px] max-w-md space-y-8 my-auto rounded-2xl bg-white p-8 shadow-lg">
          
          {/* Logo & Header */}
          <div className="flex flex-col items-center text-center">
            <div className="w-[153px] h-[66px] ">
            <img
              src="icon.svg"
              alt="Logo"
              className="w-full h-full object-contain"
            />
          </div>
            <h1 className="text-2xl font-bold text-slate-900">Register</h1>
            <p className="mt-1 text-sm text-slate-500">
              welcome back.! Sign in to your account.
            </p>
          </div>

          {/* Form */}
          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-5">
              
              <div className="relative">
                <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-green-700">
                  Address
                </label>
                <input
                  type="text"
                  name='address'
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your address"

                  className="w-full rounded-lg border border-green-700 px-3 py-3 text-sm focus:border-teal-800 focus:outline-none"
                  required
                />
              </div>

              <div className="relative">
                <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-green-700">
                  City
                </label>
                <input
                  type="text"
                  name='city'
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter your city"
                  className="w-full rounded-md border border-green-700 px-3 py-3 text-sm focus:border-teal-800 focus:outline-none"
                  required
                />
              </div>

              <div className="relative">
                <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-green-700">
                  State
                </label>
                <input
                  type="text"
                  name='state'
                  value={formData.state}
                  onChange={handleChange}
                  placeholder='Enter your state'
                  className="w-full rounded-md border border-green-700 px-3 py-3 text-sm focus:border-teal-800 focus:outline-none"
                  required
                />
              </div>
              <div className="relative">
                <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs text-green-700">
                  Pincode
                </label>
                <input
                  type="number"
                  name='pincode'
                  value={formData.pincode}
                  onChange={handleChange}
                  placeholder='Enter your pincode'
                  className="w-full rounded-md border border-green-700 px-3 py-3 text-sm focus:border-teal-800 focus:outline-none"
                  required
                />
              </div>

            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-[#298170] py-3 text-center text-sm font-semibold text-white transition hover:bg-[#165e53]"
            >
              Submit
            </button>
          </form>

          {/* Login Link */}
          <div className="text-center text-xs text-slate-500">
            Do you have an account?<br/>
            <Link href="/login" className="font-medium text-[#1e7a6d] hover:underline">
              Login
            </Link>
          </div>
        </div>

        {/* FOOTER OUTSIDE CONTAINER
        <div className="text-center text-[11px] text-slate-400 mt-8">
          ©2025 Chatzkeep. All rights reserved
        </div> */}

      </div>

      {/* RIGHT SIDE */}
      <div className="flex flex-1 items-center justify-center bg-center bg-cover bg-no-repeat w-full min-h-screen"
          style={{ backgroundImage: "url('/register-background.png')" }}
        >
        <div className="relative h-[450px] w-full max-w-md overflow-hidden rounded-3xl bg-[#0ea5e9]/20 p-8 text-white backdrop-blur-md shadow-xl flex flex-col justify-between">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img src="/bg-overlay2.png" alt="" className="absolute top-0 left-[25%] w-[75%] h-full  opacity-10"/>
        </div>
        <div className="absolute bottom-0 left-0   z-0">
        <img src="/bgaddress-overlay3.png" className="object-center object-cover"/>
      </div>
          <div className="relative z-10 space-y-1">
            <h2 className="text-[22px] font-medium leading-tight tracking-wide">
              Very good works are <br /> waiting for you <br/> Login Now
            </h2>
            
          </div>
        </div>
      </div>

    </div>
  );
}