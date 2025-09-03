import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { CoursesData } from "../CourseData"; // import your course data
import "./courses.css";
import "./SingleCourse.css"

function SingleCourse() {
  const { category, code } = useParams(); // e.g. IT / web-dev
  const course = CoursesData[code]; // Get course details from your data
  const [selected, setSelected] = useState({});
  const [submitted, setSubmitted] = useState(false);

  if (!course) {
    return <p>Course details not available.</p>;
  }

  const handleOptionChange = (qIndex, option) => {
    setSelected({ ...selected, [qIndex]: option });
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div className="courses-page">
      <h1 className="courses-title">{course.title}</h1>

      {/* Description */}
      <p className="course-description">{course.description}</p>

      {/* Learning Steps */}
      {course.learnSteps && course.learnSteps.length > 0 && (
        <div className="learning-steps">
          <h3>Learning Steps</h3>
          <ol>
            {course.learnSteps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      )}

      {/* External Resource */}
      {course.learningSource && (
        <p>
          <strong>Learn more: </strong>
          <a href={course.learningSource} target="_blank" rel="noreferrer">
            {course.learningSource}
          </a>
        </p>
      )}

      {/* Quiz */}
      {course.quiz && course.quiz.length > 0 ? (
        <div className="quiz-section">
          <h3>Quiz</h3>
          {course.quiz.map((q, index) => (
            <div key={index} className="quiz-question">
              <h4>{q.q}</h4>
              {q.options.map((opt) => (
                <label key={opt} className="quiz-option">
                  <input
                    type="radio"
                    name={`q-${index}`}
                    value={opt}
                    checked={selected[index] === opt}
                    onChange={() => handleOptionChange(index, opt)}
                    disabled={submitted}
                  />
                  {opt}
                </label>
              ))}
              {submitted && (
                <p
                  className={
                    selected[index] === q.answer ? "correct" : "wrong"
                  }
                >
                  {selected[index] === q.answer
                    ? "✅ Correct!"
                    : `❌ Wrong! Correct Answer: ${q.answer}`}
                </p>
              )}
            </div>
          ))}
          {!submitted && (
            <button className="submit-btn" onClick={handleSubmit}>
              Submit Quiz
            </button>
          )}
        </div>
      ) : (
        <p>No quiz available for this course.</p>
      )}
    </div>
  );
}

export default SingleCourse;
