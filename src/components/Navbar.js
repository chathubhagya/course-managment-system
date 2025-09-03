import React, { useState } from "react";
import "./Navbar.css";
import logo from "../logo.png"; // <-- import the image (relative to Navbar.js)


function Navbar() {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className="navbar">
      {/* Left side */}
      <div className="navbar-left">
        <img src={logo} alt="Logo" className="logo" /> {/* use the imported image */}

        <h2 className="navbar-title">UniversityCM</h2>
      </div>

              {/* Center - Search Bar */}
      <div className="navbar-right">
        <div className="search-box">
          <input type="text" placeholder="Search..." />
          <i className="fas fa-search search-icon"></i>
        </div>
      </div>

      {/* Right side */}
      <div className="navbar-right">
        {/* Icons in one line */}
        <i className="fas fa-envelope icon" title="Messages"></i>
        <i className="fas fa-bell icon" title="Notifications"></i>



        {/* Profile */}
        <div
          className="profile-section"
          onClick={() => setShowDropdown(!showDropdown)}
        >
          <i className="fas fa-user-circle icon" title="Profile"></i>
          <span className="profile-name"></span>

          {/* Dropdown */}
          {showDropdown && (
            <div className="profile-dropdown">
              <button>Profile</button>
              <button>Settings</button>
              <button className="logout-btn">Logout</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
