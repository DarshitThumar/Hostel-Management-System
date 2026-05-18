import { useCallback, useEffect, useState } from "react";
import { api } from "../services/api.js";
import Modal from "../components/Modal.jsx";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function MessMenuPage() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState({ dayOfWeek: "Monday", breakfast: "", lunch: "", dinner: "", snacks: "" });

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/api/mess-menu");
      setMenu(res?.data?.menu || []);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load mess menu");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openEdit = (day) => {
    const existing = menu.find(m => m.dayOfWeek === day);
    setForm({
      dayOfWeek: day,
      breakfast: existing?.breakfast || "",
      lunch: existing?.lunch || "",
      dinner: existing?.dinner || "",
      snacks: existing?.snacks || ""
    });
    setFormOpen(true);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put("/api/mess-menu", form);
      setFormOpen(false);
      load();
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to save menu");
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/30">
        <h1 className="text-lg font-semibold mb-6">Weekly Mess Menu</h1>

        {error && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-200">
            {error}
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {DAYS.map(day => {
            const dayMenu = menu.find(m => m.dayOfWeek === day) || {};
            return (
              <div key={day} className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/50">
                <div className="flex items-center justify-between mb-3 border-b border-slate-200 pb-2 dark:border-slate-700">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-100">{day}</h3>
                  <button onClick={() => openEdit(day)} className="text-xs font-medium text-cyan-600 hover:text-cyan-700 dark:text-cyan-400">Edit</button>
                </div>
                <div className="space-y-2 text-sm">
                  <div><span className="font-medium text-slate-500">Breakfast:</span> {dayMenu.breakfast || "-"}</div>
                  <div><span className="font-medium text-slate-500">Lunch:</span> {dayMenu.lunch || "-"}</div>
                  <div><span className="font-medium text-slate-500">Snacks:</span> {dayMenu.snacks || "-"}</div>
                  <div><span className="font-medium text-slate-500">Dinner:</span> {dayMenu.dinner || "-"}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title={`Edit Menu - ${form.dayOfWeek}`}>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Breakfast</label>
            <input
              value={form.breakfast}
              onChange={e => setForm({...form, breakfast: e.target.value})}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Lunch</label>
            <input
              value={form.lunch}
              onChange={e => setForm({...form, lunch: e.target.value})}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Snacks</label>
            <input
              value={form.snacks}
              onChange={e => setForm({...form, snacks: e.target.value})}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Dinner</label>
            <input
              value={form.dinner}
              onChange={e => setForm({...form, dinner: e.target.value})}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
            />
          </div>
          <div className="flex justify-end pt-4">
            <button type="submit" className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-slate-50 dark:text-slate-900">
              Save Menu
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
