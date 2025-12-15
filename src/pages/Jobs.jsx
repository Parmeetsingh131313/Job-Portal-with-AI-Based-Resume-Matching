import "./Jobs.css";

import React, { useState } from "react";

function Jobs() {
  const [searchTerm, setSearchTerm] = useState("");

  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "TechSoft Pvt Ltd",
      location: "Noida, India",
      type: "Full-time",
      salary: "₹8-12 LPA",
      desc: "Build and maintain React-based web applications with responsive design."
    },
    {
      id: 2,
      title: "Backend Developer",
      company: "Innova Systems",
      location: "Gurgaon, India",
      type: "Hybrid",
      salary: "₹10-14 LPA",
      desc: "Develop APIs and handle databases using Node.js, Express, and MongoDB."
    },
    {
      id: 3,
      title: "AI Engineer",
      company: "SmartHire AI",
      location: "Remote",
      type: "Remote",
      salary: "₹15-22 LPA",
      desc: "Work with TensorFlow.js and NLP APIs to power AI-based job matching."
    },
    {
      id: 4,
      title: "UI/UX Designer",
      company: "VisionWorks",
      location: "Bangalore, India",
      type: "On-site",
      salary: "₹6-10 LPA",
      desc: "Design modern, intuitive interfaces for responsive web apps."
    }
  ];

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="jobs-page">
      <div className="search-section">
        <h2>Find Your Perfect Job</h2>
        <p>Search from hundreds of opportunities across industries</p>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by title or keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button>Search</button>
        </div>
      </div>

      <div className="jobs-list">
        {filteredJobs.map((job) => (
          <div className="job-card" key={job.id}>
            <div className="job-header">
              <h3>{job.title}</h3>
              <span className="job-type">{job.type}</span>
            </div>
            <p className="company">{job.company}</p>
            <p className="location">{job.location}</p>
            <p className="desc">{job.desc}</p>
            <div className="job-footer">
              <span className="salary">{job.salary}</span>
              <button className="apply-btn">Apply Now</button>
            </div>
          </div>
        ))}
        {filteredJobs.length === 0 && (
          <p className="no-results">No jobs found. Try another keyword.</p>
        )}
      </div>
    </div>
  );
}

export default Jobs;
