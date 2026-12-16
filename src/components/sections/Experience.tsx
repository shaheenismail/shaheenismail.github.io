import { ExternalLink } from "lucide-react";
import { roles } from "../../data/experience";
import { Badge } from "../ui/Badge";
import { Section } from "../layout/Section";

export function Experience() {
  return (
    <Section id="experience" title="Experience" subtitle="Four years of building and shipping, from internship to production teams.">
      <ol className="relative ml-3 border-l border-line">
        {roles.map((r) => (
          <li key={r.company + r.period} className="relative pb-10 pl-8 last:pb-0">
            <span
              aria-hidden="true"
              className={`absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 border-ink-950 ${r.current ? "bg-brand-cyan" : "bg-brand-blue"}`}
            />
            <div className="rounded-2xl border border-line bg-ink-900 p-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="font-display text-lg font-semibold">{r.title}</h3>
                {r.current && <Badge tone="cyan">Current</Badge>}
              </div>
              <p className="mt-1 text-sm text-fg">
                {r.website ? (
                  <a href={r.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand-blue hover:underline">
                    {r.company} <ExternalLink size={13} aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : (
                  r.company
                )}
              </p>
              <p className="mt-1 font-mono text-xs text-fg-muted">{r.period}</p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-fg-muted">
                {r.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-fg-muted" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
