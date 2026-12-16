import { GraduationCap } from "lucide-react";
import { degrees } from "../../data/experience";
import { Section } from "../layout/Section";

export function Education() {
  return (
    <Section id="education" title="Education">
      <ul className="grid gap-5 md:grid-cols-2">
        {degrees.map((d) => (
          <li key={d.title} className="flex gap-4 rounded-2xl border border-line bg-ink-900 p-6">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-blue/15 text-brand-blue">
              <GraduationCap size={22} />
            </span>
            <div>
              <h3 className="font-display text-base font-semibold">{d.title}</h3>
              <p className="mt-1 text-sm text-fg-muted">{d.school}</p>
              <p className="mt-1 font-mono text-xs text-fg-muted">{d.period}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
