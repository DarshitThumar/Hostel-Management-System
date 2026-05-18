import { useCallback, useEffect, useState } from "react";
import { api } from "../services/api.js";
import Modal from "../components/Modal.jsx";

export default function NoticesPage() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState({ title: "", content: "" });

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/api/notices");
      setNotices(res?.data?.notices || []);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load notices");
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
      await api.post("/api/notices", form);
      setFormOpen(false);
      setForm({ title: "", content: "" });
      load();
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to create notice");
    }
  };

  const doDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this notice?")) return;
    try {
      await api.delete(`/api/notices/${id}`);
      load();
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to delete notice");
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/30">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-lg font-semibold">Notice Board</h1>
          <button onClick={() => setFormOpen(true)} className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-50 dark:text-slate-900">
            Post Notice
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-200">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-sm text-slate-500">Loading notices...</div>
        ) : notices.length === 0 ? (
          <div className="text-sm text-slate-500">No notices posted yet.</div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {notices.map((n) => (
              <div key={n._id} className="relative rounded-xl border border-slate-200 bg-yellow-50/50 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
                <button onClick={() => doDelete(n._id)} className="absolute top-4 right-4 text-slate-400 hover:text-red-500">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <div className="text-xs text-slate-500 mb-2">{new Date(n.createdAt).toLocaleDateString()}</div>
                <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-2">{n.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-wrap">{n.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title="Post New Notice">
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Title</label>
            <input
              required
              value={form.title}
              onChange={e => setForm({...form, title: e.target.value})}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Content</label>
            <textarea
              required
              rows={4}
              value={form.content}
              onChange={e => setForm({...form, content: e.target.value})}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
            />
          </div>
          <div className="flex justify-end pt-4">
            <button type="submit" className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-slate-50 dark:text-slate-900">
              Post Notice
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
