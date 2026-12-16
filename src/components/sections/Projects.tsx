import { useState } from "react";
import { featuredProjects, projects, storeLinks } from "../../data/projects";
import { cn } from "../../lib/cn";
import { Section } from "../layout/Section";
import { ProjectCard } from "../projects/ProjectCard";
import type { Platform } from "../projects/platforms";

type Tab = Platform | "all";

const tabs: { id: Tab; label: string }[] = [
  { id: "all", label: "All apps" },
  { id: "ios", label: "iOS" },
  { id: "android", label: "Android" },
  { id: "web", label: "Web" },
];

const countFor = (t: Tab) => projects.filter((p) => t === "all" || storeLinks[p.id]?.[t]).length;

export function Projects() {
  const [tab, setTab] = useState<Tab>("all");
  const visible = projects.filter((p) => tab === "all" || storeLinks[p.id]?.[tab]);

  return (
    <Section id="projects" title="Featured projects" subtitle="Applications I've worked on or contributed to, live on the App Store, Google Play and the web.">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {featuredProjects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} large />
        ))}
      </div>

      <div className="mt-16 flex flex-wrap items-end justify-between gap-4">
        <h3 className="font-display text-2xl font-semibold">Browse by platform</h3>
        <div role="tablist" aria-label="Filter projects by platform" className="flex gap-1 rounded-xl border border-line bg-ink-900 p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls="projects-panel"
              onClick={() => setTab(t.id)}
              className={cn(
                "rounded-lg px-3.5 py-2 text-sm transition",
                tab === t.id ? "bg-linear-to-r from-brand-blue to-brand-violet text-white" : "text-fg-muted hover:text-fg",
              )}
            >
              {t.label} <span className="ml-1 text-xs opacity-70">{countFor(t.id)}</span>
            </button>
          ))}
        </div>
      </div>

      <div id="projects-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <ProjectCard key={`${tab}-${p.id}`} project={p} index={projects.indexOf(p)} platform={tab} />
        ))}
      </div>
    </Section>
  );
}
