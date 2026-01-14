import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";

export default function GigBids() {
  const { gigId } = useParams();
  const [bids, setBids] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/bids/${gigId}`)
      .then((res) => setBids(res.data))
      .catch((err) =>
        setError(
          err.response?.data?.message || "Failed to load bids"
        )
      );
  }, [gigId]);

  const hire = async (bidId) => {
    try {
      await api.patch(`/bids/${bidId}/hire`);
      alert("Freelancer hired");
    } catch (err) {
      alert(
        err.response?.data?.message || "Hiring failed"
      );
    }
  };

  if (error) {
    return (
      <div className="p-6 text-red-400">
        {error}
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">
        Bids
      </h2>

      {bids.map((bid) => (
        <div
          key={bid._id}
          className="bg-card p-4 rounded-xl mb-4"
        >
          <h3 className="font-semibold">
            {bid.freelancerId.name}
          </h3>
          <p className="text-gray-400">
            {bid.message}
          </p>
          <p className="text-accent mt-2">
            ₹ {bid.price}
          </p>

          <button
            onClick={() => hire(bid._id)}
            className="mt-3 bg-accent text-black px-4 py-1 rounded"
          >
            Hire
          </button>
        </div>
      ))}
    </div>
  );
}
