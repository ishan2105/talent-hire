import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <div>
      <h2>Hi, {user.name} 👋</h2>
      <p className="text-muted">
        Welcome to your Talent Hire dashboard. What would you like to do today?
      </p>

      <div className="row mt-4">
        <div className="col-md-4 mb-3">
          <div className="card h-100">
            <div className="card-body">
              <h5>Upload / Update Resume</h5>
              <p>Upload your latest resume for analysis.</p>
              <Link to="/resume-upload" className="btn btn-primary">
                Go to Resume Upload
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card h-100">
            <div className="card-body">
              <h5>Start Mock Interview</h5>
              <p>Practice interview based on your resume & job role.</p>
              <Link to="/mock-interview" className="btn btn-primary">
                Start Interview
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card h-100">
            <div className="card-body">
              <h5>View Feedback</h5>
              <p>See your previous interview feedback & insights.</p>
              <Link to="/feedback-history" className="btn btn-primary">
                View Feedback
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
