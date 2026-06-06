"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [projectId, setProjectId] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [editingTaskId, setEditingTaskId] = useState(null);
  const role =
    typeof window !== "undefined"
      ? localStorage.getItem("role")
      : null;

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://127.0.0.1:8000/tasks/",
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

  const createTask = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://127.0.0.1:8000/tasks/",
        {
          title,
          description,
          project_id: Number(projectId),
          assigned_to: Number(assignedTo),
          due_date: dueDate,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Task Created Successfully");

      setTitle("");
      setDescription("");
      setProjectId("");
      setAssignedTo("");
      setDueDate("");

      fetchTasks();
    } catch (error) {
      console.log(error);
      alert("Failed to create task");
    }
  };

  const updateTask = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://127.0.0.1:8000/tasks/${editingTaskId}`,
        {
          title,
          description,
          project_id: Number(projectId),
          assigned_to: Number(assignedTo),
          due_date: dueDate,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Task Updated Successfully");

      setEditingTaskId(null);

      setTitle("");
      setDescription("");
      setProjectId("");
      setAssignedTo("");
      setDueDate("");

      fetchTasks();
    } catch (error) {
      console.log(error);
      alert("Failed to update task");
    }
  };

  const startEdit = (task) => {
    setEditingTaskId(task.id);

    setTitle(task.title);
    setDescription(task.description);
    setProjectId(task.project_id);
    setAssignedTo(task.assigned_to);
    setDueDate(task.due_date);
  };

  const cancelEdit = () => {
    setEditingTaskId(null);

    setTitle("");
    setDescription("");
    setProjectId("");
    setAssignedTo("");
    setDueDate("");
  };

  const markCompleted = async (taskId) => {
    try {
      const token = localStorage.getItem("token");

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

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTask = async (
    taskId,
    taskTitle
  ) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${taskTitle}"?`
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://127.0.0.1:8000/tasks/${taskId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Task Deleted Successfully");

      fetchTasks();
    } catch (error) {
      console.log(error);
      alert("Failed to delete task");
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h1>Task Management</h1>

        <hr />

        {role === "admin" && (
          <>
            <h2>
              {editingTaskId
                ? "Edit Task"
                : "Create Task"}
            </h2>

            <input
              placeholder="Title"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
            />

            <br />
            <br />

            <input
              placeholder="Description"
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
            />

            <br />
            <br />

            <input
              placeholder="Project ID"
              value={projectId}
              onChange={(e) =>
                setProjectId(e.target.value)
              }
            />

            <br />
            <br />

            <input
              placeholder="Assigned User ID"
              value={assignedTo}
              onChange={(e) =>
                setAssignedTo(e.target.value)
              }
            />

            <br />
            <br />

            <input
              type="date"
              value={dueDate}
              onChange={(e) =>
                setDueDate(e.target.value)
              }
            />

            <br />
            <br />

            {editingTaskId ? (
              <>
                <button onClick={updateTask}>
                  Update Task
                </button>

                <button
                  onClick={cancelEdit}
                  style={{
                    marginLeft: "10px",
                  }}
                >
                  Cancel
                </button>
              </>
            ) : (
              <button onClick={createTask}>
                Create Task
              </button>
            )}
          </>
        )}

        <hr />

        <h2>Task List</h2>

        {tasks.length === 0 ? (
          <p>No Tasks Found</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              style={{
                border: "1px solid gray",
                padding: "10px",
                marginBottom: "10px",
              }}
            >
              <h3>{task.title}</h3>

              <p>{task.description}</p>

              <p>
                Project ID: {task.project_id}
              </p>

              <p>
                Assigned To: {task.assigned_to}
              </p>

              <p>
                Status: <b>{task.status}</b>
              </p>

              <p>
                Due Date: {task.due_date}
              </p>

              {role === "admin" && (
                <button
                  onClick={() =>
                    startEdit(task)
                  }
                  style={{
                    marginRight: "10px",
                  }}
                >
                  Edit Task
                </button>
              )}

              {task.status !==
                "completed" && (
                <button
                  onClick={() =>
                    markCompleted(task.id)
                  }
                  style={{
                    marginRight: "10px",
                  }}
                >
                  Mark Completed
                </button>
              )}

              {role === "admin" && (
                <button
                  onClick={() =>
                    deleteTask(
                      task.id,
                      task.title
                    )
                  }
                  style={{
                    backgroundColor: "red",
                    color: "white",
                    border: "none",
                    padding: "8px 12px",
                    cursor: "pointer",
                  }}
                >
                  Delete Task
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </>
  );
}