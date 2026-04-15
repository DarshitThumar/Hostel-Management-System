import { ResponsiveContainer, PieChart, Pie, Cell, RadialBarChart, RadialBar, Tooltip } from "recharts";
import useAnalytics from "../hooks/useAnalytics.js";

const COLORS = {
  paid: "#06b6d4",
  pending: "#0ea5e9",
  gradient: "url(#chartGradient)",
};

export default function DashboardPage() {
  const { fees, roomOccupancy, loading, error } = useAnalytics({ pollMs: 15000 });

  const [paidCount, pendingCount] = fees.values || [0, 0];
  const totalStudents = Number(paidCount) + Number(pendingCount);

  const occupancyPercent = Number(roomOccupancy.occupancyPercent) || 0;
  const occupancyData = [{ name: "Occupancy", value: Math.round(occupancyPercent) }];



  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-cyan-600 via-blue-700 to-indigo-800 p-8 text-white shadow-2xl shadow-cyan-500/20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute -top-4 -right-4 h-32 w-32 rounded-full bg-cyan-400/10 blur-2xl"></div>
        <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-teal-400/10 blur-xl"></div>
        <div className="relative animate-slide-up">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/30 backdrop-blur-sm shadow-lg">
              <span className="text-3xl">📊</span>
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight">Dashboard Overview</h1>
              <p className="mt-2 text-cyan-100">
                Real-time insights and analytics for your hostel management
              </p>
            </div>
          </div>
          <div className="mt-6 flex items-center gap-6">
            <div className="flex items-center gap-2 rounded-full bg-cyan-400/20 px-4 py-2 backdrop-blur-sm">
              <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse"></div>
              <span className="text-sm font-medium">Live Data</span>
            </div>
            <div className="text-sm text-cyan-200">
              Last updated: {new Date().toLocaleTimeString()}
            </div>
          </div>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="animate-bounce-in rounded-2xl border border-red-200 bg-linear-to-r from-red-50 to-red-100 p-6 text-red-800 shadow-lg dark:border-red-900/40 dark:from-red-950/30 dark:to-red-900/20 dark:text-red-200">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/20">
              <span className="text-xl">⚠️</span>
            </div>
            <div>
              <div className="font-semibold">Analytics Error</div>
              <p className="mt-1 text-sm opacity-90">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Enhanced Stats Cards - Better Layout */}
      <div className="grid gap-8 lg:grid-cols-3 xl:grid-cols-3">
        {/* Total Students - Larger Featured Card */}
        <div className="group relative overflow-hidden rounded-2xl bg-linear-to-br from-cyan-500 to-cyan-700 p-8 text-white shadow-xl shadow-cyan-500/20 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/40 hover:scale-105 lg:col-span-2 xl:col-span-2">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-white/10 blur-xl"></div>
          <div className="relative flex items-center justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm shadow-lg ring-2 ring-white/10">
                  <span className="text-4xl">👥</span>
                </div>
                <div>
                  <div className="text-lg font-semibold text-cyan-100 tracking-wide">Total Students</div>
                  <div className="text-sm text-cyan-200/80">Active enrollments</div>
                </div>
              </div>
              <div className="text-6xl font-bold leading-none">
                {loading ? (
                  <div className="loading-shimmer h-16 w-20 rounded bg-white/20" />
                ) : (
                  totalStudents
                )}
              </div>
            </div>
            <div className="text-right space-y-2">
              <div className="text-sm font-semibold text-cyan-200">Enrollment Status</div>
              <div className="text-2xl font-bold text-white">
                {loading ? '...' : 'Active'}
              </div>
            </div>
          </div>
        </div>

        {/* Fees Overview - Compact Card */}
        <div className="group relative overflow-hidden rounded-2xl bg-linear-to-br from-slate-100 to-slate-200 p-6 shadow-xl transition-all duration-300 hover:shadow-2xl dark:bg-slate-800/50 dark:backdrop-blur-xl">
          <div className="absolute inset-0 bg-linear-to-br from-slate-50/50 to-slate-100/50 dark:from-slate-900/20 dark:to-slate-800/20"></div>
          <div className="relative">
            <div className="text-lg font-bold text-slate-900 dark:text-white mb-4 tracking-tight">Fees Overview</div>

            <div className="space-y-4">
              {/* Paid Fees Card */}
              <div className="group relative overflow-hidden rounded-xl bg-linear-to-br from-emerald-500 to-emerald-600 p-4 text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/30 hover:scale-102">
                <div className="absolute inset-0 bg-black/5"></div>
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm shadow-sm">
                      <span className="text-lg">✅</span>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-emerald-100">Paid</div>
                      <div className="text-xs text-emerald-200/80">Completed</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold">
                      {loading ? (
                        <div className="loading-shimmer h-6 w-8 rounded bg-white/20" />
                      ) : (
                        paidCount
                      )}
                    </div>
                    <div className="text-xs font-semibold text-emerald-200">
                      {loading ? '...' : `${totalStudents > 0 ? Math.round((paidCount / totalStudents) * 100) : 0}%`}
                    </div>
                  </div>
                </div>
              </div>

              {/* Pending Fees Card */}
              <div className="group relative overflow-hidden rounded-xl bg-linear-to-br from-amber-500 to-orange-600 p-4 text-white shadow-lg shadow-amber-500/20 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/30 hover:scale-102">
                <div className="absolute inset-0 bg-black/5"></div>
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm shadow-sm">
                      <span className="text-lg">⏳</span>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-amber-100">Pending</div>
                      <div className="text-xs text-amber-200/80">Awaiting</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold">
                      {loading ? (
                        <div className="loading-shimmer h-6 w-8 rounded bg-white/20" />
                      ) : (
                        pendingCount
                      )}
                    </div>
                    <div className="text-xs font-semibold text-amber-200">
                      {loading ? '...' : `${totalStudents > 0 ? Math.round((pendingCount / totalStudents) * 100) : 0}%`}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Comprehensive Room Occupancy Section */}
      <div className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-xl transition-all duration-300 hover:shadow-2xl dark:bg-slate-900/50 dark:backdrop-blur-xl">
        <div className="absolute inset-0 bg-linear-to-br from-purple-50/50 to-pink-50/50 dark:from-purple-950/20 dark:to-pink-950/20"></div>
        <div className="relative">
          {/* Enhanced Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Room Occupancy Overview</div>
              <div className="text-sm text-slate-600 dark:text-slate-300 flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                Complete capacity utilization and room management insights
              </div>
            </div>
            <div className="rounded-2xl bg-linear-to-r from-blue-500 to-purple-600 px-8 py-4 text-lg font-bold text-white shadow-lg flex items-center gap-3">
              <span className="text-2xl">📊</span>
              {loading ? "..." : `${Math.round(occupancyPercent)}% Occupied`}
            </div>
          </div>

          {/* Main Occupancy Progress Bar */}
          <div className="mb-10 space-y-4">
            <div className="flex items-center justify-between text-lg">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Current Occupancy Rate</span>
              <span className="font-bold text-slate-900 dark:text-white text-xl">{loading ? "..." : `${Math.round(occupancyPercent)}%`}</span>
            </div>
            <div className="h-6 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden shadow-inner">
              <div
                className="h-full bg-linear-to-r from-blue-500 via-purple-600 to-pink-600 transition-all duration-1000 ease-out rounded-full shadow-lg"
                style={{ width: loading ? '50%' : `${occupancyPercent}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-sm text-slate-500 dark:text-slate-400">
              <span>0%</span>
              <span className="font-medium">Current: {loading ? "..." : `${Math.round(occupancyPercent)}%`}</span>
              <span>100%</span>
            </div>
          </div>

          {/* Detailed Stats Grid - Improved Styling */}
          <div className="grid gap-6 md:grid-cols-3">
            {/* Total Rooms Card - Blue Theme */}
            <div className="group/card relative overflow-hidden rounded-2xl bg-linear-to-br from-blue-500 to-blue-600 p-8 text-white shadow-xl shadow-blue-500/20 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/40 hover:scale-105">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="absolute -top-6 -right-6 h-16 w-16 rounded-full bg-white/10 blur-xl"></div>
              <div className="relative space-y-4 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm shadow-lg mx-auto">
                  <span className="text-3xl">🏢</span>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-bold text-white">
                    {roomOccupancy.totalRooms || 0}
                  </div>
                  <div className="text-lg font-semibold text-blue-100">Total Rooms</div>
                  <div className="text-sm text-blue-200/80">Available facilities</div>
                </div>
              </div>
            </div>

            {/* Total Capacity Card - Purple Theme */}
            <div className="group/card relative overflow-hidden rounded-2xl bg-linear-to-br from-purple-500 to-purple-600 p-8 text-white shadow-xl shadow-purple-500/20 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/40 hover:scale-105">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="absolute -top-6 -right-6 h-16 w-16 rounded-full bg-white/10 blur-xl"></div>
              <div className="relative space-y-4 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm shadow-lg mx-auto ring-2 ring-white/20">
                  <span className="text-3xl">👥</span>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-bold text-white">
                    {roomOccupancy.totalCapacity || 0}
                  </div>
                  <div className="text-lg font-semibold text-purple-100">Total Capacity</div>
                  <div className="text-sm text-purple-200/80">Maximum occupancy</div>
                </div>
              </div>
            </div>

            {/* Occupied Seats Card - Emerald Theme */}
            <div className="group/card relative overflow-hidden rounded-2xl bg-linear-to-br from-emerald-500 to-emerald-600 p-8 text-white shadow-xl shadow-emerald-500/20 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/40 hover:scale-105">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="absolute -top-6 -right-6 h-16 w-16 rounded-full bg-white/10 blur-xl"></div>
              <div className="relative space-y-4 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm shadow-lg mx-auto ring-2 ring-white/20">
                  <span className="text-3xl">✅</span>
                </div>
                <div className="space-y-2">
                  <div className="text-5xl font-bold text-white">
                    {roomOccupancy.occupiedSeats || 0}
                  </div>
                  <div className="text-lg font-semibold text-emerald-100">Occupied Seats</div>
                  <div className="text-sm text-emerald-200/80">Currently in use</div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Occupancy Insights */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-6">
              <div className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-2">Available Capacity</div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">
                {loading ? "..." : (roomOccupancy.totalCapacity || 0) - (roomOccupancy.occupiedSeats || 0)}
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-500 mt-1">Seats still available</div>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-6">
              <div className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-2">Utilization Status</div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">
                {loading ? "..." : occupancyPercent >= 90 ? "High" : occupancyPercent >= 70 ? "Moderate" : "Low"}
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-500 mt-1">Current utilization level</div>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
}

