// Dashboard.jsx

import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const nav = useNavigate();

  const token = localStorage.getItem("token");

  const [user, setUser] = useState(null);
  const [course, setCourse] = useState("");
  const [password, setPassword] = useState("");

  /* ---------------- Redirect if not logged in ---------------- */
  useEffect(() => {
    if (!token) {
      nav("/");
      return;
    }

    fetchProfile();
  }, []);

  /* ---------------- Get User From MongoDB ---------------- */
  const fetchProfile = async () => {
    try {
      const res = await axios.get("https://mse2mock.onrender.com/api/profile", {
        headers: {
          Authorization: token,
        },
      });

      setUser(res.data);
      setCourse(res.data.course);
    } catch (error) {
      localStorage.clear();
      nav("/");
    }
  };

  /* ---------------- Logout ---------------- */
  const logout = () => {
    localStorage.clear();
    nav("/");
  };

  /* ---------------- Update Course ---------------- */
  const updateCourse = async () => {
    try {
      await axios.put(
        "https://mse2mock.onrender.com/api/update-course",
        { course },
        {
          headers: { Authorization: token },
        }
      );

      alert("Course Updated Successfully");
      fetchProfile();
    } catch (error) {
      alert("Failed to update course");
    }
  };

  /* ---------------- Update Password ---------------- */
  const updatePassword = async () => {
    try {
      await axios.put(
        "https://mse2mock.onrender.com/api/update-password",
        {
          oldPassword: password,
          newPassword: password,
        },
        {
          headers: { Authorization: token },
        }
      );

      alert("Password Updated Successfully");
      setPassword("");
    } catch (error) {
      alert("Failed to update password");
    }
  };

  /* ---------------- Loading ---------------- */
  if (!user) {
    return (
      <div className="page">
        <h2 style={{ color: "white" }}>Loading Dashboard...</h2>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="dashboard">

        {/* Header */}
        <div className="topbar">
          <div>
            <h2>Student Portal</h2>
            <p className="subtitle">
              Welcome back, {user.name}
            </p>
          </div>

          <button className="danger" onClick={logout}>
            Logout
          </button>
        </div>

        {/* Stats */}
        <div className="stats-row">

          <div className="card stat-card">
            <h4>Total Courses</h4>
            <h2>04</h2>
            <p>Active Learning</p>
          </div>

          <div className="card stat-card">
            <h4>Attendance</h4>
            <h2>92%</h2>
            <p>Excellent</p>
          </div>

          <div className="card stat-card">
            <h4>Assignments</h4>
            <h2>07</h2>
            <p>Pending Tasks</p>
          </div>

          <div className="card stat-card">
            <h4>CGPA</h4>
            <h2>8.7</h2>
            <p>Current Score</p>
          </div>

        </div>

        {/* Main Grid */}
        <div className="grid">

          {/* Profile */}
          <div className="card">
            <h3>Student Profile</h3>

            <div className="profile-box">
              <div className="avatar">
                {user.name.charAt(0).toUpperCase()}
              </div>

              <div>
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Course:</strong> {user.course}</p>
                <p><strong>Status:</strong> Active</p>
              </div>
            </div>
          </div>

          {/* Update Course */}
          <div className="card">
            <h3>Academic Settings</h3>

            <input
              type="text"
              value={course}
              placeholder="Enter New Course"
              onChange={(e) => setCourse(e.target.value)}
            />

            <button onClick={updateCourse}>
              Save Course
            </button>
          </div>

          {/* Update Password */}
          <div className="card">
            <h3>Security Center</h3>

            <input
              type="password"
              value={password}
              placeholder="Enter New Password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={updatePassword}>
              Update Password
            </button>
          </div>

          {/* Notices */}
          <div className="card">
            <h3>Latest Notices</h3>

            <ul className="notice-list">
              <li>📌 Semester Exams start next month</li>
              <li>📌 Project Submission on Friday</li>
              <li>📌 AI Workshop this weekend</li>
              <li>📌 Check attendance status</li>
            </ul>
          </div>

          {/* Progress */}
          <div className="card">
            <h3>Learning Progress</h3>

            <p>Web Development</p>
            <div className="progress">
              <div className="fill w80"></div>
            </div>

            <p>DSA in Java</p>
            <div className="progress">
              <div className="fill w70"></div>
            </div>

            <p>Database</p>
            <div className="progress">
              <div className="fill w60"></div>
            </div>
          </div>

          {/* Schedule */}
          <div className="card">
            <h3>Today's Schedule</h3>

            <ul className="notice-list">
              <li>🕘 DBMS Class - 9:00 AM</li>
              <li>🕛 Coding Practice - 12:00 PM</li>
              <li>🕓 React Project - 4:00 PM</li>
              <li>🕖 Revision - 7:00 PM</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}