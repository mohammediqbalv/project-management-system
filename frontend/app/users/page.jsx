"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";

export default function UsersPage() {
  const [users, setUsers] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("developer");

  const [editingUserId, setEditingUserId] =
    useState(null);

  useEffect(() => {
    const userRole =
      localStorage.getItem("role");

    if (userRole !== "admin") {
      alert("Access Denied");
      window.location.href = "/tasks";
      return;
    }

    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const res = await axios.get(
        "http://127.0.0.1:8000/users/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (Array.isArray(res.data)) {
        setUsers(res.data);
      } else {
        setUsers([]);
      }
    } catch (error) {
      console.log(error);
      setUsers([]);
    }
  };

  const createUser = async () => {
    try {
      const token =
        localStorage.getItem("token");

      await axios.post(
        "http://127.0.0.1:8000/users/",
        {
          name,
          email,
          password,
          role,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(
        "User Created Successfully"
      );

      resetForm();
      fetchUsers();
    } catch (error) {
      console.log(error);
      alert("Failed to create user");
    }
  };

  const updateUser = async () => {
    try {
      const token =
        localStorage.getItem("token");

      await axios.put(
        `http://127.0.0.1:8000/users/${editingUserId}`,
        {
          name,
          email,
          password,
          role,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(
        "User Updated Successfully"
      );

      resetForm();
      fetchUsers();
    } catch (error) {
      console.log(error);
      alert("Failed to update user");
    }
  };

  const editUser = (user) => {
    setEditingUserId(user.id);
    setName(user.name);
    setEmail(user.email);
    setPassword("");
    setRole(user.role);
  };

  const resetForm = () => {
    setEditingUserId(null);
    setName("");
    setEmail("");
    setPassword("");
    setRole("developer");
  };

  const deleteUser = async (
    id,
    userName
  ) => {
    const confirmDelete =
      window.confirm(
        `Are you sure you want to delete ${userName}?`
      );

    if (!confirmDelete) {
      return;
    }

    try {
      const token =
        localStorage.getItem("token");

      await axios.delete(
        `http://127.0.0.1:8000/users/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(
        "User Deleted Successfully"
      );

      fetchUsers();
    } catch (error) {
      console.log(error);
      alert("Failed to delete user");
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h1>Users Management</h1>

        <hr />

        <h2>
          {editingUserId
            ? "Edit User"
            : "Create User"}
        </h2>

        <input
          placeholder="Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <br />
        <br />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <br />
        <br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <br />
        <br />

        <select
          value={role}
          onChange={(e) =>
            setRole(e.target.value)
          }
        >
          <option value="developer">
            Developer
          </option>

          <option value="admin">
            Admin
          </option>
        </select>

        <br />
        <br />

        {editingUserId ? (
          <>
            <button
              onClick={updateUser}
            >
              Update User
            </button>

            <button
              onClick={resetForm}
              style={{
                marginLeft: "10px",
              }}
            >
              Cancel
            </button>
          </>
        ) : (
          <button
            onClick={createUser}
          >
            Create User
          </button>
        )}

        <hr />

        <h2>User List</h2>

        {users.length === 0 ? (
          <p>No users found</p>
        ) : (
          users.map((user) => (
            <div
              key={user.id}
              style={{
                border:
                  "1px solid gray",
                padding: "10px",
                marginBottom: "10px",
              }}
            >
              <h3>{user.name}</h3>

              <p>{user.email}</p>

              <p>
                Role:
                <b> {user.role}</b>
              </p>

              <button
                onClick={() =>
                  editUser(user)
                }
                style={{
                  marginRight: "10px",
                }}
              >
                Edit User
              </button>

              <button
                onClick={() =>
                  deleteUser(
                    user.id,
                    user.name
                  )
                }
                style={{
                  backgroundColor:
                    "red",
                  color: "white",
                  border: "none",
                  padding:
                    "8px 12px",
                  cursor: "pointer",
                }}
              >
                Delete User
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );
}