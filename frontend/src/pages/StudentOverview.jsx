import { useCallback, useEffect, useState, useContext } from "react";
import { api } from "../services/api.js";
import { AuthContext } from "../context/AuthContext.jsx";
import Modal from "../components/Modal.jsx";

export default function StudentOverview() {
  const { student } = useContext(AuthContext);
  const [me, setMe] = useState(null);
  const [menu, setMenu] = useState([]);
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showPayModal, setShowPayModal] = useState(false);
  const [monthsToPay, setMonthsToPay] = useState(1);
  const [paySubmitting, setPaySubmitting] = useState(false);
  const [payError, setPayError] = useState("");
  const [paySuccess, setPaySuccess] = useState("");

  const loadData = useCallback(async () => {
    try {
      const [meRes, menuRes, noticesRes] = await Promise.all([
        api.get("/api/auth/student/me"),
        api.get("/api/mess-menu"),
        api.get("/api/notices")
      ]);
      setMe(meRes.data?.student);
      setMenu(menuRes.data?.menu || []);
      setNotices(noticesRes.data?.notices || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (loading) return <div className="p-8 text-center">Loading your portal...</div>;

  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const todaysMenu = menu.find(m => m.dayOfWeek === today) || {};

  const monthlyFee = me?.hostel?.monthlyFee || 0;
  const totalAmountToPay = monthsToPay * monthlyFee;

  async function handlePayFees(e) {
    e.preventDefault();
    setPayError("");
    setPaySuccess("");
    setPaySubmitting(true);
    try {
      const res = await api.post("/api/auth/student/pay-fee", { monthsToPay: Number(monthsToPay) });
      setPaySuccess(res.data.message || "Payment successful!");
      setMe(res.data.student);
      setTimeout(() => {
        setShowPayModal(false);
        setPaySuccess("");
        setMonthsToPay(1);
      }, 2000);
    } catch (err) {
      setPayError(err?.response?.data?.message || "Failed to process payment");
    } finally {
      setPaySubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Welcome back, {me?.name}!</h1>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Profile Details */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/30">
          <h2 className="text-lg font-semibold mb-4 border-b pb-2 dark:border-slate-700">My Details</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-slate-500">Email:</span> <span className="font-medium">{me?.email}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Course:</span> <span className="font-medium">{me?.course}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Room:</span> <span className="font-medium text-blue-600 dark:text-blue-400">{me?.assignedRoom?.roomNumber || "Not Assigned"}</span></div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-slate-500">Fees Status:</span> 
              <div className="flex items-center gap-3">
                <span className={`font-medium ${me?.feesStatus === "Paid" ? "text-green-600" : "text-orange-600"}`}>
                  {me?.feesStatus}
                </span>
                <button
                  onClick={() => setShowPayModal(true)}
                  className="rounded-lg bg-blue-600 px-3 py-1.5 text-md font-semibold text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Pay Fees
                </button>
              </div>
            </div>
            {me?.feesStatus === "Paid" && me?.feesToDate && (
              <div className="flex justify-between"><span className="text-slate-500">Paid Until:</span> <span className="font-medium text-slate-700 dark:text-slate-300">{new Date(me.feesToDate).toLocaleDateString()}</span></div>
            )}
          </div>
          
        </div>

        {/* Today's Menu */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/30">
          <h2 className="text-lg font-semibold mb-4 border-b pb-2 dark:border-slate-700">Today's Menu ({today})</h2>
          <div className="space-y-3 text-sm">
            <div><span className="font-medium text-slate-500">Breakfast:</span> {todaysMenu.breakfast || "-"}</div>
            <div><span className="font-medium text-slate-500">Lunch:</span> {todaysMenu.lunch || "-"}</div>
            <div><span className="font-medium text-slate-500">Snacks:</span> {todaysMenu.snacks || "-"}</div>
            <div><span className="font-medium text-slate-500">Dinner:</span> {todaysMenu.dinner || "-"}</div>
          </div>
        </div>
      </div>

      {/* Notice Board */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/30">
        <h2 className="text-lg font-semibold mb-4 border-b pb-2 dark:border-slate-700">Recent Notices</h2>
        {notices.length === 0 ? (
          <p className="text-sm text-slate-500">No recent notices.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {notices.map((n) => (
              <div key={n._id} className="rounded-xl border border-slate-200 bg-yellow-50 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-800/50">
                <div className="text-xs text-slate-500 mb-1">{new Date(n.createdAt).toLocaleDateString()}</div>
                <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-2">{n.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-wrap">{n.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal open={showPayModal} onClose={() => !paySubmitting && setShowPayModal(false)} title="Pay Hostel Fees">
        <form onSubmit={handlePayFees} className="space-y-4">
          {payError && (
            <div className="rounded-lg bg-red-50 p-3 text-sm text-red-800 dark:bg-red-900/30 dark:text-red-200 border border-red-200 dark:border-red-800">
              {payError}
            </div>
          )}
          {paySuccess && (
            <div className="rounded-lg bg-green-50 p-3 text-sm text-green-800 dark:bg-green-900/30 dark:text-green-200 border border-green-200 dark:border-green-800">
              {paySuccess}
            </div>
          )}

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50 text-sm">
            <div className="flex justify-between mb-2">
              <span className="text-slate-500">Hostel Monthly Fee:</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">₹{monthlyFee}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Current Status:</span>
              <span className={`font-semibold ${me?.feesStatus === "Paid" ? "text-green-600" : "text-orange-600"}`}>
                {me?.feesStatus}
              </span>
            </div>
            {me?.feesToDate && (
              <div className="flex justify-between mt-2">
                <span className="text-slate-500">Currently Paid Until:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {new Date(me.feesToDate).toLocaleDateString()}
                </span>
              </div>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Number of Months to Pay
            </label>
            <input
              type="number"
              min="1"
              max="12"
              value={monthsToPay}
              onChange={(e) => setMonthsToPay(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
              required
            />
            <p className="mt-2 text-xs text-slate-500">
              Payments always cover full calendar months starting from the 1st of the month.
            </p>
          </div>

          <div className="rounded-xl bg-blue-50 p-4 border border-blue-100 dark:bg-blue-900/20 dark:border-blue-800/50">
            <div className="flex justify-between items-center text-lg font-bold text-blue-900 dark:text-blue-100">
              <span>Total Amount:</span>
              <span>₹{totalAmountToPay}</span>
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setShowPayModal(false)}
              disabled={paySubmitting}
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={paySubmitting || totalAmountToPay <= 0}
              className="rounded-lg bg-blue-600 px-6 py-2 text-sm font-medium text-slate-600 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg transition-all"
            >
              {paySubmitting ? "Processing..." : "Confirm Payment"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
