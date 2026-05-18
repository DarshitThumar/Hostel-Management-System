import { useCallback, useEffect, useState } from "react";
import { api } from "../services/api.js";

export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/api/complaints/admin");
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

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/api/complaints/admin/${id}`, { status });
      load();
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to update status");
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/30">
        <h1 className="text-lg font-semibold">Complaints</h1>
        
        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-200">
            {error}
          </div>
        )}

        <div className="mt-5 rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full border-collapse">
            <thead className="hidden md:table-header-group bg-slate-50 text-left text-sm dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Student</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Room</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Title</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Description</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Status</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Action</th>
              </tr>
            </thead>
            <tbody className="block md:table-row-group divide-y divide-slate-100 bg-white dark:bg-slate-950/30 dark:divide-slate-800/50">
              {loading ? (
                <tr className="block md:table-row">
                  <td colSpan={6} className="block md:table-cell px-4 py-8 text-center text-sm text-slate-600 dark:text-slate-300">
                    Loading...
                  </td>
                </tr>
              ) : complaints.length === 0 ? (
                <tr className="block md:table-row">
                  <td colSpan={6} className="block md:table-cell px-4 py-8 text-center text-sm text-slate-600 dark:text-slate-300">
                    No complaints found.
                  </td>
                </tr>
              ) : (
                complaints.map((c) => (
                  <tr key={c._id} className="block md:table-row hover:bg-slate-50/60 dark:hover:bg-slate-800/40 p-4 md:p-0">
                    <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50 text-sm font-semibold text-slate-800 dark:text-slate-100">
                      <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Student</span>
                      <span>{c.student?.name}</span>
                    </td>
                    <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50 text-sm text-slate-700 dark:text-slate-200">
                      <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Room</span>
                      <span>{c.student?.assignedRoom?.roomNumber || "-"}</span>
                    </td>
                    <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50 text-sm font-semibold text-slate-800 dark:text-slate-100">
                      <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Title</span>
                      <span>{c.title}</span>
                    </td>
                    <td className="block md:table-cell px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50 text-sm text-slate-600 dark:text-slate-300">
                      <span className="md:hidden font-medium text-slate-500 dark:text-slate-400 block mb-1">Description</span>
                      <p className="max-w-xs truncate" title={c.description}>{c.description}</p>
                    </td>
                    <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50 text-sm">
                      <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Status</span>
                      <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                        c.status === "Pending" ? "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200" :
                        c.status === "In Progress" ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-200" :
                        "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-200"
                      }`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 text-sm mt-2 md:mt-0">
                      <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Action</span>
                      <select
                        value={c.status}
                        onChange={(e) => updateStatus(c._id, e.target.value)}
                        className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
