import React from "react";

export default function FeedbackHistory() {
  // abhi demo data
  const feedbacks = [
    {
      id: 1,
      role: "Frontend Developer",
      strengths: "Good understanding of React basics.",
      weaknesses: "Needs improvement in explaining state management.",
      suggestions: "Revise React hooks and give more structured answers.",
      date: "2025-01-01",
    },
  ];

  return (
    <div>
      <h2>Feedback History</h2>
      {feedbacks.length === 0 && <p>No feedback yet.</p>}
      {feedbacks.map((fb) => (
        <div key={fb.id} className="card mb-3">
          <div className="card-body">
            <h5>{fb.role} Interview</h5>
            <p><strong>Date:</strong> {fb.date}</p>
            <p><strong>Strengths:</strong> {fb.strengths}</p>
            <p><strong>Weaknesses:</strong> {fb.weaknesses}</p>
            <p><strong>Suggestions:</strong> {fb.suggestions}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
