import { api } from "./client";

export function getWeights() {
  return api("/weights");
}

export function createWeight(data) {
  return api("/weights", { method: "POST", body: data });
}

export function updateWeight(id, data) {
  return api(`/weights/${id}`, { method: "PUT", body: data });
}

export function deleteWeight(id) {
  return api(`/weights/${id}`, { method: "DELETE" });
}
