import { Bot, Cpu, Workflow, Zap } from "lucide-react";
import { Badge } from "../ui/Badge";
import { Section } from "../layout/Section";

const tracks = [
  { icon: Cpu, title: "LLM applications", text: "Integrating language models into real products through prompt design and API orchestration." },
  { icon: Zap, title: "FastAPI and backend engineering", text: "Python services that give apps and AI features a reliable backend to talk to." },
  { icon: Workflow, title: "Business workflow automation", text: "Turning repetitive business processes into AI-assisted workflows." },
  { icon: Bot, title: "Agents, RAG and MCP", text: "Actively learning how agents, retrieval and tool protocols fit into useful products." },
];

export function AIJourney() {
  return (
    <Section id="ai-journey" title="AI engineering & FDE journey" subtitle="Where I'm heading next, and how I'm getting there.">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-5 text-base leading-relaxed text-fg-muted">
          <p>
            AI engineering is my <span className="text-fg">current learning direction</span>, not a claim of years of experience. I'm building on what I already do well: shipping production apps and integrating APIs. The goal is products where AI solves a concrete business problem.
          </p>
          <p>
            Forward Deployed Engineering appeals to me because it rewards exactly that mix: understanding a customer's real problem, then building the software, the integration and the AI around it.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <Badge tone="violet">Currently learning</Badge>
            <Badge>Python</Badge>
            <Badge>FastAPI</Badge>
            <Badge>LLM integration</Badge>
            <Badge>AI agents</Badge>
            <Badge>RAG</Badge>
            <Badge>MCP</Badge>
          </div>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {tracks.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl border border-line bg-ink-900 p-5 transition hover:border-brand-violet/50">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-violet/15 text-brand-violet">
                <Icon size={20} />
              </span>
              <h3 className="mt-4 font-display text-base font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
