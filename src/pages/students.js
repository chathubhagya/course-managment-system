import React, { useState } from "react";
import "./students.css";

function Students() {
  // Initial student data
  const [students, setStudents] = useState([
    { id: 1, name: "Alice Johnson", studentId: "IT2023001", course: "IT301" },
    { id: 2, name: "Bob Smith", studentId: "SE2023002", course: "SE301" },
    { id: 3, name: "Charlie Lee", studentId: "CS2023003", course: "CS301" },
    { id: 4, name: "Diana King", studentId: "IT2023004", course: "IT302" },
  ]);

  // State for form inputs
  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [course, setCourse] = useState("");

  // Handle form submission
  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!name || !studentId || !course) return; // simple validation

    const newStudent = {
      id: students.length + 1, // auto increment ID
      name,
      studentId,
      course,
    };

    setStudents([...students, newStudent]); // add new student
    setName(""); // reset form
    setStudentId("");
    setCourse("");
  };

  return (
    <div className="students-page">
    

      {/* Registration Form */}
      <div className="students-form-card">
        <h2>Register New Student</h2>
        <form onSubmit={handleAddStudent}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Student ID"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          />
          <input
            type="text"
            placeholder="Course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          />
          <button type="submit">Add Student</button>
        </form>
      </div>

      {/* Students Table */}
      <div className="students-table-card">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Student ID</th>
              <th>Enrolled Course</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.studentId}</td>
                <td>{student.course}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Students;