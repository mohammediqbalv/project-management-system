"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";

export default function MyTasksPage() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchMyTasks();
  }, []);

  const fetchMyTasks = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const res = await axios.get(
        "http://127.0.0.1:8000/tasks/my-tasks",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const markCompleted = async (taskId) => {
    try {
      const token =
        localStorage.getItem("token");

      await axios.put(
        `http://127.0.0.1:8000/tasks/${taskId}/status`,
        {
          status: "completed",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Task Completed");

      fetchMyTasks();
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
          background: "#f8fafc",
          minHeight: "100vh",
        }}
      >
        <h1>My Tasks</h1>

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "20px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              background: "#2563eb",
              color: "white",
              padding: "20px",
              borderRadius: "10px",
              width: "220px",
            }}
          >
            <h3>Total Tasks</h3>
            <h1>{tasks.length}</h1>
          </div>

          <div
            style={{
              background: "#16a34a",
              color: "white",
              padding: "20px",
              borderRadius: "10px",
              width: "220px",
            }}
          >
            <h3>Completed</h3>
            <h1>{completedTasks}</h1>
          </div>

          <div
            style={{
              background: "#dc2626",
              color: "white",
              padding: "20px",
              borderRadius: "10px",
              width: "220px",
            }}
          >
            <h3>Pending</h3>
            <h1>{pendingTasks}</h1>
          </div>
        </div>

        <hr
          style={{
            marginTop: "30px",
            marginBottom: "20px",
          }}
        />

        <h2>Assigned Tasks</h2>

        {tasks.length === 0 ? (
          <p>No Tasks Assigned</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              style={{
                background: "white",
                border: "1px solid #ddd",
                padding: "15px",
                borderRadius: "10px",
                marginBottom: "10px",
              }}
            >
              <h3>{task.title}</h3>

              <p>{task.description}</p>

              <p>
                Status:
                <b> {task.status}</b>
              </p>

              <p>
                Due Date:
                <b> {task.due_date}</b>
              </p>

              {task.status !==
                "completed" && (
                <button
                  onClick={() =>
                    markCompleted(task.id)
                  }
                >
                  Mark Completed
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </>
  );
}