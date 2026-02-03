import { useNavigate } from "react-router-dom";
import FloatingInput from "../components/FloatingInput";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { API_ENDPOINTS } from "../config/api";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      const res = await fetch(API_ENDPOINTS.LOGIN, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      console.log("LOGIN RESPONSE:", data);

      if (!res.ok || !data.token || !data.user) {
        setError(data.error || "Login failed");
        return;
      }

      login(data.user, data.token);

      navigate(data.user.role === "elder" ? "/elder" : "/caregiver");
    } catch (err) {
      console.error("LOGIN ERROR:", err);
      setError("Server error");
    }
  };

  return (
    <div className="min-h-screen bg-white relative">
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 min-h-screen flex items-center justify-center px-6">
        <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-xl p-10">
          <button
            onClick={() => navigate("/")}
            className="text-sm text-gray-500 hover:text-gray-800 mb-6"
          >
            ← Back to home
          </button>
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">
            Welcome back
          </h1>
          <p className="text-gray-600 mb-8">Sign in to continue</p>

          <div className="space-y-6">
            <FloatingInput
              label="Email address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <FloatingInput
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-4 rounded-full font-medium transition"
              onClick={handleLogin}
            >
              Sign in
            </button>

            {error && (
              <p className="text-red-500 text-sm mt-4 text-center">{error}</p>
            )}
          </div>

          <div className="mt-8 text-sm text-gray-600 text-center">
            Don’t have an account?{" "}
            <button
              onClick={() => navigate("/register")}
              className="text-indigo-600 font-medium hover:underline"
            >
              Create one
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
