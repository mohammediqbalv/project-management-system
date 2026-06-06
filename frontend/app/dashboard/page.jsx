"use client";

import Navbar from "../../components/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";

export default function DashboardPage() {
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [projectProgress, setProjectProgress] =
    useState([]);

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role !== "admin") {
      alert("Access Denied");
      window.location.href = "/tasks";
      return;
    }

    loadData();
  }, []);

  const loadData = async () => {
    try {
      const token = localStorage.getItem("token");

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const usersRes = await axios.get(
        "http://127.0.0.1:8000/users/",
        config
      );

      const projectsRes = await axios.get(
        "http://127.0.0.1:8000/projects/",
        config
      );

      const tasksRes = await axios.get(
        "http://127.0.0.1:8000/tasks/",
        config
      );

      const assignmentsRes = await axios.get(
        "http://127.0.0.1:8000/project-members/",
        config
      );

      const progressRes = await axios.get(
        "http://127.0.0.1:8000/projects/progress",
        config
      );

      setUsers(usersRes.data);
      setProjects(projectsRes.data);
      setTasks(tasksRes.data);
      setAssignments(assignmentsRes.data);
      setProjectProgress(progressRes.data);
    } catch (error) {
      console.log(error);
    }
  };

  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status !== "completed"
  ).length;

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "20px",
          backgroundColor: "#f8fafc",
          minHeight: "100vh",
        }}
      >
        <h1>Dashboard</h1>

        <div
          style={{
            background: "#1e293b",
            color: "white",
            padding: "20px",
            borderRadius: "12px",
            marginTop: "20px",
            marginBottom: "20px",
          }}
        >
          <h2>Welcome Admin 👋</h2>

          <p>
            Manage users, projects, tasks and
            assignments from one place.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              background: "#2563eb",
              color: "white",
              padding: "20px",
              width: "220px",
              borderRadius: "12px",
            }}
          >
            <h3>Total Users</h3>
            <h1>{users.length}</h1>
          </div>

          <div
            style={{
              background: "#16a34a",
              color: "white",
              padding: "20px",
              width: "220px",
              borderRadius: "12px",
            }}
          >
            <h3>Total Projects</h3>
            <h1>{projects.length}</h1>
          </div>

          <div
            style={{
              background: "#9333ea",
              color: "white",
              padding: "20px",
              width: "220px",
              borderRadius: "12px",
            }}
          >
            <h3>Total Tasks</h3>
            <h1>{tasks.length}</h1>
          </div>

          <div
            style={{
              background: "#f59e0b",
              color: "white",
              padding: "20px",
              width: "220px",
              borderRadius: "12px",
            }}
          >
            <h3>Completed Tasks</h3>
            <h1>{completedTasks}</h1>
          </div>

          <div
            style={{
              background: "#dc2626",
              color: "white",
              padding: "20px",
              width: "220px",
              borderRadius: "12px",
            }}
          >
            <h3>Pending Tasks</h3>
            <h1>{pendingTasks}</h1>
          </div>

          <div
            style={{
              background: "#0891b2",
              color: "white",
              padding: "20px",
              width: "220px",
              borderRadius: "12px",
            }}
          >
            <h3>Total Assignments</h3>
            <h1>{assignments.length}</h1>
          </div>
        </div>

        <hr
          style={{
            marginTop: "40px",
            marginBottom: "20px",
          }}
        />

        <h2>Recent Projects</h2>

        {projects.slice(0, 5).map((project) => (
          <div
            key={project.id}
            style={{
              backgroundColor: "white",
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "10px",
              marginBottom: "10px",
            }}
          >
            <h3>{project.name}</h3>
            <p>{project.description}</p>
          </div>
        ))}

        <hr
          style={{
            marginTop: "30px",
            marginBottom: "20px",
          }}
        />

        <h2>Recent Tasks</h2>

        {tasks.slice(0, 5).map((task) => (
          <div
            key={task.id}
            style={{
              backgroundColor: "white",
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "10px",
              marginBottom: "10px",
            }}
          >
            <h3>{task.title}</h3>

            <p>{task.description}</p>

            <p>
              Status: <b>{task.status}</b>
            </p>
          </div>
        ))}

        <hr
          style={{
            marginTop: "30px",
            marginBottom: "20px",
          }}
        />

        <h2>Project Progress</h2>

        {projectProgress.length === 0 ? (
          <p>No Project Progress Available</p>
        ) : (
          projectProgress.map((project) => (
            <div
              key={project.id}
              style={{
                backgroundColor: "white",
                border: "1px solid #ddd",
                padding: "15px",
                borderRadius: "10px",
                marginBottom: "10px",
              }}
            >
              <h3>{project.project_name}</h3>

              <p>
                Completed: {project.completed_tasks} /
                {project.total_tasks}
              </p>

              <div
                style={{
                  backgroundColor: "#e5e7eb",
                  borderRadius: "10px",
                  height: "20px",
                  overflow: "hidden",
                  marginBottom: "10px",
                }}
              >
                <div
                  style={{
                    backgroundColor: "#16a34a",
                    height: "100%",
                    width: `${project.progress}%`,
                  }}
                />
              </div>

              <p>{project.progress}% Complete</p>
            </div>
          ))
        )}
      </div>
    </>
  );
}