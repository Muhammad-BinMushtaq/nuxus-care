import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const CATEGORIES = [
  "Maintenance issue",
  "Security concern",
  "Noise / disturbance",
  "Utility problem (water/electricity)",
  "Cleanliness & hygiene",
  "Other",
];

const PRIORITIES = ["low", "medium", "high"];

export default function NewComplaint() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [priority, setPriority] = useState("medium");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!title || !description) {
      setError("Title and description are required");
      return;
    }

    try {
      await api.post("/complaints", {
        title,
        category,
        priority,
        description,
      });
      navigate("/complaints");
    } catch (err) {
      setError("Failed to create complaint");
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center pt-10">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-lg">
        <h2 className="text-xl font-semibold mb-4">New Complaint</h2>
        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm font-medium">Title</label>
            <input
              className="w-full border rounded-md px-3 py-2 mt-1"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Short summary of your complaint"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Category</label>
            <select
              className="w-full border rounded-md px-3 py-2 mt-1"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Priority</label>
            <select
              className="w-full border rounded-md px-3 py-2 mt-1"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Description</label>
            <textarea
              className="w-full border rounded-md px-3 py-2 mt-1"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explain the issue in detail..."
            />
          </div>

          <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
            Submit Complaint
          </button>
        </form>
      </div>
    </div>
  );
}
