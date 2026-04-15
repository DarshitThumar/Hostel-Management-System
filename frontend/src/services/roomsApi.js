import { api } from "./api";

export async function getRooms({ page, limit, search, available } = {}) {
  const params = {};
  if (page) params.page = page;
  if (limit) params.limit = limit;
  if (search) params.search = search;
  if (available !== undefined && available !== "") params.available = String(available);

  const res = await api.get("/api/rooms", { params });
  return res.data;
}

export async function getRoomAvailability() {
  const res = await api.get("/api/rooms/availability");
  return res.data;
}

export async function createRoom(payload) {
  const res = await api.post("/api/rooms", payload);
  return res.data;
}

export async function deleteRoom(id) {
  const res = await api.delete(`/api/rooms/${id}`);
  return res.data;
}

