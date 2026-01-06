// frontend/src/pages/AiAgent.jsx
"use client";
import { useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

export default function AiAgent() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const { user } = useSelector((state) => state.user);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    setResult(null);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/ai/ai-summary",
        { description: input },
        {
          headers: {
            Authorization: `Bearer ${user?.token}`,
          },
        }
      );
      setResult(response.data.ai);
    } catch (error) {
      console.error("AI Error:", error);
      alert("Failed to fetch AI response");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4 text-foreground">
        🤖 AI Agent — Ticket Analyzer
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe your issue or ticket here..."
          rows={5}
          className="w-full p-3 rounded-lg border border-border bg-muted text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition-colors"
        >
          {loading ? "Analyzing..." : "Generate AI Analysis"}
        </button>
      </form>

      {result && (
        <div className="mt-6 p-5 border border-border rounded-lg bg-card shadow-sm space-y-2 max-w-2xl">
          <h2 className="text-lg font-semibold text-foreground mb-2">
            AI Analysis Result
          </h2>
          <p>
            <strong>Summary:</strong> {result.summary}
          </p>
          <p>
            <strong>Sentiment:</strong> {result.sentiment}
          </p>
          <p>
            <strong>Urgency:</strong> {result.urgency}
          </p>
          <p>
            <strong>Recommendation:</strong> {result.recommendation}
          </p>
        </div>
      )}
    </div>
  );
}
