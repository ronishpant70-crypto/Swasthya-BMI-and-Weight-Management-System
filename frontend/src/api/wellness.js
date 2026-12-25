import { api } from "./client";

export function getBmiCategories() {
  return api("/bmi-categories");
}

export function getHealthTips(categoryId) {
  const query = categoryId ? `?categoryId=${encodeURIComponent(categoryId)}` : "";
  return api(`/health-tips${query}`);
}

export function createHealthTip(data) {
  return api("/health-tips", { method: "POST", body: data });
}

export function updateHealthTip(id, data) {
  return api(`/health-tips/${id}`, { method: "PUT", body: data });
}

export function deleteHealthTip(id) {
  return api(`/health-tips/${id}`, { method: "DELETE" });
}
