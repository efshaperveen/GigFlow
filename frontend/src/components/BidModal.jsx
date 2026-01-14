import { useState } from "react";
import api from "../api/axios";

export default function BidModal({ gigId, onClose }) {
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

const submit = async (e) => {
  e.preventDefault();

  if (!gigId) return;

  try {
    await api.post("/bids", {
      gigId,
      price,
      message,
    });

    onClose();
    alert("Bid submitted successfully");
  } catch (err) {
    setError(
      err.response?.data?.message ||
      "Bid failed"
    );
  }
};

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <form
        onSubmit={submit}
        className="bg-card p-6 rounded-xl w-96"
      >
        <h3 className="text-xl font-bold mb-4">
          Place Your Bid
        </h3>

        {error && (
          <p className="text-red-400 mb-3">{error}</p>
        )}

        <input
          type="number"
          placeholder="Your Price (₹)"
          className="w-full p-2 mb-3 bg-black border border-gray-700 rounded"
          required
          onChange={(e) => setPrice(e.target.value)}
        />

        <textarea
          placeholder="Proposal message"
          className="w-full p-2 mb-4 bg-black border border-gray-700 rounded"
          rows="3"
          onChange={(e) => setMessage(e.target.value)}
        />

        <div className="flex justify-between">
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400"
          >
            Cancel
          </button>

          <button className="bg-accent text-black px-4 py-1 rounded">
            Submit Bid
          </button>
        </div>
      </form>
    </div>
  );
}
