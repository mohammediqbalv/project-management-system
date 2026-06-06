"use client";

import Link from "next/link";

export default function Navbar() {
  const role =
    typeof window !== "undefined"
      ? localStorage.getItem("role")
      : null;

  const name =
    typeof window !== "undefined"
      ? localStorage.getItem("name")
      : "";

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");

    window.location.href = "/login";
  };

  return (
    <div
      style={{
        padding: "15px",
        backgroundColor: "#333",
        color: "white",
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "15px",
      }}
    >
      {/* ADMIN MENU */}
      {role === "admin" && (
        <>
          <Link
            href="/dashboard"
            style={{ color: "white" }}
          >
            Dashboard
          </Link>

          <Link
            href="/projects"
            style={{ color: "white" }}
          >
            Projects
          </Link>

          <Link
            href="/project-members"
            style={{ color: "white" }}
          >
            Members
          </Link>

          <Link
            href="/users"
            style={{ color: "white" }}
          >
            Users
          </Link>

          <Link
            href="/tasks"
            style={{ color: "white" }}
          >
            Tasks
          </Link>

          <Link
            href="/analytics"
            style={{ color: "white" }}
          >
            Analytics
          </Link>

          <Link
            href="/project-progress"
            style={{ color: "white" }}
          >
            Project Progress
          </Link>

          <Link
            href="/activity-logs"
            style={{ color: "white" }}
          >
            Activity Logs
          </Link>
        </>
      )}

      {/* DEVELOPER MENU */}
      {role === "developer" && (
        <>
          <Link
            href="/my-tasks"
            style={{ color: "white" }}
          >
            My Tasks
          </Link>
        </>
      )}

      {/* COMMON MENU */}
      <Link
        href="/profile"
        style={{ color: "white" }}
      >
        Profile
      </Link>

      {/* USER NAME */}
      <span
        style={{
          color: "#4ade80",
          fontWeight: "bold",
          marginLeft: "10px",
        }}
      >
        {name}
      </span>

      {/* LOGOUT */}
      <button
        onClick={logout}
        style={{
          marginLeft: "auto",
          cursor: "pointer",
          padding: "6px 12px",
        }}
      >
        Logout
      </button>
    </div>
  );
}