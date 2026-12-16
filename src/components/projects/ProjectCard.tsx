import { ArrowUpRight, Globe, Smartphone } from "lucide-react";
import { storeLinks } from "../../data/projects";
import { cn } from "../../lib/cn";
import type { Platform } from "./platforms";
import type { Project } from "../../types";
import { Badge } from "../ui/Badge";
import { ProjectIcon } from "./ProjectIcon";

interface ProjectCardProps {
  project: Project;
  index: number;
  /** Which platform links to show. "all" shows every available store. */
  platform?: Platform | "all";
  large?: boolean;
}

const labels: Record<Platform, string> = { ios: "App Store", android: "Google Play", web: "Visit website" };

export function ProjectCard({ project, index, platform = "all", large }: ProjectCardProps) {
  const links = storeLinks[project.id] ?? {};
  const shown = (["ios", "android", "web"] as const).filter((p) => links[p] && (platform === "all" || platform === p));

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-ink-900 p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-blue/50",
        large && "sm:p-7",
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-linear-to-br from-brand-blue/25 to-brand-violet/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />
      <div className="relative flex items-center gap-4">
        <ProjectIcon id={project.id} name={project.name} index={index} size={large ? "lg" : "md"} />
        <div className="min-w-0">
          <h3 className="font-display text-lg font-semibold leading-tight">{project.name}</h3>
          {project.company && <p className="mt-0.5 text-xs text-fg-muted">{project.company}</p>}
        </div>
      </div>

      <p className="relative mt-4 flex-1 text-sm leading-relaxed text-fg-muted">{project.description}</p>

      <div className="relative mt-4 flex flex-wrap gap-2">
        {(["ios", "android", "web"] as const)
          .filter((p) => links[p])
          .map((p) => (
            <Badge key={p} tone={p === "ios" ? "blue" : p === "android" ? "cyan" : "violet"}>
              {p === "web" ? <Globe size={12} /> : <Smartphone size={12} />}
              {p === "ios" ? "iOS" : p === "android" ? "Android" : "Web"}
            </Badge>
          ))}
        {project.tags.map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </div>

      <div className="relative mt-5 flex flex-wrap gap-2">
        {shown.map((p) => (
          <a
            key={p}
            href={links[p]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name}: ${labels[p]} (opens in a new tab)`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-ink-800 px-3 py-2 text-xs font-medium transition hover:border-brand-blue/60 hover:text-white"
          >
            {labels[p]}
            <ArrowUpRight size={14} />
          </a>
        ))}
      </div>
    </article>
  );
}
