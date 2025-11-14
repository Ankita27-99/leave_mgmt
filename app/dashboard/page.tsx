"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Dashboard() {
  const [leaves, setLeaves] = useState<any[]>([]);
  const [notes, setNotes] = useState<any[]>([]);
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  useEffect(() => {
    if (!token) return;
    fetch("/api/leaves", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then(setLeaves);

    fetch("/api/notifications", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then(setNotes);
  }, [token]);

  if (!token)
    return (
      <div className="container mt-5 text-center">
        <Link href="/(auth)/login" className="btn btn-primary">
          Login
        </Link>
      </div>
    );

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Dashboard</h2>
        <div>
          <Link href="/apply" className="btn btn-success me-2">
            Apply Leave
          </Link>
          <Link href="/admin" className="btn btn-warning">
            Admin Panel
          </Link>
        </div>
      </div>

      {/* Notifications Card */}
      <div className="card mb-4">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">Notifications</h5>
        </div>
        <div className="card-body">
          {notes.length === 0 ? (
            <p className="text-muted">No notifications found.</p>
          ) : (
            <ul className="list-group">
              {notes.map((n) => (
                <li className="list-group-item" key={n.id}>
                  <strong>{n.title}</strong> — {n.message}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Leaves Card */}
      <div className="card">
        <div className="card-header bg-info text-white">
          <h5 className="mb-0">Your Leave Applications</h5>
        </div>
        <div className="card-body">
          {leaves.length === 0 ? (
            <p className="text-muted">No leave records found.</p>
          ) : (
            <table className="table table-bordered table-striped">
              <thead className="table-dark">
                <tr>
                  <th>Leave Type</th>
                  <th>Start</th>
                  <th>End</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {leaves.map((l) => (
                  <tr key={l.id}>
                    <td>{l.leaveType?.name}</td>
                    <td>{new Date(l.startDate).toLocaleDateString()}</td>
                    <td>{new Date(l.endDate).toLocaleDateString()}</td>
                    <td>
                      <span
                        className={`badge ${
                          l.status === "APPROVED"
                            ? "bg-success"
                            : l.status === "REJECTED"
                            ? "bg-danger"
                            : "bg-warning text-dark"
                        }`}
                      >
                        {l.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
