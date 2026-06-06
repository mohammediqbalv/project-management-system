"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";

export default function ProjectProgressPage() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://127.0.0.1:8000/projects/progress",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setProjects(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load project progress");
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h1>Project Progress Dashboard</h1>

        <hr />

        {projects.length === 0 ? (
          <p>No Projects Found</p>
        ) : (
          projects.map((project) => (
            <div
              key={project.project_id}
              style={{
                border: "1px solid #ddd",
                padding: "20px",
                marginBottom: "20px",
                borderRadius: "10px",
                backgroundColor: "white",
              }}
            >
              <h2>{project.project_name}</h2>

              <p>
                <b>Total Tasks:</b>{" "}
                {project.total_tasks}
              </p>

              <p>
                <b>Completed Tasks:</b>{" "}
                {project.completed_tasks}
              </p>

              <p>
                <b>Progress:</b>{" "}
                {project.progress}%
              </p>

              <div
                style={{
                  width: "100%",
                  height: "25px",
                  backgroundColor: "#ddd",
                  borderRadius: "20px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${project.progress}%`,
                    height: "100%",
                    backgroundColor: "#22c55e",
                    textAlign: "center",
                    color: "white",
                    fontWeight: "bold",
                  }}
                >
                  {project.progress}%
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}