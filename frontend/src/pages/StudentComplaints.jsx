import { useCallback, useEffect, useState } from "react";
import { api } from "../services/api.js";
import Modal from "../components/Modal.jsx";

export default function StudentComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState({ title: "", description: "" });

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/api/complaints/student");
      setComplaints(res?.data?.complaints || []);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load complaints");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/api/complaints/student", form);
      setFormOpen(false);
      setForm({ title: "", description: "" });
      load();
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to submit complaint");
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/30">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-lg font-semibold">My Complaints</h1>
          <button onClick={() => setFormOpen(true)} className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700">
            Submit Complaint
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-200">
            {error}
          </div>
        )}

        <div className="mt-5 rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full border-collapse">
            <thead className="hidden md:table-header-group bg-slate-50 text-left text-sm dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Date</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Title</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Description</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Status</th>
              </tr>
            </thead>
            <tbody className="block md:table-row-group divide-y divide-slate-100 bg-white dark:bg-slate-950/30 dark:divide-slate-800/50">
              {loading ? (
                <tr className="block md:table-row">
                  <td colSpan={4} className="block md:table-cell px-4 py-8 text-center text-sm text-slate-600 dark:text-slate-300">
                    Loading...
                  </td>
                </tr>
              ) : complaints.length === 0 ? (
                <tr className="block md:table-row">
                  <td colSpan={4} className="block md:table-cell px-4 py-8 text-center text-sm text-slate-600 dark:text-slate-300">
                    You haven't submitted any complaints.
                  </td>
                </tr>
              ) : (
                complaints.map((c) => (
                  <tr key={c._id} className="block md:table-row hover:bg-slate-50/60 dark:hover:bg-slate-800/40 p-4 md:p-0">
                    <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50 text-sm text-slate-600 dark:text-slate-400">
                      <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Date</span>
                      <span>{new Date(c.createdAt).toLocaleDateString()}</span>
                    </td>
                    <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50 text-sm font-semibold text-slate-800 dark:text-slate-100">
                      <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Title</span>
                      <span>{c.title}</span>
                    </td>
                    <td className="block md:table-cell px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50 text-sm text-slate-600 dark:text-slate-300">
                      <span className="md:hidden font-medium text-slate-500 dark:text-slate-400 block mb-1">Description</span>
                      <p className="max-w-md">{c.description}</p>
                    </td>
                    <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 text-sm mt-2 md:mt-0">
                      <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Status</span>
                      <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                        c.status === "Pending" ? "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200" :
                        c.status === "In Progress" ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-200" :
                        "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-200"
                      }`}>
                        {c.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title="Submit Complaint">
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Title</label>
            <input
              required
              value={form.title}
              onChange={e => setForm({...form, title: e.target.value})}
              placeholder="e.g., Broken fan"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Description</label>
            <textarea
              required
              rows={4}
              value={form.description}
              onChange={e => setForm({...form, description: e.target.value})}
              placeholder="Provide details about the issue..."
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
            />
          </div>
          <div className="flex justify-end pt-4">
            <button type="submit" className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">
              Submit
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
