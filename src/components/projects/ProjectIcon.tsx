import { useState } from "react";
import { asset, cn } from "../../lib/cn";

const gradients = [
  "from-brand-blue to-brand-violet",
  "from-brand-cyan to-brand-blue",
  "from-brand-violet to-brand-blue",
];

interface ProjectIconProps {
  id: string;
  name: string;
  index: number;
  size?: "md" | "lg";
}

/** Official store icon (fetched at build time) with a branded placeholder fallback. */
export function ProjectIcon({ id, name, index, size = "md" }: ProjectIconProps) {
  const [failed, setFailed] = useState(false);
  const dims = size === "lg" ? "h-16 w-16 rounded-2xl text-2xl" : "h-12 w-12 rounded-xl text-lg";

  if (failed) {
    return (
      <div
        aria-hidden="true"
        className={cn("grid shrink-0 place-items-center bg-linear-to-br font-display font-semibold text-white", gradients[index % gradients.length], dims)}
      >
        {name.charAt(0)}
      </div>
    );
  }
  return (
    <img
      src={asset(`app-icons/${id}.jpg`)}
      alt={`${name} app icon`}
      width={64}
      height={64}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={cn("shrink-0 bg-ink-800 object-cover ring-1 ring-white/10", dims)}
    />
  );
}
