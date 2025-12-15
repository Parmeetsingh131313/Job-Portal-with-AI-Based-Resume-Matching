import "./Navbar.css";

import React, { useState } from "react";

function Navbar({ setPage }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => setPage("home")}>
        Job<span>Match</span>
      </div>

      <div
        className={`navbar-links ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(false)}
      >
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("jobs")}>Jobs</button>
        <button onClick={() => setPage("login")}>Login</button>
        <button onClick={() => setPage("register")}>Register</button>
      </div>

      <div
        className="menu-toggle"
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        ☰
      </div>
    </nav>
  );
}

export default Navbar;
