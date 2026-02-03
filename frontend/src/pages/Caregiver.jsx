import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { API_ENDPOINTS } from "../config/api";
import { useNavigate } from "react-router-dom";

import CaregiverSidebar from "../components/caregiver/CaregiverSidebar";
import CaregiverHome from "../components/caregiver/CaregiverHome";
import CaregiverTrends from "../components/caregiver/CaregiverTrends";
import CaregiverHistory from "../components/caregiver/CaregiverHistory";

function Caregiver() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("home");

  const [loading, setLoading] = useState(true);
  const [entries, setEntries] = useState([]);
  const [alert, setAlert] = useState(null);
  const [range, setRange] = useState(15);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await fetch(API_ENDPOINTS.CAREGIVER_DASHBOARD, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        const data = await res.json();
        if (!res.ok) throw new Error("Failed to load dashboard");

        setEntries(data.entries || []);
        setAlert(data.alert || null);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return <div className="p-10 text-gray-500">Loading dashboard…</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <CaregiverSidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={() => {
          logout();
          navigate("/");
        }}
      />

      <main className="flex-1 p-10">
        <h1 className="text-3xl font-semibold text-gray-900 mb-8">
          Caregiver Dashboard
        </h1>

        {activeTab === "home" && (
          <div className="space-y-10">
            <CaregiverHome
              entries={entries}
              alert={alert}
              range={range}
              setRange={setRange}
            />

            <div className="bg-white/90 backdrop-blur rounded-2xl shadow-sm p-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">
                Recent check-ins
              </h2>

              <div className="space-y-4">
                {entries.slice(0, 5).map((e) => (
                  <div
                    key={e._id}
                    className="flex justify-between items-center border-b pb-4 last:border-b-0"
                  >
                    <div>
                      <p className="font-medium text-gray-900 capitalize">
                        {e.rawEmotion}
                      </p>
                      <p className="text-sm text-gray-500">
                        {new Date(e.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-indigo-500"
                          style={{
                            width: `${Math.round(e.confidence * 100)}%`,
                          }}
                        />
                      </div>
                      <span className="text-sm text-gray-600">
                        {Math.round(e.confidence * 100)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 text-right">
              <button
                onClick={() => setActiveTab("history")}
                className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
              >
                View full history →
              </button>
            </div>
          </div>
        )}

        {activeTab === "trends" && (
          <CaregiverTrends
            entries={entries}
            range={range}
            setRange={setRange}
          />
        )}

        {activeTab === "history" && <CaregiverHistory entries={entries} />}
      </main>
    </div>
  );
}

export default Caregiver;
