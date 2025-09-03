import React, { useState } from "react";
import "./results.css";

function Results() {
  // Example data: 3rd & 4th year courses
  const [results] = useState({
    "3rd Year - Semester 1": [
      { code: "CS301", name: "Database Systems", grade: "A", description: "Relational databases" },
      { code: "CS302", name: "Operating Systems", grade: "B+", description: "OS fundamentals" },
      { code: "CS303", name: "Computer Networks", grade: "A-", description: "Networking principles" },
      { code: "CS304", name: "Software Engineering", grade: "B", description: "Software lifecycle" },
      { code: "CS305", name: "Web Development", grade: "A", description: "Frontend & backend" },
    ],
    "3rd Year - Semester 2": [
      { code: "CS306", name: "Artificial Intelligence", grade: "A-", description: "AI basics" },
      { code: "CS307", name: "Compiler Design", grade: "B+", description: "Compiler theory" },
      { code: "CS308", name: "Mobile Computing", grade: "B", description: "Mobile systems" },
      { code: "CS309", name: "Data Mining", grade: "A", description: "Knowledge discovery" },
      { code: "CS310", name: "UI/UX Design", grade: "A-", description: "Design principles" },
    ],
    "4th Year - Semester 1": [
      { code: "CS401", name: "Cloud Computing", grade: "B+", description: "Cloud platforms" },
      { code: "CS402", name: "Machine Learning", grade: "A", description: "ML algorithms" },
      { code: "CS403", name: "Big Data Analytics", grade: "A-", description: "Big data tools" },
      { code: "CS404", name: "Cyber Security", grade: "B", description: "Security principles" },
      { code: "CS405", name: "Internet of Things", grade: "A", description: "IoT applications" },
    ],
    "4th Year - Semester 2": [
      { code: "CS406", name: "Deep Learning", grade: "A-", description: "Neural networks" },
      { code: "CS407", name: "Project Management", grade: "B+", description: "Agile & Scrum" },
      { code: "CS408", name: "Blockchain", grade: "B", description: "Blockchain basics" },
      { code: "CS409", name: "Research Methods", grade: "A", description: "Academic writing" },
      { code: "CS410", name: "Final Year Project", grade: "A", description: "Capstone project" },
    ],
  });

  // Grade to GPA mapping
  const gradePoints = {
    "A": 4.0,
    "A-": 3.7,
    "B+": 3.3,
    "B": 3.0,
    "B-": 2.7,
    "C+": 2.3,
    "C": 2.0,
    "C-": 1.7,
    "D": 1.0,
    "F": 0.0,
  };

  // Calculate totals
  const allCourses = Object.values(results).flat();
  const totalCredits = allCourses.length; // Assume each course = 1 credit
  const gpa = (
    allCourses.reduce((sum, c) => sum + (gradePoints[c.grade] || 0), 0) /
    totalCredits
  ).toFixed(2);

  return (
    <div className="results-page">
      <h2>Results</h2>
      {Object.keys(results).map((semester) => (
        <div key={semester} className="semester-section">
          <h3>{semester}</h3>
          <table className="results-table">
            <thead>
              <tr>
                <th>Course Code</th>
                <th>Course Name</th>
                <th>Grade</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {results[semester].map((course, index) => (
                <tr key={index}>
                  <td>{course.code}</td>
                  <td>{course.name}</td>
                  <td>{course.grade}</td>
                  <td>{course.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}

      {/* Totals */}
      <div className="results-summary">
        <p><strong>Total Courses:</strong> {totalCredits}</p>
        <p><strong>Overall GPA:</strong> {gpa}</p>
      </div>
    </div>
  );
}

export default Results;
