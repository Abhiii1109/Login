import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-6">
      <div className="bg-white p-10 rounded-3xl shadow-2xl max-w-md w-full text-center">
        <h1 className="text-3xl font-extrabold mb-6 text-gray-900">Welcome, {user.email}!</h1>
        <button
          onClick={handleLogout}
          className="w-full mb-6 py-3 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition"
        >
          Logout
        </button>
        <Link
          to="/cart"
          className="inline-block w-full py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition"
        >
          Go to Cart
        </Link>
      </div>
    </div>
  );
}
