import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="text-center">
      <h1>Welcome to Talent Hire</h1>
      <p className="mt-3">
        AI-powered mock interviews and resume analysis to level up your career.
      </p>
      <div className="mt-4">
        <Link to="/register" className="btn btn-primary me-2">
          Get Started
        </Link>
        <Link to="/login" className="btn btn-outline-secondary">
          Already have an account? Login
        </Link>
      </div>
    </div>
  );
}
