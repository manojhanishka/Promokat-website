import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaUserCircle, FaSave, FaTrash, FaSignOutAlt } from "react-icons/fa";

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({});
  const [editMode, setEditMode] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const token = localStorage.getItem("access");

  useEffect(() => {
    if (!token) return setError("Please log in.");
    axios
      .get("https://promocart-e-commerce-website.onrender.com/api/user/profile/", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setProfile(res.data);
        setFormData(res.data);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load profile.");
      });
  }, [token]);

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleUpdate = async () => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      };

      let payload;
      const isImageFile = formData.profile_picture instanceof File;

      if (isImageFile) {
        payload = new FormData();
        for (let key in formData) {
          if (formData[key]) {
            payload.append(key, formData[key]);
          }
        }
        headers["Content-Type"] = "multipart/form-data";
      } else {
        const filteredData = { ...formData };
        if (typeof filteredData.profile_picture === "string") {
          delete filteredData.profile_picture;
        }
        payload = JSON.stringify(filteredData);
        headers["Content-Type"] = "application/json";
      }

      const res = await axios.patch(
        "https://promocart-e-commerce-website.onrender.com/api/user/profile/update/",
        payload,
        { headers }
      );

      setProfile(res.data.user || res.data);
      setEditMode(false);
    } catch (err) {
      console.error("Update failed", err);
      alert("Failed to update profile.");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete your profile?")) return;

    try {
      await axios.delete("https://promocart-e-commerce-website.onrender.com/api/user/delete/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      localStorage.clear();
      navigate("/login");
    } catch (err) {
      console.error("Delete failed", err);
      alert("Failed to delete profile.");
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post("https://promocart-e-commerce-website.onrender.com/api/logout/", null, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (err) {
      console.error("Logout failed", err);
    } finally {
      localStorage.clear();
      navigate("/login");
    }
  };

  if (error) {
    return (
      <div className="h-screen flex items-center justify-center text-red-600">
        {error}
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-600">
        Loading...
      </div>
    );
  }

  const profilePic = profile.profile_picture?.startsWith("http")
    ? profile.profile_picture
    : profile.profile_picture
    ? `https://promocart-e-commerce-website.onrender.com${profile.profile_picture}`
    : null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="relative bg-white shadow-2xl rounded-2xl overflow-hidden w-full max-w-6xl flex flex-col md:flex-row">

        {/* PROMOKAT Label + Logout Button */}
        <div className="absolute top-0 left-0 p-4">
          <h1 className="text-3xl font-extrabold text-orange-500">PROMOKAT</h1>
        </div>
        <button
          onClick={handleLogout}
          className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded flex items-center gap-2"
        >
          <FaSignOutAlt />
          Logout
        </button>

        {/* Left Side - Profile Image */}
        <div className="w-full md:w-1/2 bg-yellow-400 flex items-center justify-center p-8">
          {profilePic ? (
            <img
              src={profilePic}
              alt="Profile"
              className="w-72 h-72 object-cover rounded-xl shadow-lg"
            />
          ) : (
            <FaUserCircle className="text-white w-48 h-48" />
          )}
        </div>

        {/* Right Side - Info */}
        <div className="w-full md:w-1/2 bg-white p-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            {profile.name || "User"}
          </h2>
          <p className="text-md text-gray-500 mb-6">{profile.email}</p>

          <div className="grid grid-cols-2 gap-4 mb-4">
            {Object.entries(profile)
              .filter(([key]) => key !== "profile_picture" && key !== "email")
              .map(([key, value]) => (
                <div key={key}>
                  <label className="text-gray-500 text-xs capitalize">
                    {key.replace(/_/g, " ")}
                  </label>
                  {editMode ? (
                    <input
                      name={key}
                      value={formData[key] || ""}
                      onChange={handleInputChange}
                      className="w-full border px-2 py-1 rounded mt-1 text-sm"
                    />
                  ) : (
                    <p className="text-sm text-gray-800">{value || "N/A"}</p>
                  )}
                </div>
              ))}
          </div>

          {editMode && (
            <div className="mb-4">
              <label className="block text-gray-500 text-xs mb-1">
                Change Profile Picture
              </label>
              <input type="file" name="profile_picture" onChange={handleInputChange} />
            </div>
          )}

          <div className="flex flex-wrap gap-4 mt-6">
            <button
              onClick={() => {
                if (editMode) {
                  handleUpdate();
                } else {
                  setEditMode(true);
                }
              }}
              className={`px-4 py-2 rounded text-white font-semibold ${
                editMode
                  ? "bg-green-500 hover:bg-green-600"
                  : "bg-indigo-600 hover:bg-indigo-700"
              } flex items-center gap-2`}
            >
              <FaSave />
              {editMode ? "Save" : "Edit Profile"}
            </button>

            {editMode && (
              <button
                onClick={handleDelete}
                className="bg-red-500 hover:bg-red-600 px-4 py-2 text-white font-semibold rounded flex items-center gap-2"
              >
                <FaTrash />
                Delete
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
