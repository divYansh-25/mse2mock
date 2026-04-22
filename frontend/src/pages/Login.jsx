// Login.jsx

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const nav = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.post(
        "https://mse2mock.onrender.com/api/login",
        form
      );

      localStorage.setItem("token", res.data.token);

      nav("/dashboard");
    } catch (error) {
      alert(
        error.response?.data?.msg || "Login Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="card auth-card">
        <h1>Student Login</h1>
        <p>Welcome back. Login to continue.</p>

        <form onSubmit={submit}>
          <input
            type="email"
            placeholder="Enter Email"
            required
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Enter Password"
            required
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <button type="submit">
            {loading ? "Please Wait..." : "Login"}
          </button>
        </form>

        <span>
          New user?{" "}
          <Link to="/">Register</Link>
        </span>
      </div>
    </div>
  );
}