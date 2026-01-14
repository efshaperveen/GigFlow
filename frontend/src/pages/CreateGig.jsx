import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function CreateGig() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    budget: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/gigs", form);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create gig");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">
        Post a New Gig
      </h2>

      {error && (
        <p className="text-red-400 mb-4">{error}</p>
      )}

      <form onSubmit={submit} className="space-y-4">
        <input
          className="w-full p-2 bg-black border border-gray-700 rounded"
          placeholder="Gig Title"
          required
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <textarea
          className="w-full p-2 bg-black border border-gray-700 rounded"
          placeholder="Description"
          rows="4"
          required
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <input
          type="number"
          className="w-full p-2 bg-black border border-gray-700 rounded"
          placeholder="Budget (₹)"
          required
          onChange={(e) =>
            setForm({ ...form, budget: e.target.value })
          }
        />

        <button
          disabled={loading}
          className="w-full bg-accent text-black py-2 rounded font-semibold"
        >
          {loading ? "Posting..." : "Post Gig"}
        </button>
      </form>
    </div>
  );
}
