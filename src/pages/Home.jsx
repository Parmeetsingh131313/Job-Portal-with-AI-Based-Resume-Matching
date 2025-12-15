import "./Home.css";

import React from "react";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <h1>Find Your Dream Job with AI Precision</h1>
          <p>
            Our smart job-matching engine uses <strong>AI</strong> to connect the
            right candidates with the right opportunities — instantly and accurately.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Get Started</button>
            <button className="btn-secondary">Learn More</button>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Job search illustration"
          />
        </div>
      </section>

      <section className="features">
        <h2>Why Choose JobMatch?</h2>
        <div className="feature-cards">
          <div className="feature">
            <h3>AI-Based Resume Matching</h3>
            <p>
              Automatically match resumes with job descriptions to find the best fit.
            </p>
          </div>
          <div className="feature">
            <h3>Smart Dashboard</h3>
            <p>
              Personalized candidate and recruiter dashboards for easy management.
            </p>
          </div>
          <div className="feature">
            <h3>Real-Time Insights</h3>
            <p>
              Get instant analytics on job applications and candidate performance.
            </p>
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Ready to Get Started?</h2>
        <p>Join thousands of professionals finding better jobs every day.</p>
        <button className="btn-primary">Sign Up Now</button>
      </section>
    </div>
  );
}

export default Home;
