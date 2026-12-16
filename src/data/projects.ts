import stores from "./stores.json";
import type { Project, StoreLinks } from "../types";

export const storeLinks = stores as Record<string, StoreLinks>;

export const projects: Project[] = [
  {
    id: "tickets2me",
    name: "Tickets2Me",
    description: "Ticketing product shipped on iOS, Android and the web, with a React web app alongside the Flutter mobile apps.",
    company: "Mite Solutions",
    featured: true,
    tags: ["Flutter", "React"],
  },
  {
    id: "malaz-broker-app",
    name: "Malaz Broker App",
    description: "Real-estate broker application covering properties, units and buildings with filters, lookups and subscription-based features.",
    company: "Tivoox",
    featured: true,
    tags: ["Flutter", "REST APIs"],
  },
  {
    id: "salon-pro-suite",
    name: "Salon Pro Suite",
    description: "Business management app for salons, published on both stores.",
    company: "Mite Solutions",
    featured: true,
    tags: ["Flutter"],
  },
  { id: "mite-signage", name: "Mite Signage Studio", description: "Digital signage app for managing and displaying content.", company: "Mite Solutions", tags: ["Flutter"] },
  { id: "malaz-broker-company", name: "Malaz Broker Company", description: "Company-side companion in the Malaz real-estate app family.", tags: ["Flutter"] },
  { id: "malaz-property-company", name: "Malaz Property Company", description: "Property company owner app in the Malaz family.", company: "Tivoox", tags: ["Flutter"] },
  { id: "agent-hub", name: "Agent Hub", description: "Agent application that reuses the Malaz broker platform APIs.", company: "Tivoox", tags: ["Flutter", "REST APIs"] },
  { id: "broker-manager", name: "Malaz Broker Manager", description: "Management app for broker teams.", company: "Tivoox", tags: ["Flutter"] },
  { id: "malaz-hrms", name: "Malaz HRMS", description: "HRMS app, listed on Google Play as GPS Security Tester HRMS.", company: "Tivoox", tags: ["Flutter"] },
  { id: "alallam-maid", name: "Alallam Maid", description: "Android application published on Google Play.", company: "Tivoox", tags: ["Flutter"] },
];

export const featuredProjects = projects.filter((p) => p.featured);
