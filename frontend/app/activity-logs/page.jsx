"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";

export default function ActivityLogsPage() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://127.0.0.1:8000/activity-logs/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setLogs(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load logs");
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h1>Activity Logs</h1>

        <hr />

        {logs.length === 0 ? (
          <p>No activity found</p>
        ) : (
          logs.map((log) => (
            <div
              key={log.id}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                marginBottom: "10px",
                borderRadius: "10px",
                backgroundColor: "white",
              }}
            >
              <h3>{log.user_name}</h3>

              <p>
                <b>Action:</b> {log.action}
              </p>

              <p>
                <b>Date:</b>{" "}
                {new Date(
                  log.created_at
                ).toLocaleString()}
              </p>
            </div>
          ))
        )}
      </div>
    </>
  );
}