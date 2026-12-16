import type { LucideIcon } from "lucide-react";

export interface StoreLinks {
  ios?: string;
  android?: string;
  web?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  company?: string;
  featured?: boolean;
  tags: string[];
}

export interface Skill {
  name: string;
  learning?: boolean;
}

export interface SkillGroup {
  title: string;
  blurb: string;
  icon: LucideIcon;
  skills: Skill[];
}

export interface Role {
  company: string;
  title: string;
  period: string;
  website?: string;
  current?: boolean;
  points: string[];
}

export interface Degree {
  title: string;
  school: string;
  period: string;
}
