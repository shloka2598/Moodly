import { useState } from "react";
import { API_ENDPOINTS } from "../config/api";
import FloatingInput from "./FloatingInput";
import { useAuth } from "../context/AuthContext";

function AcceptLink() {
  const { refreshUser } = useAuth();

  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch(API_ENDPOINTS.ACCEPT_LINK, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ code }),
      });

      const text = await res.text();
      let data;

      try {
        data = JSON.parse(text);
      } catch {
        throw new Error("Invalid server response");
      }

      if (!res.ok) {
        setError(data.error || "Invalid or expired code");
        return;
      }

      await refreshUser();
    } catch (err) {
      console.error("ACCEPT LINK ERROR:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900">
        Connect with your family
      </h3>

      <p className="text-sm text-gray-600 mt-1">
        Enter the code shared by your family member.
      </p>

      <div className="mt-4 space-y-4">
        <FloatingInput
          label="Invite code"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
        />

        <button
          onClick={submit}
          disabled={loading || !code}
          className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-full"
        >
          {loading ? "Connecting…" : "Connect"}
        </button>
      </div>

      {error && <p className="text-sm text-red-500 mt-3">{error}</p>}
    </div>
  );
}

export default AcceptLink;
