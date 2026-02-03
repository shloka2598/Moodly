import { useNavigate } from "react-router-dom";
import EmotionChart from "../components/EmotionChart";
import FloatingInput from "../components/FloatingInput";
import { useAuth } from "../context/AuthContext";
import { useState, useRef } from "react";

function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <header className="relative z-10 max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
        <div className="text-2xl font-semibold text-indigo-600">Moodly</div>
        <div className="flex items-center gap-6 text-sm">
          <button
            className="text-gray-600 hover:text-gray-900"
            onClick={() =>
              document
                .getElementById("about")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            About
          </button>
          <button
            className="text-gray-600 hover:text-gray-900"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Contact
          </button>
          {!user ? (
            <button
              onClick={() => navigate("/login")}
              className="bg-indigo-500 hover:bg-indigo-600 text-white px-5 py-2 rounded-full"
            >
              Login
            </button>
          ) : (
            <>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  className="flex items-center gap-3 bg-gray-50 hover:bg-gray-100 px-3 py-2 rounded-full transition cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-full bg-indigo-500 text-white flex items-center justify-center font-semibold shadow-sm">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-gray-700">
                    {user.name?.split(" ")[0]}
                  </span>
                </button>

                {menuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setMenuOpen(false)}
                      style={{ pointerEvents: "auto" }}
                    />

                    <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-50 pointer-events-auto">
                      <button
                        onClick={() => {
                          navigate(
                            user.role === "elder" ? "/elder" : "/caregiver",
                          );
                          setMenuOpen(false);
                        }}
                        className="w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-indigo-50 transition"
                      >
                        Go to dashboard
                      </button>

                      <button
                        onClick={() => {
                          logout();
                          navigate("/");
                          setMenuOpen(false);
                        }}
                        className="w-full px-4 py-3 text-left text-sm text-indigo-600 hover:bg-indigo-50 transition"
                      >
                        Log out
                      </button>
                    </div>
                  </>
                )}
              </div>
            </>
          )}
        </div>
      </header>

      <section className="relative z-10 max-w-7xl mx-auto px-8 py-24 grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
        <div>
          <span className="inline-block mb-6 px-4 py-2 text-sm rounded-full bg-indigo-50 text-indigo-600">
            AI-powered emotional trend monitoring
          </span>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            Emotional awareness,
            <br />
            grounded in <span className="text-indigo-600">patterns</span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-xl">
            Daily facial expression signals are observed over time to surface
            meaningful emotional changes — without diagnosis or intrusion.
          </p>

          <div className="mt-10 flex gap-4">
            {!user ? (
              <>
                <button
                  onClick={() => navigate("/register")}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-4 rounded-full"
                >
                  Get Started
                </button>

                <button
                  onClick={() => navigate("/login")}
                  className="px-6 py-4 rounded-full text-indigo-600 font-medium hover:bg-indigo-50"
                >
                  Sign in
                </button>
              </>
            ) : (
              <button
                onClick={() =>
                  (window.location.href =
                    user.role === "elder" ? "/elder" : "/caregiver")
                }
                className="bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-4 rounded-full"
              >
                Go to dashboard
              </button>
            )}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-6">
          <div className="h-[320px]">
            <EmotionChart />
          </div>

          <p className="mt-4 text-sm font-medium text-gray-700">
            Emotional trend · last 14 days
          </p>
        </div>
      </section>

      <section className="relative z-10 max-w-7xl mx-auto px-8 py-20">
        <div
          className="
              rounded-3xl
              bg-white/80
              backdrop-blur-md
              shadow-[0_20px_50px_-20px_rgba(0,0,0,0.15)]
              p-12
            "
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
            <div className="flex flex-col items-center">
              <svg
                className="w-10 h-10 text-indigo-500 mb-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <circle cx="12" cy="12" r="4" strokeWidth="2" />
              </svg>
              <h3 className="text-xl font-semibold text-gray-900">
                Low effort for elders
              </h3>
              <p className="mt-2 text-gray-600 max-w-xs">
                One simple daily action. No typing or forms.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <svg
                className="w-10 h-10 text-indigo-500 mb-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M4 16l4-4 4 3 8-8" strokeWidth="2" />
              </svg>
              <h3 className="text-xl font-semibold text-gray-900">
                Trend-based insight
              </h3>
              <p className="mt-2 text-gray-600 max-w-xs">
                Decisions rely on long-term emotional patterns.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <svg
                className="w-10 h-10 text-indigo-500 mb-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <circle cx="12" cy="12" r="9" strokeWidth="2" />
                <path d="M12 8v5" strokeWidth="2" />
              </svg>
              <h3 className="text-xl font-semibold text-gray-900">
                Quiet alerts
              </h3>
              <p className="mt-2 text-gray-600 max-w-xs">
                Caregivers are notified only when thresholds are crossed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 max-w-6xl mx-auto px-8 py-20">
        <div className="bg-white border border-gray-200 rounded-2xl p-10 shadow-md">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            One daily selfie. That’s it.
          </h2>
          <p className="text-gray-600 mb-8">
            The system builds emotional awareness over time — no typing
            required.
          </p>

          <div className="flex flex-col md:flex-row gap-10 items-center">
            <div className="w-44 h-44 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
              Selfie input
            </div>
            <div className="flex-1 space-y-4">
              <div className="h-3 bg-indigo-100 rounded-full w-3/4" />
              <div className="h-3 bg-indigo-100 rounded-full w-2/3" />
              <div className="h-3 bg-indigo-100 rounded-full w-1/2" />
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="relative z-10 max-w-4xl mx-auto px-8 py-24"
      >
        <div className="bg-white rounded-2xl p-10 shadow-xl border border-gray-200">
          <h2 className="text-3xl font-semibold text-gray-900 mb-2">
            Contact us
          </h2>
          <p className="text-gray-600 mb-10">
            Have questions or feedback? We’d love to hear from you.
          </p>

          <div className="space-y-6">
            <FloatingInput label="Your name" />
            <FloatingInput label="Your email" type="email" />

            <div className="relative">
              <textarea
                placeholder=" "
                rows="4"
                className="
            peer
            w-full
            bg-gray-50
            rounded-xl
            px-5
            pt-6
            pb-3
            text-gray-900
            border-b-2
            border-transparent
            focus:border-indigo-500
            focus:outline-none
            transition-colors
            resize-none
          "
              />
              <label
                className="
            absolute
            left-5
            top-6
            text-gray-400
            transition-all
            pointer-events-none
            peer-placeholder-shown:top-6
            peer-placeholder-shown:text-base
            peer-focus:top-3
            peer-focus:text-sm
            peer-focus:text-indigo-600
          "
              >
                Message
              </label>
            </div>

            <button
              className="
          bg-indigo-500
          hover:bg-indigo-600
          text-white
          px-8
          py-4
          rounded-full
          font-medium
          transition
        "
            >
              Send message
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t py-10 text-center text-sm text-gray-500">
        © 2026 Moodly
      </footer>
    </div>
  );
}

export default Landing;
