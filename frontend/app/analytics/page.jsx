"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";

export default function AnalyticsPage() {
  const [dashboard, setDashboard] = useState(null);
  const [developers, setDevelopers] = useState([]);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const token = localStorage.getItem("token");

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const dashboardRes = await axios.get(
        "http://127.0.0.1:8000/analytics/dashboard",
        config
      );

      const developersRes = await axios.get(
        "http://127.0.0.1:8000/analytics/top-developers",
        config
      );

      setDashboard(dashboardRes.data);
      setDevelopers(developersRes.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load analytics");
    }
  };

  if (!dashboard) {
    return (
      <>
        <Navbar />
        <div style={{ padding: "20px" }}>
          <h2>Loading Analytics...</h2>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h1>Analytics Dashboard</h1>

        <hr />

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          <div
            style={{
              background: "#2563eb",
              color: "white",
              padding: "20px",
              width: "220px",
              borderRadius: "10px",
            }}
          >
            <h3>Total Users</h3>
            <h1>{dashboard.total_users}</h1>
          </div>

          <div
            style={{
              background: "#16a34a",
              color: "white",
              padding: "20px",
              width: "220px",
              borderRadius: "10px",
            }}
          >
            <h3>Total Projects</h3>
            <h1>{dashboard.total_projects}</h1>
          </div>

          <div
            style={{
              background: "#9333ea",
              color: "white",
              padding: "20px",
              width: "220px",
              borderRadius: "10px",
            }}
          >
            <h3>Total Tasks</h3>
            <h1>{dashboard.total_tasks}</h1>
          </div>

          <div
            style={{
              background: "#f59e0b",
              color: "white",
              padding: "20px",
              width: "220px",
              borderRadius: "10px",
            }}
          >
            <h3>Completed Tasks</h3>
            <h1>{dashboard.completed_tasks}</h1>
          </div>

          <div
            style={{
              background: "#dc2626",
              color: "white",
              padding: "20px",
              width: "220px",
              borderRadius: "10px",
            }}
          >
            <h3>Pending Tasks</h3>
            <h1>{dashboard.pending_tasks}</h1>
          </div>

          <div
            style={{
              background: "#0891b2",
              color: "white",
              padding: "20px",
              width: "220px",
              borderRadius: "10px",
            }}
          >
            <h3>Completion Rate</h3>
            <h1>{dashboard.completion_rate}%</h1>
          </div>
        </div>

        <hr style={{ marginTop: "40px" }} />

        <h2>Top Developers</h2>

        <table
          border="1"
          cellPadding="10"
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "20px",
          }}
        >
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Total Tasks</th>
              <th>Completed</th>
              <th>Completion Rate</th>
            </tr>
          </thead>

          <tbody>
            {developers.map((dev, index) => (
              <tr key={index}>
                <td>{dev.name}</td>
                <td>{dev.email}</td>
                <td>{dev.total_tasks}</td>
                <td>{dev.completed_tasks}</td>
                <td>{dev.completion_rate}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}