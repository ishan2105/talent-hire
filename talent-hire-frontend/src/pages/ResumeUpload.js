import React, { useState } from "react";

export default function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Abhi ke liye demo analysis
    setAnalysis(
      "Sample analysis: Your resume is good, but you should add more project details and quantify your achievements."
    );
  };

  return (
    <div>
      <h2>Resume Upload</h2>
      <form className="mt-3" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Upload Resume (PDF)</label>
          <input
            type="file"
            className="form-control"
            onChange={(e) => setFile(e.target.files[0])}
          />
        </div>
        <button className="btn btn-primary">Analyze Resume</button>
      </form>

      {analysis && (
        <div className="alert alert-info mt-3">
          <h5>Resume Analysis (Demo)</h5>
          <p>{analysis}</p>
        </div>
      )}
    </div>
  );
}

