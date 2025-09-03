import React from "react";
import { Link } from "react-router-dom";
import { CoursesData } from "../CourseData";
import "./courses.css";

function Courses() {
  const courseCodes = Object.keys(CoursesData);

  return (
    <div className="courses-page">
      <h1 className="courses-title">Available Courses</h1>
      <div className="courses-grid">
        {courseCodes.map((code) => {
          const course = CoursesData[code];
          return (
            <div key={code} className="course-card">
              <h3>{course.title}</h3>
              <p>
                <a href={course.learningSource} target="_blank" rel="noopener noreferrer">
                  Learning Source
                </a>
              </p>
              <p>Click below to see course details & quiz</p>
              <Link to={`/courses/category/${code}`}>View {course.title} →</Link>
              <div className="quiz-mcq-buttons">
                <button>Take Quiz</button>
                <button>MCQs</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Courses;
