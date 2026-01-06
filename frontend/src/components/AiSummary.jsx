import { useState } from "react";
import axios from "axios";

export default function AiSummary() {
  const [description, setDescription] = useState("");
  const [aiResult, setAiResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!description.trim()) return alert("Please enter a ticket description!");
    setLoading(true);
    setAiResult(null);

    try {
      const token = localStorage.getItem("token"); // user/admin token stored after login
      const res = await axios.post(
        "http://localhost:5000/api/ai/ai-summary",
        { description },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setAiResult(res.data.ai);
    } catch (err) {
      console.error(err);
      alert("AI processing failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-md p-6 space-y-4">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
        🤖 AI Summary Generator
      </h2>

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Describe the issue here..."
        className="w-full p-3 border rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100"
        rows={4}
      />

      <button
        onClick={handleGenerate}
        disabled={loading}
        className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-5 py-2 rounded-lg hover:opacity-90 disabled:opacity-60"
      >
        {loading ? "Generating..." : "Generate AI Summary"}
      </button>

      {aiResult && (
        <div className="mt-4 border-t pt-4">
          <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-200">
            AI Insights:
          </h3>
          <p>
            <strong>Summary:</strong> {aiResult.summary}
          </p>
          <p>
            <strong>Sentiment:</strong> {aiResult.sentiment}
          </p>
          <p>
            <strong>Urgency:</strong> {aiResult.urgency}
          </p>
          <p>
            <strong>Recommendation:</strong> {aiResult.recommendation}
          </p>
        </div>
      )}
    </div>
  );
}
