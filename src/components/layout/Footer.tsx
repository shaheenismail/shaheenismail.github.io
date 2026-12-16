import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";
import { profile } from "../../data/profile";

const socials = [
  { href: profile.linkedin, label: "LinkedIn", icon: LinkedinIcon, external: true },
  { href: profile.github, label: "GitHub", icon: GithubIcon, external: true },
  { href: `mailto:${profile.email}`, label: "Email", icon: Mail, external: false },
];

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-lg font-semibold">{profile.name}</p>
          <p className="mt-1 max-w-md text-sm text-fg-muted">Software Engineer · Flutter · React · AI Engineering · FDE</p>
          <p className="mt-3 text-xs text-fg-muted">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        </div>
        <ul className="flex gap-3">
          {socials.map(({ href, label, icon: Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-ink-900 text-fg-muted transition hover:border-brand-blue/60 hover:text-fg"
              >
                <Icon size={18} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
