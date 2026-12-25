import { api } from "./client";

export function getUserRecords(search = "") {
  const query = search ? `?search=${encodeURIComponent(search)}` : "";
  return api(`/user-records${query}`);
}

export function createUserRecord(data) {
  return api("/user-records", { method: "POST", body: data });
}

export function updateUserRecord(id, data) {
  return api(`/user-records/${id}`, { method: "PUT", body: data });
}

export function deleteUserRecord(id) {
  return api(`/user-records/${id}`, { method: "DELETE" });
}
