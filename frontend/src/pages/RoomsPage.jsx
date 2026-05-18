import { useCallback, useEffect, useMemo, useState } from "react";
import Modal from "../components/Modal.jsx";
import { getStudents } from "../services/studentsApi.js";
import { assignRoomToStudent } from "../services/assignmentsApi.js";
import { createRoom, deleteRoom, getRoomAvailability, getRooms } from "../services/roomsApi.js";

const initialRoomForm = { roomNumber: "", capacity: 1 };

export default function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 8, total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(8);
  const [search, setSearch] = useState("");
  const [availableFilter, setAvailableFilter] = useState(""); // "", "true", "false"

  const [summary, setSummary] = useState({ availableRooms: 0, occupiedRooms: 0, totalRooms: 0 });

  const [roomModalOpen, setRoomModalOpen] = useState(false);
  const [roomForm, setRoomForm] = useState(initialRoomForm);
  const [roomFormSubmitting, setRoomFormSubmitting] = useState(false);
  const [roomFormError, setRoomFormError] = useState("");

  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [assignRoomId, setAssignRoomId] = useState(null);
  const [studentsDropdown, setStudentsDropdown] = useState([]);
  const [dropdownLoading, setDropdownLoading] = useState(false);
  const [assignStudentId, setAssignStudentId] = useState("");
  const [assignSubmitting, setAssignSubmitting] = useState(false);
  const [assignError, setAssignError] = useState("");

  const loadSummary = useCallback(async () => {
    try {
      const res = await getRoomAvailability();
      if (res?.data) setSummary(res.data);
    } catch {
      // Summary is non-critical; keep UI usable.
    }
  }, []);

  const loadRooms = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await getRooms({
        page,
        limit,
        search: search || undefined,
        available: availableFilter,
      });
      setRooms(res?.data?.rooms || []);
      setPagination(res?.data?.pagination || { page, limit, total: 0, totalPages: 1 });
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load rooms");
    } finally {
      setLoading(false);
    }
  }, [page, limit, search, availableFilter]);

  useEffect(() => {
    loadRooms();
    loadSummary();
  }, [loadRooms, loadSummary]);

  useEffect(() => {
    setPage(1);
  }, [search, availableFilter]);

  const hasPrev = page > 1;
  const hasNext = page < pagination.totalPages;

  const openAddRoom = useCallback(() => {
    setRoomForm(initialRoomForm);
    setRoomFormError("");
    setRoomModalOpen(true);
  }, []);

  const onCreateRoom = useCallback(
    async (e) => {
      e.preventDefault();
      setRoomFormError("");
      setRoomFormSubmitting(true);
      try {
        const payload = {
          roomNumber: roomForm.roomNumber,
          capacity: Number(roomForm.capacity),
        };
        await createRoom(payload);
        setRoomModalOpen(false);
        await loadRooms();
        await loadSummary();
      } catch (err) {
        setRoomFormError(err?.response?.data?.message || "Failed to create room");
      } finally {
        setRoomFormSubmitting(false);
      }
    },
    [roomForm, loadRooms, loadSummary]
  );

  const doDeleteRoom = useCallback(
    async (id) => {
      const ok = window.confirm("Delete this room? Occupants will be unassigned.");
      if (!ok) return;
      setLoading(true);
      setError("");
      try {
        await deleteRoom(id);
        await loadRooms();
        await loadSummary();
      } catch (err) {
        setError(err?.response?.data?.message || "Failed to delete room");
      } finally {
        setLoading(false);
      }
    },
    [loadRooms, loadSummary]
  );

  const openAssign = useCallback(
    async (room) => {
      setAssignRoomId(room._id);
      setAssignStudentId("");
      setAssignError("");
      setAssignModalOpen(true);
      setStudentsDropdown([]);

      setDropdownLoading(true);
      try {
        const res = await getStudents({ page: 1, limit: 100 });
        setStudentsDropdown(res?.data?.students || []);
      } catch (err) {
        setAssignError(err?.response?.data?.message || "Failed to load students for dropdown");
      } finally {
        setDropdownLoading(false);
      }
    },
    []
  );

  const onAssign = useCallback(
    async (e) => {
      e.preventDefault();
      if (!assignRoomId || !assignStudentId) return;
      setAssignError("");
      setAssignSubmitting(true);
      try {
        await assignRoomToStudent({ studentId: assignStudentId, roomId: assignRoomId });
        setAssignModalOpen(false);
        setAssignRoomId(null);
        await loadRooms();
        await loadSummary();
      } catch (err) {
        setAssignError(err?.response?.data?.message || "Failed to assign room");
      } finally {
        setAssignSubmitting(false);
      }
    },
    [assignRoomId, assignStudentId, loadRooms, loadSummary]
  );

  const statsCards = useMemo(() => {
    return (
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-green-200 bg-green-50 p-5 shadow-sm dark:border-green-900/40 dark:bg-green-950/20">
          <div className="text-sm text-green-800 dark:text-green-200">Available Rooms</div>
          <div className="mt-2 text-3xl font-semibold">{summary.availableRooms}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/30">
          <div className="text-sm text-slate-600 dark:text-slate-300">Total Rooms</div>
          <div className="mt-2 text-3xl font-semibold">{summary.totalRooms}</div>
        </div>
        <div className="rounded-2xl border border-orange-200 bg-orange-50 p-5 shadow-sm dark:border-orange-900/40 dark:bg-orange-950/20">
          <div className="text-sm text-orange-800 dark:text-orange-200">Occupied (Full)</div>
          <div className="mt-2 text-3xl font-semibold">{summary.occupiedRooms}</div>
        </div>
      </div>
    );
  }, [summary]);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/30">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-lg font-semibold">Rooms</h1>
          </div>
          <button
            onClick={openAddRoom}
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-50 dark:text-slate-900"
          >
            Add Room
          </button>
        </div>

        <div className="mt-4">{statsCards}</div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium">Search room number</label>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="e.g. A-101"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Availability</label>
            <select
              value={availableFilter}
              onChange={(e) => setAvailableFilter(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
            >
              <option value="">All</option>
              <option value="true">Available</option>
              <option value="false">Full</option>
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
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Room</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Capacity</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Occupied Seats</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Available Seats</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Occupancy</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">Actions</th>
              </tr>
            </thead>
            <tbody className="block md:table-row-group divide-y divide-slate-100 bg-white dark:bg-slate-950/30 dark:divide-slate-800/50">
              {loading ? (
                <tr className="block md:table-row">
                  <td colSpan={6} className="block md:table-cell px-4 py-8 text-center text-sm text-slate-600 dark:text-slate-300">
                    Loading...
                  </td>
                </tr>
              ) : rooms.length === 0 ? (
                <tr className="block md:table-row">
                  <td colSpan={6} className="block md:table-cell px-4 py-8 text-center text-sm text-slate-600 dark:text-slate-300">
                    No rooms found.
                  </td>
                </tr>
              ) : (
                rooms.map((r) => {
                  const occupiedSeats = Number(r.occupiedSeats || 0);
                  const capacity = Number(r.capacity || 1);
                  const occupancy = Math.round((occupiedSeats / capacity) * 100);
                  const canAssign = occupiedSeats < capacity;

                  return (
                    <tr key={r._id} className="block md:table-row hover:bg-slate-50/60 dark:hover:bg-slate-800/40 p-4 md:p-0">
                      <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50 text-sm font-semibold text-slate-800 dark:text-slate-100">
                        <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Room</span>
                        <span>{r.roomNumber}</span>
                      </td>
                      <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50 text-sm text-slate-700 dark:text-slate-200">
                        <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Capacity</span>
                        <span>{r.capacity}</span>
                      </td>
                      <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50 text-sm text-slate-700 dark:text-slate-200">
                        <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Occupied Seats</span>
                        <span>{occupiedSeats}</span>
                      </td>
                      <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50 text-sm">
                        <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Available Seats</span>
                        <span
                          className={[
                            "inline-flex rounded-full px-2 py-1 text-xs font-semibold",
                            canAssign
                              ? "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-200"
                              : "bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-200",
                          ].join(" ")}
                        >
                          {Number(r.availableSeats || 0)}
                        </span>
                      </td>
                      <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 border-b md:border-none border-slate-100 dark:border-slate-800/50 text-sm text-slate-700 dark:text-slate-200">
                        <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Occupancy</span>
                        <span>{occupancy}%</span>
                      </td>
                      <td className="flex justify-between md:table-cell items-center px-4 py-2 md:py-3 text-sm mt-2 md:mt-0">
                        <span className="md:hidden font-medium text-slate-500 dark:text-slate-400">Actions</span>
                        <div className="flex items-center gap-2">
                          <button
                            disabled={!canAssign}
                            onClick={() => openAssign(r)}
                            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-200 shadow-sm"
                          >
                            Assign
                          </button>
                          <button
                            onClick={() => doDeleteRoom(r._id)}
                            className="rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-50 dark:border-red-900/40 dark:bg-red-950/20 dark:text-red-200 shadow-sm"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
            <span>
              Page <span className="font-semibold text-slate-900 dark:text-slate-50">{page}</span> of{" "}
              <span className="font-semibold text-slate-900 dark:text-slate-50">{pagination.totalPages}</span>
            </span>
            <select
              value={limit}
              onChange={(e) => setLimit(Number(e.target.value))}
              className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
            >
              {[5, 8, 12, 20].map((n) => (
                <option key={n} value={n}>
                  {n} rows
                </option>
              ))}
            </select>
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
        open={roomModalOpen}
        title="Add Room"
        onClose={() => {
          if (roomFormSubmitting) return;
          setRoomModalOpen(false);
        }}
      >
        <form onSubmit={onCreateRoom} className="space-y-4">
          {roomFormError ? (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-200">
              {roomFormError}
            </div>
          ) : null}

          <div>
            <label className="mb-1 block text-sm font-medium">Room Number</label>
            <input
              value={roomForm.roomNumber}
              onChange={(e) => setRoomForm((f) => ({ ...f, roomNumber: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Capacity</label>
            <input
              type="number"
              value={roomForm.capacity}
              min={1}
              onChange={(e) => setRoomForm((f) => ({ ...f, capacity: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
              required
            />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                if (roomFormSubmitting) return;
                setRoomModalOpen(false);
              }}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={roomFormSubmitting}
              className="ml-auto rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60 dark:bg-slate-50 dark:text-slate-900"
            >
              {roomFormSubmitting ? "Creating..." : "Create Room"}
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        open={assignModalOpen}
        title="Assign Room to Student"
        onClose={() => {
          if (assignSubmitting) return;
          setAssignModalOpen(false);
          setAssignRoomId(null);
          setAssignStudentId("");
          setAssignError("");
        }}
      >
        <form onSubmit={onAssign} className="space-y-4">
          {assignError ? (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-200">
              {assignError}
            </div>
          ) : null}

          <div>
            <label className="mb-1 block text-sm font-medium">Student</label>
            {dropdownLoading ? (
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
                Loading students...
              </div>
            ) : (
              <select
                value={assignStudentId}
                onChange={(e) => setAssignStudentId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
                required
              >
                <option value="" disabled>
                  Select a student
                </option>
                {studentsDropdown.map((s) => {
                  const roomStatus = s.assignedRoom ? `Assigned: ${s.assignedRoom.roomNumber}` : "Not Assigned";
                  return (
                    <option key={s._id} value={s._id}>
                      {s.name} ({s.course}) - [{roomStatus}]
                    </option>
                  );
                })}
              </select>
            )}
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                if (assignSubmitting) return;
                setAssignModalOpen(false);
                setAssignRoomId(null);
                setAssignStudentId("");
              }}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={assignSubmitting || dropdownLoading || !assignStudentId}
              className="ml-auto rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60 dark:bg-slate-50 dark:text-slate-900"
            >
              {assignSubmitting ? "Assigning..." : "Assign"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

