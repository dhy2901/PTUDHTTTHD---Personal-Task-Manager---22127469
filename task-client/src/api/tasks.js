import api from "./client";

const normalizePayload = (payload) => {
  const body = { ...payload };

  if (body.dueDate && !body.dueDate.includes("T")) {
    body.dueDate = `${body.dueDate}T00:00:00`;
  }

  return body;
};

export const getTasks = async (status) => {
  const config =
    status && status !== "all"
      ? {
          params: {
            status,
          },
        }
      : undefined;

  const res = await api.get("/tasks", config);
  return res.data;
};

export const getTask = async (id) => {
  const res = await api.get(`/tasks/${id}`);
  return res.data;
};

export const createTask = async (payload) => {
  const res = await api.post("/tasks", normalizePayload(payload));
  return res.data;
};

export const updateTask = async (id, payload) => {
  await api.put(`/tasks/${id}`, normalizePayload(payload));
};

export const deleteTask = async (id) => {
  await api.delete(`/tasks/${id}`);
};

