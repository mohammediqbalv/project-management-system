"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);

  const [name, setName] = useState("");

  const [currentPassword, setCurrentPassword] =
    useState("");

  const [newPassword, setNewPassword] =
    useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const res = await axios.get(
        "http://127.0.0.1:8000/users/me",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setProfile(res.data);
      setName(res.data.name);
    } catch (error) {
      console.log(error);
      alert("Failed to load profile");
    }
  };

  const updateProfile = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const res = await axios.put(
        "http://127.0.0.1:8000/users/profile",
        {
          name,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data.message);

      localStorage.setItem(
        "name",
        name
      );

      loadProfile();
    } catch (error) {
      console.log(error);
      alert("Profile update failed");
    }
  };

  const changePassword = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const res = await axios.put(
        "http://127.0.0.1:8000/users/change-password",
        {
          current_password:
            currentPassword,
          new_password: newPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data.message);

      setCurrentPassword("");
      setNewPassword("");
    } catch (error) {
      console.log(error);
      alert("Password change failed");
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h1>My Profile</h1>

        <hr />

        {profile && (
          <div
            style={{
              border: "1px solid gray",
              padding: "15px",
              marginBottom: "20px",
            }}
          >
            <p>
              <b>ID:</b> {profile.id}
            </p>

            <p>
              <b>Name:</b> {profile.name}
            </p>

            <p>
              <b>Email:</b> {profile.email}
            </p>

            <p>
              <b>Role:</b> {profile.role}
            </p>
          </div>
        )}

        <h2>Update Profile</h2>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <br />
        <br />

        <button
          onClick={updateProfile}
        >
          Update Profile
        </button>

        <hr />

        <h2>Change Password</h2>

        <input
          type="password"
          placeholder="Current Password"
          value={currentPassword}
          onChange={(e) =>
            setCurrentPassword(
              e.target.value
            )
          }
        />

        <br />
        <br />

        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) =>
            setNewPassword(
              e.target.value
            )
          }
        />

        <br />
        <br />

        <button
          onClick={changePassword}
        >
          Change Password
        </button>
      </div>
    </>
  );
}