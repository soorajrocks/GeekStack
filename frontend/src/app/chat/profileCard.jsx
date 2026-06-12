"use client";

import React, { useState, useEffect } from "react";

export default function ProfileCard({ user, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    city: "",
    state: "",
    pincode: "",
    address: "",
    bio: "",
  });

  // sync props → state
  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        phoneNumber: user.phoneNumber || "",
        city: user.city || "",
        state: user.state || "",
        pincode: user.pincode || "",
        address: user.address || "",
        bio: user.bio || "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("User not authenticated");
      }

      const res = await fetch(
        "http://localhost:5000/api/auth/update-profile",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Update failed");
      }

      // update storage
      localStorage.setItem("user", JSON.stringify(data.user));

      
      setFormData((prev) => ({
        ...prev,
        ...data.user,
      }));

      
      if (onUpdate) {
        onUpdate(data.user);
      }

      setIsEditing(false);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white min-h-0 overflow-y-auto p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-gray-500 font-medium text-sm">Profile</h2>

        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-[#1e7e6d] text-white px-4 py-2 rounded-lg text-xs"
          >
            Edit profile
          </button>
        ) : (
          <button
            onClick={handleSave}
            disabled={loading}
            className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-xs disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        )}
      </div>

      {/* PERSONAL INFO */}
      <div className="border border-gray-100 rounded-xl p-6 mb-6">
        <h2 className="text-gray-500 font-medium text-sm mb-4">
          Personal information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* First Name */}
          <div>
            <span className="block text-xs text-gray-400 mb-1">
              First name
            </span>

            {isEditing ? (
              <input
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                disabled={loading}
                className="w-full border p-2 rounded text-sm focus:ring-2 focus:ring-emerald-500"
              />
            ) : (
              <span className="text-sm font-medium text-gray-800">
                {formData.firstName || "-"}
              </span>
            )}
          </div>

          {/* Last Name */}
          <div>
            <span className="block text-xs text-gray-400 mb-1">
              Last name
            </span>

            {isEditing ? (
              <input
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                disabled={loading}
                className="w-full border p-2 rounded text-sm focus:ring-2 focus:ring-emerald-500"
              />
            ) : (
              <span className="text-sm font-medium text-gray-800">
                {formData.lastName || "-"}
              </span>
            )}
          </div>

          {/* Email */}
          <div>
            <span className="block text-xs text-gray-400 mb-1">Email</span>
            <span className="text-sm font-medium text-gray-800">
              {formData.email}
            </span>
          </div>

          {/* Phone */}
          <div>
            <span className="block text-xs text-gray-400 mb-1">Phone</span>
            <span className="text-sm font-medium text-gray-800">
              {formData.phoneNumber}
            </span>
          </div>
        </div>

        {/* Bio */}
        <div className="mt-4">
          <span className="block text-xs text-gray-400 mb-1">Bio</span>

          {isEditing ? (
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              disabled={loading}
              className="w-full border p-2 rounded text-sm focus:ring-2 focus:ring-emerald-500"
            />
          ) : (
            <p className="text-xs text-gray-600">
              {formData.bio || "No bio added yet."}
            </p>
          )}
        </div>
      </div>

      {/* ADDRESS */}
      <div className="border border-gray-100 rounded-xl p-6">
        <h2 className="text-gray-500 font-medium text-sm mb-4">
          Address
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {["city", "state", "pincode", "address"].map((field) => (
            <div key={field}>
              <span className="block text-xs text-gray-400 mb-1 capitalize">
                {field}
              </span>

              {isEditing ? (
                <input
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full border p-2 rounded text-sm focus:ring-2 focus:ring-emerald-500"
                />
              ) : (
                <span className="text-sm font-medium text-gray-800">
                  {formData[field] || "-"}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}