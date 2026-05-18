import { useState, useEffect } from "react";
import { api } from "../services/api";

export default function SettingsPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [monthlyFee, setMonthlyFee] = useState("");
  const [feeSubmitting, setFeeSubmitting] = useState(false);
  const [feeError, setFeeError] = useState("");
  const [feeSuccess, setFeeSuccess] = useState("");

  useEffect(() => {
    async function loadSettings() {
      try {
        const res = await api.get("/api/admin/settings");
        setMonthlyFee(res.data?.data?.monthlyFee || 0);
      } catch (err) {
        console.error("Failed to load settings", err);
      }
    }
    loadSettings();
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);
    try {
      await api.post("/api/admin/change-password", {
        currentPassword,
        newPassword,
      });
      setSuccess("Password updated successfully");
      setCurrentPassword("");
      setNewPassword("");
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to update password");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="animate-fade-in space-y-8">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-cyan-600 via-blue-700 to-indigo-800 p-8 text-white shadow-2xl shadow-cyan-500/20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute -top-4 -right-4 h-32 w-32 rounded-full bg-cyan-400/10 blur-2xl"></div>
        <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-teal-400/10 blur-xl"></div>
        <div className="relative animate-slide-up">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/30 backdrop-blur-sm shadow-lg">
              <span className="text-3xl">⚙️</span>
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight">Account Settings</h1>
              <p className="mt-2 text-cyan-100">
                Manage your admin account and preferences
              </p>
            </div>
          </div>
          <div className="mt-6 flex items-center gap-6">
            <div className="flex items-center gap-2 rounded-full bg-cyan-400/20 px-4 py-2 backdrop-blur-sm">
              <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse"></div>
              <span className="text-sm font-medium">Secure Settings</span>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Form */}
      <div className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-xl transition-all duration-300 hover:shadow-2xl dark:bg-slate-900/50 dark:backdrop-blur-xl">
        <div className="absolute inset-0 bg-linear-to-br from-slate-50/50 to-slate-100/30 dark:from-slate-900/20 dark:to-slate-800/20"></div>
        <div className="relative">
          {/* Form */}
          <form className="space-y-8" onSubmit={onSubmit}>
            <div className="space-y-6">
              {/* Current Password */}
              <div className="space-y-2">
                <label className="text-lg font-semibold text-slate-900 dark:text-white">Current Password</label>
                <div className="relative">
                  <input
                    type={showCurrentPassword ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50/80 px-4 py-3 pr-12 text-slate-900 placeholder-slate-500 shadow-sm transition-all focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700/50 dark:bg-slate-800/40 dark:text-slate-100 dark:focus:border-cyan-500 dark:focus:bg-slate-800/60"
                    placeholder="Enter current password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 transition-colors dark:text-slate-400 dark:hover:text-slate-300"
                  >
                    {showCurrentPassword ? (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div className="space-y-2">
                <label className="text-lg font-semibold text-slate-900 dark:text-white">New Password</label>
                <div className="relative">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50/80 px-4 py-3 pr-12 text-slate-900 placeholder-slate-500 shadow-sm transition-all focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700/50 dark:bg-slate-800/40 dark:text-slate-100 dark:focus:border-cyan-500 dark:focus:bg-slate-800/60"
                    placeholder="Enter new password"
                    required
                    minLength={6}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 transition-colors dark:text-slate-400 dark:hover:text-slate-300"
                  >
                    {showNewPassword ? (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="animate-slide-up rounded-xl border border-red-200 bg-red-50 p-6 text-red-800 shadow-sm dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-200">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/20">
                    <span className="text-xl">⚠️</span>
                  </div>
                  <div>
                    <div className="font-semibold">Error</div>
                    <p className="mt-1 text-sm opacity-90">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Success */}
            {success && (
              <div className="animate-slide-up rounded-xl border border-green-200 bg-green-50 p-6 text-green-800 shadow-sm dark:border-green-900/40 dark:bg-green-950/30 dark:text-green-200">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/20">
                    <span className="text-xl">✅</span>
                  </div>
                  <div>
                    <div className="font-semibold">Success</div>
                    <p className="mt-1 text-sm opacity-90">{success}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Submit */}
            <button
              disabled={submitting}
              className="group relative w-full overflow-hidden rounded-xl bg-linear-to-r from-cyan-500 to-cyan-600 px-8 py-4 text-lg font-semibold text-white shadow-xl shadow-cyan-500/20 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/40 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
            >
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative flex items-center justify-center gap-3">
                {submitting ? (
                  <>
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    <span>Updating password...</span>
                  </>
                ) : (
                  <>
                    <span>🔒</span>
                    <span>Update Password</span>
                  </>
                )}
              </div>
            </button>
          </form>
        </div>
      </div>

      {/* Hostel Settings Form */}
      <div className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-xl transition-all duration-300 hover:shadow-2xl dark:bg-slate-900/50 dark:backdrop-blur-xl">
        <div className="absolute inset-0 bg-linear-to-br from-slate-50/50 to-slate-100/30 dark:from-slate-900/20 dark:to-slate-800/20"></div>
        <div className="relative">
          <form className="space-y-8" onSubmit={async (e) => {
            e.preventDefault();
            setFeeError("");
            setFeeSuccess("");
            setFeeSubmitting(true);
            try {
              await api.put("/api/admin/settings", { monthlyFee });
              setFeeSuccess("Hostel settings updated successfully");
            } catch (err) {
              setFeeError(err?.response?.data?.message || "Failed to update hostel settings");
            } finally {
              setFeeSubmitting(false);
            }
          }}>
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Hostel Settings</h2>
              
              <div className="space-y-2">
                <label className="text-lg font-semibold text-slate-900 dark:text-white">Monthly Fee</label>
                <div className="relative">
                  <input
                    type="number"
                    value={monthlyFee}
                    onChange={(e) => setMonthlyFee(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50/80 px-4 py-3 text-slate-900 placeholder-slate-500 shadow-sm transition-all focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700/50 dark:bg-slate-800/40 dark:text-slate-100 dark:focus:border-cyan-500 dark:focus:bg-slate-800/60"
                    placeholder="Enter monthly fee"
                    required
                    min={0}
                  />
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  This fee will be used to calculate payments when students pay via their dashboard.
                </p>
              </div>
            </div>

            {feeError && (
              <div className="animate-slide-up rounded-xl border border-red-200 bg-red-50 p-6 text-red-800 shadow-sm dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-200">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/20">
                    <span className="text-xl">⚠️</span>
                  </div>
                  <div>
                    <div className="font-semibold">Error</div>
                    <p className="mt-1 text-sm opacity-90">{feeError}</p>
                  </div>
                </div>
              </div>
            )}

            {feeSuccess && (
              <div className="animate-slide-up rounded-xl border border-green-200 bg-green-50 p-6 text-green-800 shadow-sm dark:border-green-900/40 dark:bg-green-950/30 dark:text-green-200">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/20">
                    <span className="text-xl">✅</span>
                  </div>
                  <div>
                    <div className="font-semibold">Success</div>
                    <p className="mt-1 text-sm opacity-90">{feeSuccess}</p>
                  </div>
                </div>
              </div>
            )}

            <button
              disabled={feeSubmitting}
              className="group relative w-full overflow-hidden rounded-xl bg-linear-to-r from-blue-500 to-indigo-600 px-8 py-4 text-lg font-semibold text-white shadow-xl shadow-blue-500/20 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/40 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
            >
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative flex items-center justify-center gap-3">
                {feeSubmitting ? (
                  <>
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <span>💾</span>
                    <span>Save Hostel Settings</span>
                  </>
                )}
              </div>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

