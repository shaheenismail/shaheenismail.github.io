import { Section } from "../layout/Section";

export function About() {
  return (
    <Section id="about" title="About me" subtitle="From shipping Flutter apps to building AI-powered products.">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-base leading-relaxed text-fg-muted">
          <p>
            I'm a software developer with <span className="text-fg">3+ years of Flutter experience</span> and about a year of React. I've worked on business software, SaaS platforms and production mobile apps: building and maintaining them, integrating APIs, implementing authentication, managing state, working with backend services and publishing to the Google Play Store and Apple App Store.
          </p>
          <p>
            Along the way I became more interested in the problem behind the screen than the screen itself. That curiosity is pulling me toward AI engineering. I'm currently learning FastAPI, LLM applications, AI-powered workflows and the habits of Forward Deployed Engineering, where the job is to sit close to a real business problem and ship something that works.
          </p>
          <p>
            My approach is simple: understand what the business is trying to do, pick the smallest solution that solves it, ship it, and improve it with feedback.
          </p>
        </div>

        <dl className="grid gap-4 self-start">
          {[
            ["Experience", "3+ years Flutter, ~1 year React"],
            ["Current focus", "AI engineering, FastAPI, LLM applications"],
            ["Looking for", "Software Engineer, Product Engineer, FDE and AI engineering roles"],
            ["Based in", "India, open to international opportunities"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-2xl border border-line bg-ink-900 p-5">
              <dt className="text-xs text-fg-muted">{k}</dt>
              <dd className="mt-1 font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
