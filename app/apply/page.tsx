"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ApplyPage() {
  const [types, setTypes] = useState<any[]>([]);
  const [leaveTypeId, setLeaveTypeId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  const [msg, setMsg] = useState("");
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const router = useRouter();

  useEffect(() => {
    // Hardcoded leave types for now
    setTypes([
      { id: "1", name: "Casual", description: "Casual Leave" },
      { id: "2", name: "Sick", description: "Sick Leave" },
    ]);
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");

    const res = await fetch("/api/leaves", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        leaveTypeId: leaveTypeId || types[0].id,
        startDate,
        endDate,
        reason,
      }),
    });

    const data = await res.json();
    if (!res.ok) setMsg(data.error || "Error submitting leave");
    else {
      setMsg("Leave submitted successfully!");
      router.push("/dashboard");
    }
  }

  return (
    <div className="container mt-5">
      <div className="card shadow-lg" style={{ maxWidth: "600px", margin: "0 auto" }}>
        <div className="card-header bg-primary text-white text-center">
          <h4 className="mb-0">Apply for Leave</h4>
        </div>

        <div className="card-body">
          <form onSubmit={submit}>
            {/* Leave Type */}
            <div className="mb-3">
              <label className="form-label">Leave Type</label>
              <select
                className="form-select"
                value={leaveTypeId}
                onChange={(e) => setLeaveTypeId(e.target.value)}
              >
                {types.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Start Date */}
            <div className="mb-3">
              <label className="form-label">Start Date</label>
              <input
                type="date"
                className="form-control"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>

            {/* End Date */}
            <div className="mb-3">
              <label className="form-label">End Date</label>
              <input
                type="date"
                className="form-control"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>

            {/* Reason */}
            <div className="mb-3">
              <label className="form-label">Reason</label>
              <textarea
                className="form-control"
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Explain the reason for leave"
              ></textarea>
            </div>

            {/* Button */}
            <button type="submit" className="btn btn-primary w-100">
              Submit Leave Application
            </button>

            {/* Message */}
            {msg && (
              <div className="alert alert-info text-center mt-3">{msg}</div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
