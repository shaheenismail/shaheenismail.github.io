import { Mail, Phone } from "lucide-react";
import { LinkedinIcon } from "../ui/BrandIcons";
import { profile } from "../../data/profile";
import { Button } from "../ui/Button";
import { Section } from "../layout/Section";

const channels = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}`, external: false },
  { icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref, external: false },
  { icon: LinkedinIcon, label: "LinkedIn", value: "shaheen-ismail", href: profile.linkedin, external: true },
];

export function Contact() {
  return (
    <Section id="contact" title="Let's work together" subtitle="Open to Software Engineer, Product Engineer, FDE and AI engineering roles. Email is the fastest way to reach me.">
      <div className="grid gap-5 md:grid-cols-3">
        {channels.map(({ icon: Icon, label, value, href, external }) => (
          <a
            key={label}
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group rounded-2xl border border-line bg-ink-900 p-6 transition hover:-translate-y-1 hover:border-brand-blue/50"
          >
            <Icon size={22} className="text-brand-blue" aria-hidden="true" />
            <p className="mt-4 text-xs text-fg-muted">{label}</p>
            <p className="mt-1 break-all font-medium">{value}</p>
            {external && <span className="sr-only">(opens in a new tab)</span>}
          </a>
        ))}
      </div>
      <div className="mt-8">
        <Button href={`mailto:${profile.email}?subject=Opportunity%20for%20Shaheen`}>
          <Mail size={18} /> Send an email
        </Button>
      </div>
    </Section>
  );
}
