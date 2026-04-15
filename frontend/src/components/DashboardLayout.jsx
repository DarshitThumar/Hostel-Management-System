import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { ThemeContext } from "../context/ThemeContext.jsx";
import { AuthContext } from "../context/AuthContext.jsx";

export default function DashboardLayout() {
  const theme = useContext(ThemeContext);
  const auth = useContext(AuthContext);
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const navigation = [
    {
      to: "/dashboard",
      label: "Dashboard",
      icon: "📊",
      color: "from-cyan-500 to-blue-600",
    },
    {
      to: "/students",
      label: "Students",
      icon: "👥",
      color: "from-teal-500 to-cyan-600",
    },
    {
      to: "/rooms",
      label: "Rooms",
      icon: "🏠",
      color: "from-blue-500 to-indigo-600",
    },
    {
      to: "/fees",
      label: "Fees",
      icon: "💰",
      color: "from-cyan-600 to-blue-700",
    },
    {
      to: "/settings",
      label: "Settings",
      icon: "⚙️",
      color: "from-slate-600 to-slate-700",
    },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-blue-900 to-slate-950 text-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-black dark:text-slate-100">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute rounded-full -top-40 -right-40 h-80 w-80 bg-linear-to-br from-cyan-500/15 to-blue-600/15 blur-3xl animate-pulse"></div>
        <div
          className="absolute rounded-full -bottom-40 -left-40 h-80 w-80 bg-linear-to-br from-teal-500/10 to-cyan-600/10 blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full top-1/2 left-1/2 h-96 w-96 bg-linear-to-br from-indigo-500/10 to-blue-600/10 blur-3xl animate-pulse"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="relative flex min-h-screen mx-auto max-w-7xl">
        {/* Enhanced Sidebar */}
        <aside
          className={`hidden h-screen overflow-y-auto border-r border-slate-700/60 bg-slate-800/50 backdrop-blur-2xl dark:border-slate-800 dark:bg-slate-900/70 lg:block shadow-2xl scrollbar-thin scrollbar-track-transparent scrollbar-thumb-cyan-400/30 transition-all duration-300 sticky top-0 ${collapsed ? "w-20" : "w-72"}`}
        >
          <div className="flex flex-col h-full">
            {/* Enhanced Header */}
            <div
              className={`relative border-b border-slate-700/50 dark:border-slate-800/50 overflow-hidden ${collapsed ? "p-3" : "p-6"}`}
            >
              <div className="absolute inset-0 bg-linear-to-br from-cyan-600/5 to-blue-600/5"></div>
              <div className="relative flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-12 h-12 text-white shadow-xl rounded-2xl bg-linear-to-br from-cyan-400 to-teal-600 shadow-cyan-500/30">
                    <span className="text-2xl">🏨</span>
                  </div>
                  {!collapsed && (
                    <div>
                      <div className="text-xl font-bold tracking-tight text-white">
                        {auth.hostelName || "Hostel HMS"}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-400">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        {auth.admin?.username || "Admin"}
                      </div>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => setCollapsed((prev) => !prev)}
                  className={`rounded-full text-xs font-bold shadow transition-colors ${
                    collapsed
                      ? "h-10 w-10 bg-slate-700/60 text-cyan-400 hover:bg-slate-600 dark:bg-slate-700 dark:text-cyan-400 dark:hover:bg-slate-600"
                      : "h-8 w-8 bg-slate-700/60 text-cyan-400 hover:bg-slate-600 dark:bg-slate-700 dark:text-cyan-400 dark:hover:bg-slate-600"
                  }`}
                >
                  {collapsed ? "▶" : "◀"}
                </button>
              </div>
            </div>

            {/* Enhanced Navigation */}
            <nav className="flex-1 p-4 space-y-2">
              {navigation.map((item, index) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `group relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 overflow-hidden ${
                      isActive
                        ? `bg-linear-to-r ${item.color} text-white shadow-lg shadow-cyan-500/20`
                        : "text-slate-300 hover:bg-slate-700/40 hover:shadow-sm dark:text-slate-200 dark:hover:bg-slate-700/50"
                    }`
                  }
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  {({ isActive }) => (
                    <>
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300 ${
                          isActive
                            ? "bg-white/20"
                            : "bg-slate-100 group-hover:bg-white dark:bg-slate-800 dark:group-hover:bg-slate-700"
                        }`}
                      >
                        <span className="text-xl">{item.icon}</span>
                      </div>

                      {!collapsed && (
                        <span className="flex-1">{item.label}</span>
                      )}

                      {!collapsed && (
                        <div
                          className={`h-2 w-2 rounded-full transition-all duration-300 ${
                            isActive
                              ? "bg-white/60"
                              : "bg-slate-400 opacity-0 group-hover:opacity-100"
                          }`}
                        ></div>
                      )}

                      {isActive && (
                        <div className="absolute inset-0 bg-linear-to-r from-white/10 to-transparent rounded-xl"></div>
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Enhanced Footer */}
            <div className="p-5 border-t border-slate-700/50 dark:border-slate-800/50">
              {!collapsed && (
                <div className="flex items-center justify-between p-3 border shadow-sm rounded-xl bg-slate-700/30 backdrop-blur-sm dark:bg-slate-800/40 border-slate-600/30">
                  <div className="flex items-center gap-3">
                    <div className="text-sm font-medium text-slate-200 dark:text-slate-300">
                      Theme
                    </div>
                    <div className="text-xs text-slate-400 dark:text-slate-500">
                      {theme.theme === "dark" ? "Dark" : "Light"}
                    </div>
                  </div>
                  <button
                    onClick={theme.toggleTheme}
                    className="relative flex items-center justify-center w-10 h-10 overflow-hidden transition-all duration-300 border rounded-lg shadow-md group bg-slate-600/40 hover:shadow-lg hover:scale-110 dark:bg-slate-700/60 hover:bg-slate-600/60 border-slate-500/30"
                  >
                    <div className="absolute inset-0 transition-opacity duration-300 opacity-0 bg-linear-to-br from-yellow-400/20 to-orange-500/20 group-hover:opacity-100"></div>
                    <span className="relative text-lg transition-transform duration-300 group-hover:scale-110">
                      {theme.theme === "dark" ? "☀️" : "🌙"}
                    </span>
                  </button>
                </div>
              )}

              {!collapsed && (
                <div className="p-3 mt-4 border shadow-sm rounded-xl bg-linear-to-br from-cyan-950/40 to-teal-950/30 dark:from-cyan-950/30 dark:to-teal-950/20 border-cyan-700/30">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 font-bold text-white rounded-lg shadow-lg bg-linear-to-br from-cyan-400 to-teal-500 shadow-cyan-500/30">
                      {auth.admin?.username?.charAt(0)?.toUpperCase() || "A"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold truncate text-slate-100 dark:text-slate-50">
                        {auth.admin?.username || "Admin"}
                      </div>
                      <div className="text-xs text-slate-400 dark:text-slate-500">
                        Administrator
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={() => {
                  auth.logout();
                  navigate("/login", { replace: true });
                }}
                className={`mt-4 w-full rounded-lg border px-3 py-2 text-sm font-semibold transition duration-200 ${
                  collapsed
                    ? "border-cyan-600/40 bg-cyan-600/20 text-cyan-300 hover:bg-cyan-600/30 hover:border-cyan-500/60"
                    : "border-cyan-600/40 bg-cyan-600/15 text-cyan-300 hover:bg-cyan-600/25 dark:border-cyan-700/40 dark:bg-cyan-900/30 dark:text-cyan-300 dark:hover:bg-cyan-900/40"
                }`}
              >
                {collapsed ? "⇦" : "Logout"}
              </button>
            </div>
          </div>
        </aside>

        {/* Enhanced Main Content */}
        <main className="flex-1 p-8 bg-linear-to-br from-slate-900/50 via-slate-800/30 to-slate-900/40">
          <div className="animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}