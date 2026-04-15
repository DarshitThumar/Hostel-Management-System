import { api } from "./api";

export async function assignRoomToStudent({ studentId, roomId }) {
  const res = await api.post("/api/assignments/assign", { studentId, roomId });
  return res.data;
}

