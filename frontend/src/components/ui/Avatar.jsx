import { useState } from "react";
import { uploadUrl } from "../../utils/urls";

const sizes = {
  sm: "h-9 w-9 text-xs",
  md: "h-12 w-12 text-base",
  lg: "h-28 w-28 text-3xl",
};

export default function Avatar({ user, size = "md" }) {
  const [failedPath, setFailedPath] = useState(null);
  const initials = (user?.full_name || "Swasthya user")
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  if (user?.avatar_path && failedPath !== user.avatar_path) {
    return (
      <img
        src={uploadUrl(user.avatar_path)}
        alt={`${user.full_name} profile picture`}
        loading="lazy"
        decoding="async"
        onError={() => setFailedPath(user.avatar_path)}
        className={`shrink-0 rounded-full border border-slate-700 object-cover ${sizes[size]}`}
      />
    );
  }

  return (
    <div
      aria-label={`${user?.full_name || "User"} profile picture`}
      className={`flex shrink-0 items-center justify-center rounded-full bg-brand-100 font-bold text-brand-500 ${sizes[size]}`}
    >
      {initials}
    </div>
  );
}
