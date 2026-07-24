import { ArrowDown, FileText, Mail } from "lucide-react";
import type { Profile } from "@/types";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";

interface HeroProps {
  profile: Profile;
}

export function Hero({ profile }: HeroProps) {
  return (
    <section className="relative overflow-hidden py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.15),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(42,42,53,0.35)_1px,transparent_1px),linear-gradient(to_bottom,rgba(42,42,53,0.35)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="relative mx-auto max-w-5xl px-6">
        <p className="animate-fade-in-up mb-4 text-sm font-mono uppercase tracking-[0.2em] text-secondary">
          {profile.location}
        </p>

        <h1 className="animate-fade-in-up-delay-1 text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          {profile.name}
        </h1>

        <p className="animate-fade-in-up-delay-2 mt-4 text-xl text-muted sm:text-2xl">
          {profile.title} · UC Merced &apos;26
        </p>

        <p className="animate-fade-in-up-delay-2 mt-3 text-lg text-primary">
          {profile.roles.join(" · ")}
        </p>

        <p className="animate-fade-in-up-delay-3 mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          {profile.tagline}
        </p>

        <div className="animate-fade-in-up-delay-3 mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button href="#projects">
            View Projects
            <ArrowDown className="h-4 w-4" />
          </Button>
          <Button href={profile.resumeUrl} external variant="secondary">
            <FileText className="h-4 w-4" />
            Download Resume
          </Button>
          <Button href="#contact" variant="outline">
            <Mail className="h-4 w-4" />
            Get in Touch
          </Button>
        </div>

        <div className="animate-fade-in-up-delay-3 mt-8">
          <SocialLinks
            github={profile.social.github}
            linkedin={profile.social.linkedin}
            variant="inline"
          />
        </div>
      </div>
    </section>
  );
}
