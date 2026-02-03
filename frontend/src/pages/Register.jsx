import { useNavigate } from "react-router-dom";
import FloatingInput from "../components/FloatingInput";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { API_ENDPOINTS } from "../config/api";

function Register() {
  const navigate = useNavigate();
  const [role, setRole] = useState("elder");
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");

  const { login } = useAuth();

  const handleRegister = async () => {
    try {
      setError("");
      if (!dob || !gender || !phone || !address) {
        setError("Please complete all profile fields.");
        return;
      }
      const res = await fetch(API_ENDPOINTS.REGISTER, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          role,
          dob,
          gender,
          phone,
          address,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Registration failed");
        return;
      }

      login(data.user, data.token);

      navigate(data.user.role === "elder" ? "/elder" : "/caregiver");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  const handleNext = () => {
    setError("");
    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill all fields to continue.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setStep(2);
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
            {step === 1 ? "Create your account" : "Finish your profile"}
          </h1>
          <p className="text-gray-600 mb-8">
            {step === 1
              ? "Choose your role to get started"
              : "A few more details to complete setup"}
          </p>

          {step === 1 && (
            <>
              <div className="flex gap-4 mb-8">
                <button
                  onClick={() => setRole("elder")}
                  className={`flex-1 py-3 rounded-xl border transition
                    ${
                      role === "elder"
                        ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                        : "border-gray-200 text-gray-600 hover:bg-gray-50"
                    }
                  `}
                >
                  Elder
                </button>

                <button
                  onClick={() => setRole("caregiver")}
                  className={`flex-1 py-3 rounded-xl border transition
                    ${
                      role === "caregiver"
                        ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                        : "border-gray-200 text-gray-600 hover:bg-gray-50"
                    }
                  `}
                >
                  Caregiver
                </button>
              </div>

              <div className="space-y-6">
                <FloatingInput
                  label="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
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
                <FloatingInput
                  label="Confirm password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />

                <button
                  onClick={handleNext}
                  className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-4 rounded-full font-medium"
                >
                  Continue
                </button>

                {error && (
                  <p className="text-red-500 text-sm mt-4 text-center">
                    {error}
                  </p>
                )}
              </div>
            </>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="text-sm text-gray-500 block mb-2">
                  Date of birth
                </label>
                <input
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full bg-gray-50 rounded-xl px-5 py-4 text-gray-900 border-b-2 border-transparent focus:border-indigo-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-sm text-gray-500 block mb-2">
                  Gender
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full bg-gray-50 rounded-xl px-5 py-4 text-gray-900 border-b-2 border-transparent focus:border-indigo-500 focus:outline-none transition-colors"
                >
                  <option value="">Select gender</option>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="other">Other</option>
                  <option value="prefer_not_to_say">Prefer not to say</option>
                </select>
              </div>

              <FloatingInput
                label="Phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <FloatingInput
                label="Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />

              <button
                onClick={handleRegister}
                className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-4 rounded-full font-medium"
              >
                Create account
              </button>

              <button
                onClick={() => setStep(1)}
                className="w-full text-sm text-gray-500 hover:text-gray-800"
              >
                ← Back to account details
              </button>

              {error && (
                <p className="text-red-500 text-sm mt-4 text-center">{error}</p>
              )}
            </div>
          )}

          <div className="mt-8 text-sm text-gray-600 text-center">
            Already have an account?{" "}
            <button
              onClick={() => navigate("/login")}
              className="text-indigo-600 font-medium hover:underline"
            >
              Sign in
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
