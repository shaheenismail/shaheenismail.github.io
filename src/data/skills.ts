import { Brain, Monitor, Server, Smartphone } from "lucide-react";
import type { SkillGroup } from "../types";

export const skillGroups: SkillGroup[] = [
  {
    title: "Mobile development",
    blurb: "My core craft: shipping Flutter apps to both stores.",
    icon: Smartphone,
    skills: [
      { name: "Flutter" }, { name: "Dart" }, { name: "Cross-platform apps" },
      { name: "REST API integration" }, { name: "State management" },
      { name: "Firebase" }, { name: "Supabase" }, { name: "App deployment" },
      { name: "Google Play publishing" }, { name: "App Store publishing" },
    ],
  },
  {
    title: "Frontend development",
    blurb: "React and TypeScript for responsive web apps.",
    icon: Monitor,
    skills: [
      { name: "React" }, { name: "JavaScript" }, { name: "TypeScript" },
      { name: "HTML" }, { name: "CSS" }, { name: "Responsive web design" },
    ],
  },
  {
    title: "AI engineering & FDE",
    blurb: "My current focus. Items marked learning are still in progress.",
    icon: Brain,
    skills: [
      { name: "Python" }, { name: "FastAPI" }, { name: "LLM integration" },
      { name: "Prompt engineering" }, { name: "AI-powered applications" },
      { name: "API orchestration" }, { name: "Business workflow automation" },
      { name: "AI agents", learning: true }, { name: "RAG", learning: true }, { name: "MCP", learning: true },
    ],
  },
  {
    title: "Backend & tools",
    blurb: "The services and tooling around the apps.",
    icon: Server,
    skills: [
      { name: "REST APIs" }, { name: "SQL" }, { name: "PostgreSQL" },
      { name: "Supabase" }, { name: "Git" }, { name: "GitHub" },
      { name: "Docker", learning: true },
    ],
  },
];
