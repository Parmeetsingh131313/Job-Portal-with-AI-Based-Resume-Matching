import "./Register.css";

import React from "react";

const Register = () => {
  return (
    <div className="register-page">
      <div className="register-container">
        {/* LEFT IMAGE SIDE */}
        <div className="register-left">
          <div className="overlay"></div>
          <div className="register-text">
            <h1>Join JobMatch Today</h1>
            <p>
              Create your profile and let our AI match you to the best jobs that fit
              your skills and career goals.
            </p>
          </div>
        </div>

        {/* RIGHT FORM SIDE */}
        <div className="register-right">
          <h2>Create Account</h2>
          <p>Start your journey with the best opportunities.</p>

          <form>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="Enter your full name" required />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" placeholder="Enter your email" required />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input type="password" placeholder="Enter your password" required />
            </div>

            <div className="form-group">
              <label>Confirm Password</label>
              <input type="password" placeholder="Re-enter your password" required />
            </div>

            <div className="form-group">
              <label>Register As</label>
              <select>
                <option>Job Seeker</option>
                <option>Employer</option>
              </select>
            </div>

            <button type="submit" className="register-btn">Sign Up</button>
          </form>

          {/* ✅ THIS SHOULD BE OUTSIDE THE FORM */}
          <p className="login2-text">
            Already have an account?{" "}
            <a href="/login" className="login2-link">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
