import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <nav className="flex justify-between items-center p-4 border-b border-gray-800">
      <h1 className="text-xl font-bold text-accent">
        GigFlow
      </h1>

      <div className="flex gap-4 items-center">
        <Link to="/" className="hover:text-accent">
          Gigs
        </Link>

        <Link to="/create" className="hover:text-accent">
          Post Job
        </Link>

        <button
          onClick={logout}
          className="text-sm text-red-400 hover:underline"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
