// Register.jsx

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const nav = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    course: "",
  });

  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await axios.post("https://mse2mock.onrender.com/api/register", form);

      alert("Registration Successful");
      nav("/login");
    } catch (error) {
      alert(
        error.response?.data?.msg || "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="card auth-card">
        <h1>Create Account</h1>
        <p>Register as a student.</p>

        <form onSubmit={submit}>
          <input
            type="text"
            placeholder="Full Name"
            required
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            type="email"
            placeholder="Email"
            required
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Course"
            required
            value={form.course}
            onChange={(e) =>
              setForm({ ...form, course: e.target.value })
            }
          />

          <button type="submit">
            {loading ? "Please Wait..." : "Register"}
          </button>
        </form>

        <span>
          Already have account?{" "}
          <Link to="/login">Login</Link>
        </span>
      </div>
    </div>
  );
}