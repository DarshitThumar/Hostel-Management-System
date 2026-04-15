import { api } from "./api";

export async function getStudents({ page, limit, search, course, feesStatus }) {
  const params = {};
  if (page) params.page = page;
  if (limit) params.limit = limit;
  if (search) params.search = search;
  if (course) params.course = course;
  if (feesStatus) params.feesStatus = feesStatus;

  const res = await api.get("/api/students", { params });
  return res.data;
}

export async function createStudent(payload) {
  const res = await api.post("/api/students", payload);
  return res.data;
}

export async function updateStudent(id, payload) {
  const res = await api.patch(`/api/students/${id}`, payload);
  return res.data;
}

export async function deleteStudent(id) {
  const res = await api.delete(`/api/students/${id}`);
  return res.data;
}

