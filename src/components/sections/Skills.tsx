import { skillGroups } from "../../data/skills";
import { cn } from "../../lib/cn";
import { Section } from "../layout/Section";

export function Skills() {
  return (
    <Section id="skills" title="Technical expertise" subtitle="What I work with every day, and what I'm still learning.">
      <div className="grid gap-5 md:grid-cols-2">
        {skillGroups.map(({ title, blurb, icon: Icon, skills }) => (
          <div key={title} className="rounded-2xl border border-line bg-ink-900 p-6 transition hover:border-brand-blue/40">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-linear-to-br from-brand-blue/20 to-brand-violet/20 text-brand-blue">
                <Icon size={20} />
              </span>
              <h3 className="font-display text-lg font-semibold">{title}</h3>
            </div>
            <p className="mt-3 text-sm text-fg-muted">{blurb}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {skills.map((s) => (
                <li
                  key={s.name}
                  className={cn(
                    "rounded-lg border px-3 py-1.5 text-sm",
                    s.learning ? "border-dashed border-brand-violet/50 text-fg-muted" : "border-line bg-ink-800/60",
                  )}
                >
                  {s.name}
                  {s.learning && <span className="ml-1.5 text-xs text-brand-violet">learning</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
