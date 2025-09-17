import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Cart from "./components/Cart";
import PrivateRoute from "./components/PrivateRoute";
import "./index.css";


function AuthenticatedRedirect({ children }) {
  const { user } = useAuth();
  return user ? <Navigate to="/dashboard" /> : children;
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/login"
            element={
              <AuthenticatedRedirect>
                <Login />
              </AuthenticatedRedirect>
            }
          />
          <Route
            path="/signup"
            element={
              <AuthenticatedRedirect>
                <Signup />
              </AuthenticatedRedirect>
            }
          />
          <Route element={<PrivateRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/cart" element={<Cart />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}
