import { useCallback, useEffect, useMemo, useState } from "react";
import Modal from "../components/Modal.jsx";
import { createStudent, deleteStudent, getStudents, updateStudent } from "../services/studentsApi.js";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  course: "",
  feesStatus: "Pending",
  feesAmount: "",
  feesFromDate: "",
  feesToDate: "",
};

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 8, total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(8);

  const [search, setSearch] = useState("");
  const [course, setCourse] = useState("");
  const [feesStatus, setFeesStatus] = useState("");

  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [debouncedCourse, setDebouncedCourse] = useState("");
  const [debouncedFeesStatus, setDebouncedFeesStatus] = useState("");

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search);
      setDebouncedCourse(course);
      setDebouncedFeesStatus(feesStatus);
    }, 400);
    return () => clearTimeout(t);
  }, [search, course, feesStatus]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, debouncedCourse, debouncedFeesStatus]);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await getStudents({
        page,
        limit,
        search: debouncedSearch || undefined,
        course: debouncedCourse || undefined,
        feesStatus: debouncedFeesStatus || undefined,
      });

      setStudents(res?.data?.students || []);
      setPagination(res?.data?.pagination || { page, limit, total: 0, totalPages: 1 });
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load students");
    } finally {
      setLoading(false);
    }
  }, [page, limit, debouncedSearch, debouncedCourse, debouncedFeesStatus]);

  useEffect(() => {
    load();
  }, [load]);

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const openAdd = useCallback(() => {
    setEditingId(null);
    setForm(initialForm);
    setFormError("");
    setFormOpen(true);
  }, []);

  const openEdit = useCallback((student) => {
    setEditingId(student._id);
    setForm({
      name: student.name || "",
      email: student.email || "",
      phone: student.phone || "",
      course: student.course || "",
      feesStatus: student.feesStatus || "Pending",
      feesAmount: student.feesAmount || "",
      feesFromDate: student.feesFromDate ? new Date(student.feesFromDate).toISOString().split("T")[0] : "",
      feesToDate: student.feesToDate ? new Date(student.feesToDate).toISOString().split("T")[0] : "",
    });
    setFormError("");
    setFormOpen(true);
  }, []);

  const onSubmit = useCallback(async (e) => {
    e.preventDefault();
    setFormError("");
    setFormSubmitting(true);
    try {
      const payload = {
        name: form.name,
        email: form.email,
        phone: form.phone,
        course: form.course,
        feesStatus: form.feesStatus,
      };

      if (form.feesStatus === "Paid") {
        payload.feesAmount = Number(form.feesAmount) || 0;
        payload.feesFromDate = form.feesFromDate || null;
        payload.feesToDate = form.feesToDate || null;
      } else {
        payload.feesAmount = null;
        payload.feesFromDate = null;
        payload.feesToDate = null;
      }

      if (editingId) {
        await updateStudent(editingId, payload);
      } else {
        await createStudent(payload);
      }

      setFormOpen(false);
      await load();
    } catch (err) {
      setFormError(err?.response?.data?.message || "Failed to save student");
    } finally {
      setFormSubmitting(false);
    }
  }, [editingId, form, load]);

  const doDelete = useCallback(
    async (id) => {
      const ok = window.confirm("Delete this student? This cannot be undone.");
      if (!ok) return;
      try {
        setLoading(true);
        await deleteStudent(id);
        await load();
      } catch (err) {
        setError(err?.response?.data?.message || "Failed to delete student");
      } finally {
        setLoading(false);
      }
    },
    [load]
  );

  const hasPrev = page > 1;
  const hasNext = page < pagination.totalPages;

  const headerRight = useMemo(() => {
    return (
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-end">
        <button
          onClick={openAdd}
          className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-50 dark:text-slate-900"
        >
          Add Student
        </button>
      </div>
    );
  }, [openAdd]);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/30">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-lg font-semibold">Students</h1>
            {/* <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Hostel-scoped CRUD with pagination/search/filter.
            </p> */}
          </div>
          {headerRight}
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium">Search</label>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Name, email, phone, course..."
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Course</label>
            <input
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              placeholder="e.g. B.Tech"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Fees</label>
            <select
              value={feesStatus}
              onChange={(e) => setFeesStatus(e.target.value)}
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
              {[5, 8, 12, 20].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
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
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Name</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Email</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Phone</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Course</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Fees</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Assigned Room</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Actions</th>
              </tr>
            </thead>
            <tbody className="block md:table-row-group divide-y divide-slate-100 bg-white dark:bg-slate-950/30 dark:divide-slate-800/50">
              {loading ? (
                <tr className="block md:table-row">
                  <td colSpan={7} className="block md:table-cell px-4 py-8 text-center text-sm text-slate-600 dark:text-slate-300">
                    Loading...
                  </td>
                </tr>
              ) : students.length === 0 ? (
                <tr className="block md:table-row">
                  <td colSpan={7} className="block md:table-cell px-4 py-8 text-center text-sm text-slate-600 dark:text-slate-300">
                    No students found for this hostel.
                  </td>
                </tr>
              ) : (
                students.map((s) => (
                  <tr key={s._id} className="block md:table-row hover:bg-slate-50/60 dark:hover:bg-slate-800/40 p-4 md:p-0">
                    <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50 text-sm text-slate-800 dark:text-slate-100">
                      <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Name</span>
                      <span className="font-semibold md:font-normal">{s.name}</span>
                    </td>
                    <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50 text-sm text-slate-800 dark:text-slate-100">
                      <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Email</span>
                      <span>{s.email}</span>
                    </td>
                    <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50 text-sm text-slate-800 dark:text-slate-100">
                      <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Phone</span>
                      <span>{s.phone}</span>
                    </td>
                    <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50 text-sm text-slate-800 dark:text-slate-100">
                      <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Course</span>
                      <span>{s.course}</span>
                    </td>
                    <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50 text-sm">
                      <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Fees</span>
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
                    <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50 text-sm text-slate-800 dark:text-slate-100">
                      <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Room</span>
                      <span>{s.assignedRoom?.roomNumber || "-"}</span>
                    </td>
                    <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 text-sm mt-2 md:mt-0">
                      <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Actions</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openEdit(s)}
                          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-200 shadow-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => doDelete(s._id)}
                          className="rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-50 dark:border-red-900/40 dark:bg-red-950/20 dark:text-red-200 shadow-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-slate-600 dark:text-slate-300">
            Showing page <span className="font-semibold text-slate-900 dark:text-slate-50">{page}</span> of{" "}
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

      <Modal
        open={formOpen}
        title={editingId ? "Edit Student" : "Add Student"}
        onClose={() => {
          if (formSubmitting) return;
          setFormOpen(false);
        }}
      >
        <form onSubmit={onSubmit} className="space-y-4">
          {formError ? (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-200">
              {formError}
            </div>
          ) : null}

          <div>
            <label className="mb-1 block text-sm font-medium">Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
              type="email"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Phone</label>
            <input
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Course</label>
            <input
              value={form.course}
              onChange={(e) => setForm((f) => ({ ...f, course: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Fees Status</label>
            <select
              value={form.feesStatus}
              onChange={(e) => setForm((f) => ({ ...f, feesStatus: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
            >
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
            </select>
          </div>

          {form.feesStatus === "Paid" && (
            <>
              <div>
                <label className="mb-1 block text-sm font-medium">Amount Paid</label>
                <input
                  type="number"
                  min="0"
                  value={form.feesAmount}
                  onChange={(e) => setForm((f) => ({ ...f, feesAmount: e.target.value }))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-sm font-medium">From Date</label>
                  <input
                    type="date"
                    value={form.feesFromDate}
                    onChange={(e) => setForm((f) => ({ ...f, feesFromDate: e.target.value }))}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                    required
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium">To Date</label>
                  <input
                    type="date"
                    value={form.feesToDate}
                    onChange={(e) => setForm((f) => ({ ...f, feesToDate: e.target.value }))}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                    required
                  />
                </div>
              </div>
            </>
          )}

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                if (formSubmitting) return;
                setFormOpen(false);
              }}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-200"
            >
              Cancel
            </button>
            <button
              disabled={formSubmitting}
              type="submit"
              className="ml-auto rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60 dark:bg-slate-50 dark:text-slate-900"
            >
              {formSubmitting ? "Saving..." : editingId ? "Save Changes" : "Create Student"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

