import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import BidModal from "../components/BidModal";
import { useAuth } from "../context/AuthContext";

export default function Gigs() {
  const [gigs, setGigs] = useState([]);
  const [query, setQuery] = useState("");
  const [selectedGig, setSelectedGig] = useState(null);

  const navigate = useNavigate();
  const { user } = useAuth(); // user._id

  useEffect(() => {
    api
      .get("/gigs?search=" + query)
      .then((res) => {
        setGigs(Array.isArray(res.data) ? res.data : []);
      })
      .catch(() => setGigs([]));
  }, [query]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Available Gigs</h2>

      <input
        placeholder="Search by title..."
        className="mb-6 p-2 bg-black border border-gray-700 rounded w-full md:w-1/3"
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="grid md:grid-cols-3 gap-4">
        {gigs.map((gig) => (
          <div key={gig._id} className="bg-card p-4 rounded-xl">
            <h3 className="font-bold">{gig.title}</h3>
            <p className="text-gray-400">{gig.description}</p>
            <p className="text-accent mt-2">₹ {gig.budget}</p>

            {!gig.isOwner ? (
              <button
                onClick={() => setSelectedGig(gig._id)}
                className="mt-3 w-full bg-accent text-black py-1 rounded"
              >
                Bid
              </button>
            ) : (
              <button
                onClick={() => navigate(`/gigs/${gig._id}`)}
                className="mt-3 w-full border border-gray-600 py-1 rounded"
              >
                View Bids
              </button>
            )}
          </div>
        ))}
      </div>
      {/* 
      BID MODAL */}
      {selectedGig && (
        <BidModal gigId={selectedGig} onClose={() => setSelectedGig(null)} />
      )}
    </div>
  );
}
