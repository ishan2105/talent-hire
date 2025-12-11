import React, { useState } from "react";

export default function MockInterview() {
  const [selectedRole, setSelectedRole] = useState("Frontend Developer");
  const [conversation, setConversation] = useState([
    { from: "ai", text: "Welcome to your mock interview! Tell me about yourself." },
  ]);
  const [answer, setAnswer] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    if (!answer.trim()) return;

    const newConv = [
      ...conversation,
      { from: "user", text: answer },
      {
        from: "ai",
        text:
          "Thanks for your answer. (Demo response) You should try to be more specific and highlight your key projects.",
      },
    ];
    setConversation(newConv);
    setAnswer("");
  };

  return (
    <div>
      <h2>Mock Interview</h2>
      <div className="mb-3">
        <label>Select Role</label>
        <select
          className="form-control"
          value={selectedRole}
          onChange={(e) => setSelectedRole(e.target.value)}
        >
          <option>Frontend Developer</option>
          <option>Backend Developer</option>
          <option>Full Stack Developer</option>
          <option>Java Developer</option>
        </select>
      </div>

      <div className="border p-3 mb-3" style={{ height: "300px", overflowY: "auto" }}>
        {conversation.map((msg, index) => (
          <div
            key={index}
            className={msg.from === "ai" ? "text-start mb-2" : "text-end mb-2"}
          >
            <span
              className={
                msg.from === "ai"
                  ? "badge bg-secondary"
                  : "badge bg-primary"
              }
            >
              {msg.from === "ai" ? "Talent Hire AI" : "You"}
            </span>
            <p className="mt-1">{msg.text}</p>
          </div>
        ))}
      </div>

      <form onSubmit={handleSend}>
        <div className="mb-2">
          <textarea
            className="form-control"
            rows="3"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Type your answer here..."
          />
        </div>
        <button className="btn btn-primary">Send Answer</button>
      </form>
    </div>
  );
}
