import { motion, useReducedMotion } from "motion/react";
import { Download, Mail } from "lucide-react";
import { LinkedinIcon } from "../ui/BrandIcons";
import profileLg from "../../assets/profile.webp";
import profileSm from "../../assets/profile-sm.webp";
import { profile } from "../../data/profile";
import { asset } from "../../lib/cn";
import { Button } from "../ui/Button";

const chips = [
  { label: "Flutter · 3+ years", pos: "left-3 top-10 sm:-left-10" },
  { label: "React · ~1 year", pos: "right-3 top-1/2 sm:-right-8" },
  { label: "AI engineering · learning", pos: "left-3 bottom-10 sm:-left-8" },
];

export function Hero() {
  const reduce = useReducedMotion();
  const enter = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease: "easeOut" as const } };

  return (
    <section id="top" aria-label="Introduction" className="relative isolate flex min-h-screen items-center overflow-hidden pt-24 pb-16">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="grid-fade absolute inset-0" />
        <div className="hero-blob a -left-24 top-10 h-96 w-96" />
        <div className="hero-blob b right-0 top-1/3 h-[28rem] w-[28rem]" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p {...enter(0)} className="font-mono text-sm text-brand-cyan">
            Hi, I'm
          </motion.p>
          <motion.h1 {...enter(0.08)} className="mt-3 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
            {profile.name}
          </motion.h1>
          <motion.p {...enter(0.16)} className="mt-5 bg-linear-to-r from-brand-blue to-brand-violet bg-clip-text font-display text-lg font-medium text-transparent text-balance sm:text-xl">
            Software Engineer · Flutter · React · AI Engineering · FDE
          </motion.p>
          <motion.p {...enter(0.24)} className="mt-6 max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg">
            I build production mobile and web applications that real businesses use, and I'm now growing into AI engineering to ship products where software, AI and product thinking meet.
          </motion.p>
          <motion.div {...enter(0.32)} className="mt-9 flex flex-wrap gap-3">
            <Button href={asset("Shaheen_Ismail_CV.pdf")} download>
              <Download size={18} /> Download CV
            </Button>
            <Button href="#contact" variant="secondary">
              <Mail size={18} /> Contact me
            </Button>
            <Button href={profile.linkedin} variant="secondary" external>
              <LinkedinIcon size={18} /> LinkedIn
            </Button>
          </motion.div>
        </div>

        <motion.div {...enter(0.2)} className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="frame rounded-[2rem]">
            <div className="relative overflow-hidden rounded-[calc(2rem-1px)] bg-ink-900">
              <img
                src={profileLg}
                srcSet={`${profileSm} 360w, ${profileLg} 720w`}
                sizes="(min-width: 1024px) 420px, 90vw"
                width={720}
                height={900}
                alt="Portrait of Shaheen Ismail"
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-ink-950/55 via-transparent to-brand-violet/10" />
            </div>
          </div>
          <div aria-hidden="true" className="absolute -inset-6 -z-10 rounded-[3rem] bg-linear-to-br from-brand-blue/20 to-brand-violet/20 blur-3xl" />
          {chips.map((c) => (
            <span key={c.label} className={`glass absolute ${c.pos} rounded-full px-3 py-1.5 text-xs font-medium text-fg`}>
              {c.label}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
