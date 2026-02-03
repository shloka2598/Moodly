import { useState } from "react";
import { API_ENDPOINTS } from "../config/api";

function GenerateLink() {
  const [code, setCode] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateCode = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch(API_ENDPOINTS.GENERATE_LINK, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");

      setCode(data.linkCode);
    } catch (err) {
      setError("Could not generate code");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900">
        Connect with your family member
      </h3>

      <p className="text-sm text-gray-600 mt-1">
        Generate a one-time code and ask your parent to enter it.
      </p>

      {!code ? (
        <button
          onClick={generateCode}
          disabled={loading}
          className="mt-4 bg-indigo-500 hover:bg-indigo-600 text-white px-5 py-2 rounded-full"
        >
          {loading ? "Generating…" : "Generate invite code"}
        </button>
      ) : (
        <div className="mt-4 p-4 bg-indigo-50 rounded-xl text-center">
          <p className="text-sm text-gray-600">Invite code</p>
          <p className="text-2xl font-mono font-semibold text-indigo-600 mt-1">
            {code}
          </p>
          <p className="text-xs text-gray-500 mt-1">Expires in 15 minutes</p>
        </div>
      )}

      {error && <p className="text-sm text-red-500 mt-3">{error}</p>}
    </div>
  );
}

export default GenerateLink;
