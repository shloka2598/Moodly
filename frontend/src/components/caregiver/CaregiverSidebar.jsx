import { Menu, Clock, Home, Activity, LogOut } from "lucide-react";

function CaregiverSidebar({
  sidebarOpen,
  setSidebarOpen,
  activeTab,
  setActiveTab,
  onLogout,
}) {
  return (
    <aside
      className={`${
        sidebarOpen ? "w-64" : "w-16"
      } bg-white border-r transition-all duration-300 flex flex-col`}
    >
      <div className="flex items-center justify-between px-4 py-6">
        {sidebarOpen && (
          <h2 className="text-xl font-semibold text-indigo-600">Moodly</h2>
        )}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-gray-500 hover:text-gray-800"
        >
          <Menu size={20} />
        </button>
      </div>

      <nav className="flex-1 px-2 space-y-2">
        {[
          { key: "home", label: "Home", icon: Home },
          { key: "trends", label: "Trends", icon: Activity },
          { key: "history", label: "History", icon: Clock },
        ].map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg ${
              activeTab === key
                ? "bg-indigo-50 text-indigo-600"
                : "hover:bg-gray-100 text-gray-700"
            }`}
          >
            <Icon size={18} />
            {sidebarOpen && label}
          </button>
        ))}
      </nav>

      <div className="p-4">
        <button
          onClick={onLogout}
          className="flex items-center gap-3 text-sm text-gray-600 hover:text-gray-900"
        >
          <LogOut size={16} />
          {sidebarOpen && "Log out"}
        </button>
      </div>
    </aside>
  );
}

export default CaregiverSidebar;
