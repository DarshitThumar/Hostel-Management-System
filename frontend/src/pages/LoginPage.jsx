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
  const [loginType, setLoginType] = useState("student"); // Default to student
  const [studentStep, setStudentStep] = useState(1);
  const [otp, setOtp] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      if (loginType === "admin") {
        await auth.login(username, password);
        navigate("/dashboard", { replace: true });
      } else {
        if (studentStep === 1) {
          const res = await auth.sendStudentOtp(username); // username is email here
          setStudentStep(2);
          if (res?.testOtp) {
            alert(`TESTING MODE: Your OTP is ${res.testOtp}\n(Normally this would only be in your email)`);
          }
        } else {
          await auth.studentLogin(username, otp);
          navigate("/student/dashboard", { replace: true });
        }
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Operation failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-linear-to-br from-slate-50 via-sky-50 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-linear-to-br from-blue-400/20 to-purple-500/20 dark:from-blue-500/20 dark:to-purple-600/20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-linear-to-br from-indigo-400/20 to-blue-500/20 dark:from-indigo-500/20 dark:to-blue-600/20 blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-linear-to-br from-purple-400/10 to-blue-500/10 dark:from-purple-500/10 dark:to-blue-600/10 blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>
      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 h-4 w-4 rounded-full bg-slate-400/20 dark:bg-white/20 animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }}></div>
        <div className="absolute top-40 right-32 h-6 w-6 rounded-lg bg-slate-400/10 dark:bg-white/10 rotate-45 animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }}></div>
        <div className="absolute bottom-32 left-1/4 h-3 w-3 rounded-full bg-slate-400/30 dark:bg-white/30 animate-bounce" style={{ animationDelay: '2s', animationDuration: '2.5s' }}></div>
        <div className="absolute top-1/3 right-20 h-5 w-5 rounded-lg bg-slate-400/15 dark:bg-white/15 rotate-12 animate-bounce" style={{ animationDelay: '3s', animationDuration: '3.5s' }}></div>
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-md items-center p-4">
        <div className="w-full animate-bounce-in">
          {/* Enhanced Card */}
          <div className="relative overflow-hidden rounded-2xl border border-white/50 bg-white/70 backdrop-blur-xl p-8 shadow-2xl dark:border-slate-800/50 dark:bg-slate-900/50">
            {/* Card gradient overlay */}
            <div className="absolute inset-0 pointer-events-none bg-linear-to-br from-blue-500/5 via-transparent to-purple-500/5"></div>

            {/* Header */}
            <div className="relative text-center">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-linear-to-br from-white to-blue-50 text-4xl shadow-xl backdrop-blur-sm dark:shadow-2xl">
                🏨
              </div>
              <h1 className="text-3xl font-bold text-slate-800 mb-2 dark:text-white">
                Welcome Back
              </h1>
              <p className="text-slate-600 text-lg dark:text-blue-100">
                Sign in to your hostel account
              </p>
              
              <div className="mt-6 flex bg-slate-200/50 dark:bg-slate-800/50 p-1 rounded-xl">
                <button
                  onClick={() => setLoginType("student")}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                    loginType === "student"
                      ? "bg-white dark:bg-slate-700 shadow-sm text-blue-600 dark:text-blue-400"
                      : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
                >
                  Student
                </button>
                <button
                  onClick={() => setLoginType("admin")}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                    loginType === "admin"
                      ? "bg-white dark:bg-slate-700 shadow-sm text-blue-600 dark:text-blue-400"
                      : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
                >
                  Admin
                </button>
              </div>
            </div>

            {/* Form */}
            <form className="relative mt-8 space-y-6" onSubmit={onSubmit}>
              <div className="space-y-5">
                
                {/* Admin Flow */}
                {loginType === "admin" && (
                  <>
                    <div className="group">
                      <label className="block text-sm font-semibold text-slate-700 mb-2 dark:text-white">Username</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white/50 px-4 py-3 text-slate-800 placeholder-slate-400 outline-none transition-all duration-300 focus:border-blue-500/80 focus:bg-white focus:shadow-lg focus:shadow-blue-500/20 dark:border-slate-700/50 dark:bg-slate-800/40 dark:text-slate-100 dark:focus:bg-slate-800/60"
                          placeholder="Enter your username"
                          required
                        />
                        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 dark:text-white/60">👤</div>
                      </div>
                    </div>
                    <div className="group">
                      <label className="block text-sm font-semibold text-slate-700 mb-2 dark:text-white">Password</label>
                      <div className="relative">
                        <input
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white/50 px-4 py-3 text-slate-800 placeholder-slate-400 outline-none transition-all duration-300 focus:border-blue-500/80 focus:bg-white focus:shadow-lg focus:shadow-blue-500/20 dark:border-slate-700/50 dark:bg-slate-800/40 dark:text-slate-100 dark:focus:bg-slate-800/60"
                          placeholder="Enter your password"
                          required
                        />
                        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 dark:text-white/60">🔒</div>
                      </div>
                    </div>
                  </>
                )}

                {/* Student Flow */}
                {loginType === "student" && studentStep === 1 && (
                  <div className="group">
                    <label className="block text-sm font-semibold text-slate-700 mb-2 dark:text-white">Email Address</label>
                    <div className="relative">
                      <input
                        type="email"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white/50 px-4 py-3 text-slate-800 placeholder-slate-400 outline-none transition-all duration-300 focus:border-blue-500/80 focus:bg-white focus:shadow-lg focus:shadow-blue-500/20 dark:border-slate-700/50 dark:bg-slate-800/40 dark:text-slate-100 dark:focus:bg-slate-800/60"
                        placeholder="student@example.com"
                        required
                      />
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 dark:text-white/60">✉️</div>
                    </div>
                  </div>
                )}

                {loginType === "student" && studentStep === 2 && (
                  <div className="group">
                    <label className="block text-sm font-semibold text-slate-700 mb-2 dark:text-white">Enter OTP</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white/50 px-4 py-3 text-slate-800 placeholder-slate-400 outline-none transition-all duration-300 focus:border-blue-500/80 focus:bg-white focus:shadow-lg focus:shadow-blue-500/20 dark:border-slate-700/50 dark:bg-slate-800/40 dark:text-slate-100 dark:focus:bg-slate-800/60 tracking-widest text-center text-lg"
                        placeholder="------"
                        maxLength={6}
                        required
                      />
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 dark:text-white/60">🔑</div>
                    </div>
                    <div className="mt-3 text-center">
                      <button type="button" onClick={() => setStudentStep(1)} className="text-sm text-blue-600 hover:underline dark:text-blue-400">
                        Change Email Address
                      </button>
                    </div>
                  </div>
                )}

              </div>

              {/* Error */}
              {error && (
                <div className="animate-slide-up rounded-xl border border-red-500/40 bg-red-50/80 p-4 text-red-700 shadow-lg dark:bg-red-500/15 dark:text-red-200">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-red-100 dark:bg-red-500/30">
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
                className="group relative w-full overflow-hidden rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 py-3 text-lg font-semibold text-white shadow-lg shadow-blue-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/50 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 dark:from-blue-600 dark:to-purple-600"
              >
                <div className="absolute inset-0 bg-linear-to-r from-blue-700 to-indigo-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:from-blue-700 dark:to-purple-700"></div>
                <div className="relative flex items-center justify-center gap-2">
                  {submitting ? (
                    <>
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <span>{loginType === "student" && studentStep === 1 ? "✉️" : "🚀"}</span>
                      <span>
                        {loginType === "admin" ? "Sign In" 
                          : studentStep === 1 ? "Send OTP" 
                          : "Verify & Sign In"}
                      </span>
                    </>
                  )}
                </div>
              </button>
            </form>

            {loginType === "admin" && (
              <>
                {/* Footer */}
                <div className="relative mt-8 text-center">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200 dark:border-white/20"></div>
                  </div>
                  <div className="relative flex justify-center">
                    <span className="bg-white px-4 text-sm text-slate-500 dark:bg-transparent dark:text-blue-200">
                      <span className="dark:bg-slate-900 dark:px-2 rounded-lg">or</span>
                    </span>
                  </div>
                </div>

                <div className="mt-6 text-center">
                  <p className="text-slate-600 dark:text-blue-100">
                    New admin?{" "}
                    <Link
                      className="font-bold text-blue-600 underline decoration-2 underline-offset-2 transition-all duration-300 hover:text-blue-700 hover:decoration-blue-700 dark:text-white dark:hover:text-blue-200 dark:hover:decoration-blue-200"
                      to="/register"
                    >
                      Create account
                    </Link>
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Bottom decorative elements */}
          <div className="mt-8 flex justify-center gap-4">
            <div className="h-2 w-2 rounded-full bg-slate-400/30 animate-pulse dark:bg-white/30"></div>
            <div className="h-2 w-2 rounded-full bg-slate-400/20 animate-pulse dark:bg-white/20" style={{ animationDelay: '0.5s' }}></div>
            <div className="h-2 w-2 rounded-full bg-slate-400/30 animate-pulse dark:bg-white/30" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}

