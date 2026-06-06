"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";

export default function ProjectMembersPage() {
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [assignments, setAssignments] = useState([]);

  const [selectedUser, setSelectedUser] =
    useState("");

  const [selectedProject, setSelectedProject] =
    useState("");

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
      const token =
        localStorage.getItem("token");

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

      const assignmentsRes =
        await axios.get(
          "http://127.0.0.1:8000/project-members/",
          config
        );

      setUsers(usersRes.data);
      setProjects(projectsRes.data);
      setAssignments(assignmentsRes.data);
    } catch (error) {
      console.log(error);
    }
  };

  const assignUser = async () => {
    try {
      const token =
        localStorage.getItem("token");

      await axios.post(
        "http://127.0.0.1:8000/project-members/",
        {
          project_id: Number(
            selectedProject
          ),
          user_id: Number(
            selectedUser
          ),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(
        "User Assigned Successfully"
      );

      setSelectedProject("");
      setSelectedUser("");

      loadData();
    } catch (error) {
      console.log(error);
      alert("Assignment Failed");
    }
  };

  const deleteAssignment = async (
    assignmentId
  ) => {
    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this assignment?"
      );

    if (!confirmDelete) {
      return;
    }

    try {
      const token =
        localStorage.getItem("token");

      await axios.delete(
        `http://127.0.0.1:8000/project-members/${assignmentId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(
        "Assignment Deleted Successfully"
      );

      loadData();
    } catch (error) {
      console.log(error);
      alert(
        "Failed to delete assignment"
      );
    }
  };

  const getUserName = (id) => {
    const user = users.find(
      (u) => u.id === id
    );

    return user ? user.name : id;
  };

  const getProjectName = (id) => {
    const project = projects.find(
      (p) => p.id === id
    );

    return project ? project.name : id;
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h1>Project Members</h1>

        <hr />

        <h2>Assign User to Project</h2>

        <select
          value={selectedProject}
          onChange={(e) =>
            setSelectedProject(
              e.target.value
            )
          }
        >
          <option value="">
            Select Project
          </option>

          {projects.map((project) => (
            <option
              key={project.id}
              value={project.id}
            >
              {project.name}
            </option>
          ))}
        </select>

        <br />
        <br />

        <select
          value={selectedUser}
          onChange={(e) =>
            setSelectedUser(
              e.target.value
            )
          }
        >
          <option value="">
            Select User
          </option>

          {users.map((user) => (
            <option
              key={user.id}
              value={user.id}
            >
              {user.name}
            </option>
          ))}
        </select>

        <br />
        <br />

        <button onClick={assignUser}>
          Assign User
        </button>

        <hr />

        <h2>Assignments List</h2>

        {assignments.length === 0 ? (
          <p>No assignments found</p>
        ) : (
          assignments.map(
            (assignment) => (
              <div
                key={assignment.id}
                style={{
                  border:
                    "1px solid gray",
                  padding: "10px",
                  marginBottom:
                    "10px",
                }}
              >
                <h3>
                  Project:{" "}
                  {getProjectName(
                    assignment.project_id
                  )}
                </h3>

                <p>
                  User:{" "}
                  {getUserName(
                    assignment.user_id
                  )}
                </p>

                <button
                  onClick={() =>
                    deleteAssignment(
                      assignment.id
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
                  Delete Assignment
                </button>
              </div>
            )
          )
        )}
      </div>
    </>
  );
}