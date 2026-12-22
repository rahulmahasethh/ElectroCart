import { useState } from "react";
import { uploadUrl } from "../../utils/urls";

const sizes = {
  sm: "h-8 w-8 text-xs",
  md: "h-12 w-12 text-base",
  lg: "h-28 w-28 text-3xl",
};

export default function Avatar({ user, size = "md", className = "" }) {
  const [failedPath, setFailedPath] = useState(null);
  const avatarPath = user?.avatar_path || "";
  const showImage = Boolean(avatarPath) && failedPath !== avatarPath;

  const initials = (user?.name || "U")
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  if (showImage) {
    return (
      <img
        src={uploadUrl(avatarPath)}
        alt={`${user.name} profile picture`}
        loading="lazy"
        decoding="async"
        onError={() => setFailedPath(avatarPath)}
        className={`shrink-0 rounded-full border border-slate-200 object-cover ${sizes[size]} ${className}`}
      />
    );
  }

  return (
    <div
      aria-label={`${user?.name || "User"} profile picture`}
      className={`flex shrink-0 items-center justify-center rounded-full bg-brand-100 font-bold text-brand-700 ${sizes[size]} ${className}`}
    >
      {initials}
    </div>
  );
}
