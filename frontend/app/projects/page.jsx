"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const [editingProjectId, setEditingProjectId] =
    useState(null);

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role !== "admin") {
      alert("Access Denied");
      window.location.href = "/tasks";
      return;
    }

    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://127.0.0.1:8000/projects/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setProjects(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const createProject = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://127.0.0.1:8000/projects/",
        {
          name,
          description,
          created_by: 2,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Project Created Successfully");

      setName("");
      setDescription("");

      fetchProjects();
    } catch (error) {
      console.log(error);
      alert("Failed to create project");
    }
  };

  const startEdit = (project) => {
    setEditingProjectId(project.id);
    setName(project.name);
    setDescription(project.description);
  };

  const cancelEdit = () => {
    setEditingProjectId(null);
    setName("");
    setDescription("");
  };

  const updateProject = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://127.0.0.1:8000/projects/${editingProjectId}`,
        {
          name,
          description,
          created_by: 2,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Project Updated Successfully");

      setEditingProjectId(null);
      setName("");
      setDescription("");

      fetchProjects();
    } catch (error) {
      console.log(error);
      alert("Failed to update project");
    }
  };

  const deleteProject = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://127.0.0.1:8000/projects/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Project Deleted Successfully");

      fetchProjects();
    } catch (error) {
      console.log(error);
      alert("Failed to delete project");
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h1>Projects Management</h1>

        <hr />

        <h2>
          {editingProjectId
            ? "Edit Project"
            : "Create Project"}
        </h2>

        <input
          placeholder="Project Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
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

        {editingProjectId ? (
          <>
            <button onClick={updateProject}>
              Update Project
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
          <button onClick={createProject}>
            Create Project
          </button>
        )}

        <hr />

        <h2>Project List</h2>

        {projects.length === 0 ? (
          <p>No Projects Found</p>
        ) : (
          projects.map((project) => (
            <div
              key={project.id}
              style={{
                border: "1px solid gray",
                padding: "10px",
                marginBottom: "10px",
              }}
            >
              <h3>{project.name}</h3>

              <p>{project.description}</p>

              <small>
                Created By: {project.created_by}
              </small>

              <br />
              <br />

              <button
                onClick={() =>
                  startEdit(project)
                }
                style={{
                  marginRight: "10px",
                }}
              >
                Edit Project
              </button>

              <button
                onClick={() =>
                  deleteProject(project.id)
                }
                style={{
                  backgroundColor: "red",
                  color: "white",
                  border: "none",
                  padding: "8px 12px",
                  cursor: "pointer",
                }}
              >
                Delete Project
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );
}