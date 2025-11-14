"use client";
import { useEffect, useState } from "react";

export default function AdminPage() {
  const [leaves, setLeaves] = useState<any[]>([]);
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  useEffect(() => {
    if (!token) return;
    fetch("/api/admin/leaves", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then(setLeaves);
  }, [token]);

  async function update(
    leaveId: string,
    status: "APPROVED" | "REJECTED"
  ) {
    const res = await fetch("/api/admin/leaves", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ leaveId, status }),
    });

    const data = await res.json();
    if (!res.ok) alert(data.error || "Error");
    else {
      setLeaves((prev) =>
        prev.map((l) => (l.id === leaveId ? { ...l, status } : l))
      );
    }
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Admin - Leave Management</h2>

      <div className="card">
        <div className="card-header bg-dark text-white">
          <h5 className="mb-0">All Leave Requests</h5>
        </div>
        <div className="card-body">
          {leaves.length === 0 ? (
            <p className="text-muted">No leave requests found.</p>
          ) : (
            <table className="table table-bordered table-striped">
              <thead className="table-dark">
                <tr>
                  <th>Employee</th>
                  <th>Leave Type</th>
                  <th>Start</th>
                  <th>End</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {leaves.map((l) => (
                  <tr key={l.id}>
                    <td>{l.user?.name || "Unknown"}</td>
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

                    <td>
                      {l.status === "PENDING" ? (
                        <>
                          <button
                            className="btn btn-success btn-sm me-2"
                            onClick={() => update(l.id, "APPROVED")}
                          >
                            Approve
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => update(l.id, "REJECTED")}
                          >
                            Reject
                          </button>
                        </>
                      ) : (
                        <span className="text-muted">No actions</span>
                      )}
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
