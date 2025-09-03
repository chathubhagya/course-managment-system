import { useState } from "react";
import { Link } from "react-router-dom";
import "./Sidebar.css";
import { NavLink } from "react-router-dom";

function Sidebar() {
  const [openCategory, setOpenCategory] = useState(null);

  const toggleCategory = (category) => {
    setOpenCategory(openCategory === category ? null : category);
  };

  return (
    <div className="sidebar">
      <ul>
        <li>
  <NavLink
    to="/"
    className={({ isActive }) => (isActive ? "active-link" : "")}
  >
    Dashboard
  </NavLink>
</li>
        <li><Link to="/students">Students</Link></li>

        {/* Courses - acts like a header but not holding IT/SE/CS inside */}
        <li><span className="dropdown-title">Courses</span></li>

        {/* IT */}
        <li>
          <span onClick={() => toggleCategory("it")} className="dropdown-title">
            IT ▾
          </span>
          {openCategory === "it" && (
            <ul className="dropdown">
              <li><Link to="/courses/it/web-dev">Web Development</Link></li>
              <li><Link to="/courses/it/quizzes">Quizzes</Link></li>
              <li><Link to="/courses/it/mcq">MCQ</Link></li>
            </ul>
          )}
        </li>

        {/* SE */}
        <li>
          <span onClick={() => toggleCategory("se")} className="dropdown-title">
            SE ▾
          </span>
          {openCategory === "se" && (
            <ul className="dropdown">
              <li><Link to="/courses/se/software-design">Software Design</Link></li>
              <li><Link to="/courses/se/testing">Software Testing</Link></li>
            </ul>
          )}
        </li>

        {/* CS */}
        <li>
          <span onClick={() => toggleCategory("cs")} className="dropdown-title">
            CS ▾
          </span>
          {openCategory === "cs" && (
            <ul className="dropdown">
              <li><Link to="/courses/cs/ai">Artificial Intelligence</Link></li>
              <li><Link to="/courses/cs/ml">Machine Learning</Link></li>
            </ul>
          )}
        </li>

        <li><Link to="/results">Results</Link></li>
      </ul>
    </div>
  );
}

export default Sidebar;
