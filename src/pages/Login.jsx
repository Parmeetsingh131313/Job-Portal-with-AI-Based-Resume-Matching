import "./Login.css";

import React, { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Login Successful\nEmail: ${email}`);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Left Section */}
        <div className="login-left">
          <h2>Welcome Back 👋</h2>
          <p>Access your account and explore new opportunities</p>
          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="form-options">
              <div>
                <input type="checkbox" id="remember" />
                <label htmlFor="remember"> Remember Me</label>
              </div>
              <a href="#" className="forgot-link">
                Forgot Password?
              </a>
            </div>

            <button type="submit" className="login-btn">
              Login
            </button>

            <p className="signup-text">
              Don’t have an account?{" "}
              <a href="#" className="signup-link">
                Sign Up
              </a>
            </p>
          </form>
        </div>

        {/* Right Section */}
        <div className="login-right">
          <div className="overlay"></div>
          <div className="login-text">
            <h1>Find Your Dream Job</h1>
            <p>
              Discover top companies, connect with professionals, and apply to
              jobs that fit your skills.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
