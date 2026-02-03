import { Menu, Home, Camera, LogOut } from "lucide-react";

function ElderSidebar({
  isLinked,
  activeSection,
  sidebarOpen,
  onToggle,
  onHome,
  onTakeSelfie,
  onLogout,
}) {
  return (
    <aside
      className={`${
        sidebarOpen ? "w-64" : "w-16"
      } bg-white border-r border-gray-200 p-6 flex flex-col transition-all duration-300`}
    >
      <div className="flex items-center justify-between mb-10">
        {sidebarOpen && (
          <h2 className="text-xl font-semibold text-indigo-600">Moodly</h2>
        )}
        <button
          onClick={onToggle}
          className="text-gray-500 hover:text-gray-800"
        >
          <Menu size={20} />
        </button>
      </div>

      <nav className="space-y-4 text-gray-700">
        <button
          onClick={onHome}
          className={`flex items-center gap-3 w-full ${
            activeSection === "home" ? "text-indigo-600" : "hover:text-indigo-600"
          }`}
        >
          <Home size={18} />
          {sidebarOpen && "Home"}
        </button>

        <button
          onClick={onTakeSelfie}
          className={`flex items-center gap-3 w-full ${
            isLinked
              ? activeSection === "camera"
                ? "text-indigo-600"
                : "hover:text-indigo-600"
              : "text-gray-400 cursor-not-allowed"
          }`}
          disabled={!isLinked}
        >
          <Camera size={18} />
          {sidebarOpen && "Take Selfie"}
        </button>
      </nav>

      <div className="mt-auto">
        <button
          onClick={onLogout}
          className="flex items-center gap-3 text-sm text-gray-500 hover:text-gray-800"
        >
          <LogOut size={16} />
          {sidebarOpen && "Log out"}
        </button>
      </div>
    </aside>
  );
}

export default ElderSidebar;
