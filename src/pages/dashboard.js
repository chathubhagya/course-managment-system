import React, { useState } from "react";
import "./dashboard.css";

function Dashboard() {
  // Static course list
  const [courses, setCourses] = useState([
    { id: 1, code: "CS101", title: "Introduction to Programming" },
    { id: 2, code: "CS102", title: "Data Structures" },
    { id: 3, code: "CS103", title: "Algorithms" },
    { id: 4, code: "CS104", title: "Database Systems" },
    { id: 5, code: "CS105", title: "Web Development" },
  ]);

  const [code, setCode] = useState("");
  const [title, setTitle] = useState("");

  // Handle adding a new course
  const handleAddCourse = (e) => {
    e.preventDefault();
    if (!code || !title) return;

    const newCourse = { id: courses.length + 1, code, title };
    setCourses([...courses, newCourse]);
    setCode("");
    setTitle("");
  };

  return (
    <div className="dashboard-page">
      {/* Stats Section */}
      <div className="stats-grid">
        <div className="card card-blue">
          <h3>Total Courses</h3>
          <p>{courses.length}</p>
        </div>
        <div className="card card-green">
          <h3>Students</h3>
          <p>120</p>
        </div>
        <div className="card card-red">
          <h3>Results</h3>
          <p>45</p>
        </div>
      </div>

      {/* Add Course Form */}
      <div className="course-form-card">
        <h3>Add New Course</h3>
        <form onSubmit={handleAddCourse}>
          <input
            type="text"
            placeholder="Course Code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <input
            type="text"
            placeholder="Course Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button type="submit">Add Course</button>
        </form>
      </div>

      {/* Courses Table */}
      <div className="table-card">
        <h3>Available Courses</h3>
        <table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Title</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c.id}>
                <td>{c.code}</td>
                <td>{c.title}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;
