import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/dashboard";
import Students from "./pages/students";
import Courses from "./pages/courses";
import Results from "./pages/results";
import CourseDetails from "./pages/CourseDetails";
import SingleCourse from "./pages/SingleCourse";
import Footer from "./components/Footer";   // ✅ import Footer

import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <Sidebar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:category" element={<CourseDetails />} />
          <Route path="/courses/:category/:code" element={<SingleCourse />} />
          <Route path="/results" element={<Results />} />
        </Routes>
      </div>
      <Footer />   {/* ✅ footer always visible at bottom */}
    </Router>
  );
}

export default App;
