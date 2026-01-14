import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Gigs from "./pages/Gigs";
import CreateGig from "./pages/CreateGig";
import GigDetail from "./pages/GigDetail";
import GigBids from "./pages/GigBids";

function App() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-bg text-white">
      <Navbar />

      <Routes>
        {/* ---------- Public Routes ---------- */}
        <Route
          path="/login"
          element={!user ? <Login /> : <Navigate to="/" />}
        />
        <Route
          path="/register"
          element={!user ? <Register /> : <Navigate to="/" />}
        />

        {/* ---------- Protected Routes ---------- */}
        <Route
          path="/"
          element={user ? <Gigs /> : <Navigate to="/login" />}
        />

        <Route
          path="/create"
          element={user ? <CreateGig /> : <Navigate to="/login" />}
        />

        {/* Gig Detail (IMPORTANT) */}
        <Route
          path="/gigs/:id"
          element={user ? <GigDetail /> : <Navigate to="/login" />}
        />

        {/* View Bids (Client only flow) */}
        <Route
          path="/gigs/:gigId/bids"
          element={user ? <GigBids /> : <Navigate to="/login" />}
        />
      </Routes>
    </div>
  );
}

export default App;

