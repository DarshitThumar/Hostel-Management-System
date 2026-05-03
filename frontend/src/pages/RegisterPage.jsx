import { useContext, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";

export default function RegisterPage() {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [hostelName, setHostelName] = useState("");
  const [hostelLocation, setHostelLocation] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await auth.register({ username, password, hostelName, hostelLocation });
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || "Registration failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-linear-to-br from-slate-50 via-purple-50 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-linear-to-br from-blue-400/20 to-purple-500/20 dark:from-blue-500/20 dark:to-purple-600/20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-linear-to-br from-indigo-400/20 to-blue-500/20 dark:from-indigo-500/20 dark:to-blue-600/20 blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-linear-to-br from-purple-400/10 to-blue-500/10 dark:from-purple-500/10 dark:to-blue-600/10 blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 h-4 w-4 rounded-full bg-slate-400/20 dark:bg-white/20 animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }}></div>
        <div className="absolute top-40 right-32 h-6 w-6 rounded-lg bg-slate-400/10 dark:bg-white/10 rotate-45 animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }}></div>
        <div className="absolute bottom-32 left-1/4 h-3 w-3 rounded-full bg-slate-400/30 dark:bg-white/30 animate-bounce" style={{ animationDelay: '2s', animationDuration: '2.5s' }}></div>
        <div className="absolute top-1/3 right-20 h-5 w-5 rounded-lg bg-slate-400/15 dark:bg-white/15 rotate-12 animate-bounce" style={{ animationDelay: '3s', animationDuration: '3.5s' }}></div>
      </div>
      <div className="mx-auto flex min-h-screen max-w-md items-center p-4 relative z-10">
        <div className="w-full animate-bounce-in">
          <div className="relative overflow-hidden rounded-2xl border border-white/50 bg-white/70 backdrop-blur-xl p-8 shadow-2xl dark:border-slate-800/50 dark:bg-slate-900/50">
            {/* Card gradient overlay */}
            <div className="absolute inset-0 pointer-events-none bg-linear-to-br from-blue-500/5 via-transparent to-purple-500/5"></div>
            {/* Header */}
            <div className="relative text-center">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-linear-to-br from-white to-purple-50 text-4xl shadow-xl backdrop-blur-sm dark:shadow-2xl">
                🏨
              </div>
              <h1 className="text-3xl font-bold text-slate-800 mb-2 dark:text-white">
                Create Your Hostel
              </h1>
              <p className="text-slate-600 text-lg dark:text-purple-100">
                Set up your admin account and hostel management system
              </p>
              <div className="mt-4 flex items-center justify-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse dark:bg-green-400"></div>
                <span className="text-sm text-slate-500 dark:text-purple-200">Get started in minutes</span>
              </div>
            </div>

            {/* Form */}
            <form className="relative mt-8 space-y-6" onSubmit={onSubmit}>
              <div className="space-y-5">
                <div className="group">
                  <label className="block text-sm font-semibold text-slate-700 mb-2 dark:text-slate-100">Username</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white/50 px-4 py-3 text-slate-800 placeholder-slate-400 outline-none transition-all duration-300 focus:border-purple-500/80 focus:bg-white focus:shadow-lg focus:shadow-purple-500/20 caret-purple-500 dark:border-slate-700/50 dark:bg-slate-800/40 dark:text-slate-100 dark:focus:border-blue-500/80 dark:focus:bg-slate-800/60 dark:focus:shadow-blue-500/20 dark:caret-blue-400"
                      placeholder="Choose a username"
                      required
                    />
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 dark:text-purple-200">
                      👤
                    </div>
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-semibold text-slate-700 mb-2 dark:text-slate-100">Password</label>
                  <div className="relative">
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white/50 px-4 py-3 text-slate-800 placeholder-slate-400 outline-none transition-all duration-300 focus:border-purple-500/80 focus:bg-white focus:shadow-lg focus:shadow-purple-500/20 caret-purple-500 dark:border-slate-700/50 dark:bg-slate-800/40 dark:text-slate-100 dark:focus:border-blue-500/80 dark:focus:bg-slate-800/60 dark:focus:shadow-blue-500/20 dark:caret-blue-400"
                      placeholder="Create a strong password"
                      required
                      minLength={6}
                    />
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 dark:text-purple-200">
                      🔒
                    </div>
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-semibold text-slate-700 mb-2 dark:text-slate-100">Hostel Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={hostelName}
                      onChange={(e) => setHostelName(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white/50 px-4 py-3 text-slate-800 placeholder-slate-400 outline-none transition-all duration-300 focus:border-purple-500/80 focus:bg-white focus:shadow-lg focus:shadow-purple-500/20 caret-purple-500 dark:border-slate-700/50 dark:bg-slate-800/40 dark:text-slate-100 dark:focus:border-blue-500/80 dark:focus:bg-slate-800/60 dark:focus:shadow-blue-500/20 dark:caret-blue-400"
                      placeholder="Enter your hostel name"
                      required
                    />
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 dark:text-purple-200">
                      🏨
                    </div>
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-semibold text-slate-700 mb-2 dark:text-slate-100">Location</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={hostelLocation}
                      onChange={(e) => setHostelLocation(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white/50 px-4 py-3 text-slate-800 placeholder-slate-400 outline-none transition-all duration-300 focus:border-purple-500/80 focus:bg-white focus:shadow-lg focus:shadow-purple-500/20 caret-purple-500 dark:border-slate-700/50 dark:bg-slate-800/40 dark:text-slate-100 dark:focus:border-blue-500/80 dark:focus:bg-slate-800/60 dark:focus:shadow-blue-500/20 dark:caret-blue-400"
                      placeholder="City, State/Country"
                      required
                    />
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 dark:text-purple-200">
                      📍
                    </div>
                  </div>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="animate-slide-up rounded-xl border border-red-500/40 bg-red-50/80 p-3 text-sm text-red-700 shadow-lg dark:bg-red-500/15 dark:text-red-200">
                  <div className="flex items-center gap-2">
                    <span>⚠️</span>
                    <span>{error}</span>
                  </div>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full relative overflow-hidden rounded-xl bg-linear-to-r from-purple-600 to-indigo-600 px-6 py-3 text-white font-semibold text-lg shadow-lg shadow-purple-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/50 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 group dark:from-blue-600 dark:to-purple-600 dark:shadow-blue-500/30 dark:hover:shadow-blue-500/50"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {submitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin"></div>
                      Creating hostel...
                    </>
                  ) : (
                    <>
                      Create Hostel & Admin
                      <span className="text-xl group-hover:translate-x-1 transition-transform duration-300">🚀</span>
                    </>
                  )}
                </span>
                <div className="absolute inset-0 bg-linear-to-r from-purple-700 to-indigo-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300 dark:from-blue-700 dark:to-purple-700"></div>
              </button>
            </form>

            {/* Footer */}
            <div className="mt-6 text-center">
              <p className="text-sm text-slate-500 dark:text-slate-300">
                Already have an account?{" "}
                <Link
                  className="font-semibold text-purple-600 transition-colors hover:text-purple-700 dark:text-blue-400 dark:hover:text-blue-300"
                  to="/login"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

