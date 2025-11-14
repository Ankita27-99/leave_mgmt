"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import "bootstrap/dist/css/bootstrap.min.css"; // <-- import bootstrap

export default function LoginPage() {
  const [email, setEmail] = useState("admin@company.test");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const res = await fetch("/api/auth", {
      method: "POST",
      body: JSON.stringify({ email, password }),
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Login failed");
      return;
    }

    localStorage.setItem("token", data.token);
    router.push("/dashboard");
  }

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ width: "380px", borderRadius: "14px" }}>
        
        <h3 className="text-center mb-3 fw-bold">Welcome Back</h3>
        <p className="text-center text-muted mb-4">Login to your account</p>

        <form onSubmit={submit}>
          <div className="mb-3 text-start">
            <label className="form-label fw-semibold">Email</label>
            <input
              value={email}
              className="form-control form-control-lg"
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
            />
          </div>

          <div className="mb-3 text-start">
            <label className="form-label fw-semibold">Password</label>
            <input
              value={password}
              className="form-control form-control-lg"
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              type="password"
            />
          </div>

          {error && (
            <div className="alert alert-danger text-center py-2">{error}</div>
          )}

          <button type="submit" className="btn btn-primary w-100 btn-lg">
            Login
          </button>
        </form>

        {/* <p className="text-muted small text-center mt-4">
          Admin: admin@company.test / password123
        </p> */}
      </div>
    </div>
  );
}
