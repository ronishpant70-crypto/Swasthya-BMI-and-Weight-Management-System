const API_URL = import.meta.env.VITE_API_URL || "/api";
const UPLOADS_URL =
  import.meta.env.VITE_UPLOADS_URL || `${API_URL.replace(/\/api\/?$/, "")}/uploads`;

export function uploadUrl(path) {
  return `${UPLOADS_URL}/${path}`;
}
