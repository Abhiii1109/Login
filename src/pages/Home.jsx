import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-6">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-10 text-center">
        <h1 className="text-4xl font-extrabold mb-6 text-blue-600">Welcome to Shop!</h1>
        <div className="flex justify-center space-x-6">
          <Link
            to="/login"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg text-lg font-semibold shadow-md hover:bg-blue-700 transition"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="px-6 py-3 bg-green-600 text-white rounded-lg text-lg font-semibold shadow-md hover:bg-green-700 transition"
          >
            Signup
          </Link>
        </div>
      </div>
    </div>
  );
}
