import React from "react";
import { useParams, Link } from "react-router-dom";
import "./courses.css";

const courseDetailsData = {
  IT: [
    { code: "IT301", title: "Advanced Database Systems" },
    { code: "IT302", title: "Web Application Development" },
    { code: "IT303", title: "Software Engineering Principles" },
  ],
  SE: [
    { code: "SE301", title: "Software Project Management" },
    { code: "SE302", title: "Agile Methodologies" },
    { code: "SE303", title: "Software Testing Fundamentals" },
  ],
  CS: [
    { code: "CS301", title: "Computer Networks" },
    { code: "CS302", title: "Cybersecurity Fundamentals" },
    { code: "CS303", title: "Machine Learning" },
  ],
};

function CourseDetails() {
  const { category } = useParams(); // IT / SE / CS
  const courses = courseDetailsData[category] || [];

  return (
    <div className="courses-page">
      <h1 className="courses-title">{category} Courses</h1>
      <div className="courses-grid">
        {courses.map((course) => (
          <div key={course.code} className="course-card">
            <h3>{course.code}</h3>
            <p>{course.title}</p>
            <Link to={`/courses/${category}/${course.code}`} className="details-link">
              View Course →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CourseDetails;
