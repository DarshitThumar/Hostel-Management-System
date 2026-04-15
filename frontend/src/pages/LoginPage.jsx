import { useContext, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";

export default function LoginPage() {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await auth.login(username, password);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-linear-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-linear-to-br from-blue-500/20 to-purple-600/20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-linear-to-br from-indigo-500/20 to-blue-600/20 blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-linear-to-br from-purple-500/10 to-blue-600/10 blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>
      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 h-4 w-4 rounded-full bg-white/20 animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }}></div>
        <div className="absolute top-40 right-32 h-6 w-6 rounded-lg bg-white/10 rotate-45 animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }}></div>
        <div className="absolute bottom-32 left-1/4 h-3 w-3 rounded-full bg-white/30 animate-bounce" style={{ animationDelay: '2s', animationDuration: '2.5s' }}></div>
        <div className="absolute top-1/3 right-20 h-5 w-5 rounded-lg bg-white/15 rotate-12 animate-bounce" style={{ animationDelay: '3s', animationDuration: '3.5s' }}></div>
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-md items-center p-4">
        <div className="w-full animate-bounce-in">
          {/* Enhanced Card */}
          <div className="relative overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-800/50 backdrop-blur-xl p-8 shadow-2xl">
            {/* Card gradient overlay */}
            <div className="absolute inset-0 pointer-events-none bg-linear-to-br from-blue-500/5 via-transparent to-purple-500/5"></div>

            {/* Header */}
            <div className="relative text-center">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-linear-to-br from-white to-blue-50 text-4xl shadow-2xl backdrop-blur-sm">
                🏨
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">
                Welcome Back
              </h1>
              <p className="text-blue-100 text-lg">
                Sign in to your hostel dashboard
              </p>
              <div className="mt-4 flex items-center justify-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></div>
                <span className="text-sm text-blue-200">Secure Admin Access</span>
              </div>
            </div>

            {/* Form */}
            <form className="relative mt-8 space-y-6" onSubmit={onSubmit}>
              <div className="space-y-5">
                <div className="group">
                  <label className="block text-sm font-semibold text-white mb-2">Username</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full rounded-xl border border-slate-600/50 bg-slate-700/40 px-4 py-3 text-slate-100 placeholder-slate-400 outline-none transition-all duration-300 focus:border-blue-500/80 focus:bg-slate-700/60 focus:shadow-lg focus:shadow-blue-500/20"
                      placeholder="Enter your username"
                      required
                    />
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60">
                      👤
                    </div>
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-semibold text-white mb-2">Password</label>
                  <div className="relative">
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-xl border border-slate-600/50 bg-slate-700/40 px-4 py-3 text-slate-100 placeholder-slate-400 outline-none transition-all duration-300 focus:border-blue-500/80 focus:bg-slate-700/60 focus:shadow-lg focus:shadow-blue-500/20"
                      placeholder="Enter your password"
                      required
                    />
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60">
                      🔒
                    </div>
                  </div>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="animate-slide-up rounded-xl border border-red-500/40 bg-red-500/15 p-4 text-red-200 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-red-500/30">
                      <span className="text-lg">⚠️</span>
                    </div>
                    <div className="text-sm font-medium">{error}</div>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="group relative w-full overflow-hidden rounded-xl bg-linear-to-r from-blue-600 to-purple-600 py-3 text-lg font-semibold text-white shadow-lg shadow-blue-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/50 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                <div className="absolute inset-0 bg-linear-to-r from-blue-700 to-purple-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                <div className="relative flex items-center justify-center gap-2">
                  {submitting ? (
                    <>
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-800 border-t-transparent" />
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <span>🚀</span>
                      <span>Sign In</span>
                    </>
                  )}
                </div>
              </button>
            </form>

            {/* Footer */}
            <div className="relative mt-8 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/20"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-linear-to-r from-blue-600 via-purple-600 to-indigo-800 px-4 text-sm text-blue-200">or</span>
              </div>
            </div>

            <div className="mt-6 text-center">
              <p className="text-blue-100">
                New admin?{" "}
                <Link
                  className="font-bold text-white underline decoration-2 underline-offset-2 transition-all duration-300 hover:text-blue-200 hover:decoration-blue-200"
                  to="/register"
                >
                  Create account
                </Link>
              </p>
            </div>
          </div>

          {/* Bottom decorative elements */}
          <div className="mt-8 flex justify-center gap-4">
            <div className="h-2 w-2 rounded-full bg-white/30 animate-pulse"></div>
            <div className="h-2 w-2 rounded-full bg-white/20 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            <div className="h-2 w-2 rounded-full bg-white/30 animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}

