import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function GigDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [gig, setGig] = useState(null);

  useEffect(() => {
    api.get(`/gigs/${id}`)
      .then(res => setGig(res.data))
      .catch(() => setGig(null));
  }, [id]);

  if (!gig) {
    return <div className="p-6">Loading...</div>;
  }

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold">{gig.title}</h2>
      <p className="text-gray-400 mt-2">{gig.description}</p>
      <p className="text-accent mt-4 text-xl">₹ {gig.budget}</p>
      <p className="mt-2">Status: {gig.status}</p>

      {/* PDF: Client reviews bids */}
      <button
        onClick={() => navigate(`/gigs/${gig._id}/bids`)}
        className="mt-6 bg-blue-500 px-4 py-2 rounded"
      >
        View Bids
      </button>
    </div>
  );
}
