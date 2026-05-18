import { useCallback, useEffect, useMemo, useState } from "react";
import { getStudents, updateStudent } from "../services/studentsApi.js";
import Modal from "../components/Modal.jsx";

export default function FeesPage() {
  const [students, setStudents] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [search, setSearch] = useState("");
  const [feesFilter, setFeesFilter] = useState(""); // Paid / Pending / ""
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [paymentModalData, setPaymentModalData] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, feesFilter]);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await getStudents({
        page,
        limit,
        search: debouncedSearch || undefined,
        feesStatus: feesFilter || undefined,
      });
      setStudents(res?.data?.students || []);
      setPagination(res?.data?.pagination || { page, limit, total: 0, totalPages: 1 });
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load fees list");
    } finally {
      setLoading(false);
    }
  }, [page, limit, debouncedSearch, feesFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const hasPrev = page > 1;
  const hasNext = page < pagination.totalPages;

  const markPending = useCallback(
    async (student) => {
      if (!window.confirm("Mark as Pending? This will clear payment details.")) return;
      setLoading(true);
      setError("");
      try {
        await updateStudent(student._id, { 
          feesStatus: "Pending",
          feesAmount: null,
          feesFromDate: null,
          feesToDate: null
        });
        await load();
      } catch (err) {
        setError(err?.response?.data?.message || "Failed to update fees status");
      } finally {
        setLoading(false);
      }
    },
    [load]
  );

  const handleMarkPaid = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const feesAmount = fd.get("amount");
    const feesFromDate = fd.get("fromDate");
    const feesToDate = fd.get("toDate");

    setLoading(true);
    setError("");
    try {
      await updateStudent(paymentModalData._id, {
        feesStatus: "Paid",
        feesAmount: Number(feesAmount),
        feesFromDate,
        feesToDate
      });
      setPaymentModalData(null);
      await load();
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to mark as paid");
    } finally {
      setLoading(false);
    }
  };

  const headerRight = useMemo(() => {
    return (
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:items-end">
        <div className="sm:col-span-2">
          <label className="mb-1 block text-sm font-medium">Search</label>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Name, email, phone..."
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Filter</label>
          <select
            value={feesFilter}
            onChange={(e) => setFeesFilter(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
          >
            <option value="">All</option>
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Rows</label>
          <select
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
          >
            {[5, 10, 15, 20].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
        <div />
      </div>
    );
  }, [search, feesFilter, limit]);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/30">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold">Fees</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Mark fees as `Paid` / `Pending` for students in your hostel.
            </p>
          </div>
          {headerRight}
        </div>

        {error ? (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-200">
            {error}
          </div>
        ) : null}

        <div className="mt-5 rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full border-collapse">
            <thead className="hidden md:table-header-group bg-slate-50 text-left text-sm dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Student</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Course</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Fees Status</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Details</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Action</th>
              </tr>
            </thead>
            <tbody className="block md:table-row-group divide-y divide-slate-100 bg-white dark:bg-slate-950/30 dark:divide-slate-800/50">
              {loading ? (
                <tr className="block md:table-row">
                  <td colSpan={5} className="block md:table-cell px-4 py-8 text-center text-sm text-slate-600 dark:text-slate-300">
                    Loading...
                  </td>
                </tr>
              ) : students.length === 0 ? (
                <tr className="block md:table-row">
                  <td colSpan={5} className="block md:table-cell px-4 py-8 text-center text-sm text-slate-600 dark:text-slate-300">
                    No students found.
                  </td>
                </tr>
              ) : (
                students.map((s) => (
                  <tr key={s._id} className="block md:table-row hover:bg-slate-50/60 dark:hover:bg-slate-800/40 p-4 md:p-0">
                    <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50">
                      <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Student</span>
                      <div className="text-right md:text-left">
                        <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                          {s.name}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-300">{s.email}</div>
                      </div>
                    </td>
                    <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50 text-sm text-slate-700 dark:text-slate-200">
                      <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Course</span>
                      <span>{s.course}</span>
                    </td>
                    <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50 text-sm">
                      <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Fees Status</span>
                      <span
                        className={[
                          "inline-flex rounded-full px-2 py-1 text-xs font-semibold",
                          s.feesStatus === "Paid"
                            ? "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-200"
                            : "bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-200",
                        ].join(" ")}
                      >
                        {s.feesStatus}
                      </span>
                    </td>
                    <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50 text-sm text-slate-600 dark:text-slate-300">
                      <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Details</span>
                      <div className="text-right md:text-left">
                        {s.feesStatus === "Paid" && s.feesAmount ? (
                          <>
                            <div className="font-semibold text-slate-800 dark:text-slate-100">
                              ₹{s.feesAmount}
                            </div>
                            {s.feesFromDate && s.feesToDate && (
                              <div className="text-xs">
                                {new Date(s.feesFromDate).toLocaleDateString()} -{" "}
                                {new Date(s.feesToDate).toLocaleDateString()}
                              </div>
                            )}
                          </>
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
                      </div>
                    </td>
                    <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 text-sm mt-2 md:mt-0">
                      <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Action</span>
                      <button
                        onClick={() => s.feesStatus === "Paid" ? markPending(s) : setPaymentModalData(s)}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-200 shadow-sm"
                      >
                        Mark {s.feesStatus === "Paid" ? "Pending" : "Paid"}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-slate-600 dark:text-slate-300">
            Page{" "}
            <span className="font-semibold text-slate-900 dark:text-slate-50">{page}</span> of{" "}
            <span className="font-semibold text-slate-900 dark:text-slate-50">{pagination.totalPages}</span>{" "}
            (Total: <span className="font-semibold text-slate-900 dark:text-slate-50">{pagination.total}</span>)
          </div>

          <div className="flex items-center gap-2">
            <button
              disabled={!hasPrev || loading}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-200"
            >
              Prev
            </button>
            <button
              disabled={!hasNext || loading}
              onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-200"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      <Modal open={!!paymentModalData} onClose={() => setPaymentModalData(null)} title="Mark Fees as Paid">
        {paymentModalData && (
          <form onSubmit={handleMarkPaid} className="space-y-4">
            <div className="mb-4 rounded-lg bg-slate-50 p-3 dark:bg-slate-800/50">
              <div className="font-semibold">{paymentModalData.name}</div>
              <div className="text-sm text-slate-500">{paymentModalData.course}</div>
            </div>
            
            <div>
              <label className="mb-1 block text-sm font-medium">Amount Paid</label>
              <input
                name="amount"
                type="number"
                required
                min="0"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                placeholder="e.g. 5000"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1 block text-sm font-medium">From Date</label>
                <input
                  name="fromDate"
                  type="date"
                  required
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">To Date</label>
                <input
                  name="toDate"
                  type="date"
                  required
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setPaymentModalData(null)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? "Saving..." : "Save Payment"}
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}

