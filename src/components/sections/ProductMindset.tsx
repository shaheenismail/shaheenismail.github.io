import { Compass, Layers, Lightbulb, Users, UsersRound, Wrench } from "lucide-react";
import { Section } from "../layout/Section";

const points = [
  { icon: Compass, title: "Understand the business first", text: "I start from what the business needs to achieve, then work out what to build." },
  { icon: Wrench, title: "Problems into technical solutions", text: "Break a vague requirement into clear, shippable pieces and pick the simplest approach that works." },
  { icon: Lightbulb, title: "Product thinking", text: "Ask who it's for, what it should improve and how we'll know it worked before writing code." },
  { icon: Users, title: "User-focused development", text: "Real users on real devices decide whether a feature is good, so I build for them." },
  { icon: Layers, title: "Across frontend, backend and AI", text: "Comfortable working from the mobile UI through APIs and backend services toward AI features." },
  { icon: UsersRound, title: "Cross-functional collaboration", text: "Work with clients, teammates and stakeholders to turn requirements into delivered software." },
];

export function ProductMindset() {
  return (
    <Section id="mindset" title="Product & engineering mindset" subtitle="How I approach work beyond the code: useful for product engineering, FDE and software roles.">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {points.map(({ icon: Icon, title, text }) => (
          <li key={title} className="rounded-2xl border border-line bg-ink-900 p-6">
            <Icon size={22} className="text-brand-cyan" aria-hidden="true" />
            <h3 className="mt-4 font-display text-base font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-fg-muted">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
