"use client";

import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { cn, getSocialHandle } from "@/lib/utils";

type SocialLinksVariant = "icons" | "inline" | "cards";

interface SocialLinksProps {
  github: string;
  linkedin: string;
  email?: string;
  variant?: SocialLinksVariant;
  className?: string;
  showLabels?: boolean;
}

const iconButtonClass =
  "inline-flex items-center justify-center rounded-lg border border-border bg-surface p-2 text-muted transition-all hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

export function SocialLinks({
  github,
  linkedin,
  email,
  variant = "icons",
  className,
  showLabels = false,
}: SocialLinksProps) {
  if (variant === "cards") {
    const cards = [
      {
        label: "GitHub",
        description: "View repos",
        href: github,
        icon: GitHubIcon,
      },
      {
        label: "LinkedIn",
        description: "Connect",
        href: linkedin,
        icon: LinkedInIcon,
      },
      ...(email
        ? [
            {
              label: "Email",
              description: "Get in touch",
              href: `mailto:${email}`,
              icon: Mail,
            },
          ]
        : []),
    ];

    return (
      <div
        className={cn(
          "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
          className,
        )}
      >
        {cards.map(({ label, description, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target={label === "Email" ? undefined : "_blank"}
            rel={label === "Email" ? undefined : "noopener noreferrer"}
            className="group flex flex-col gap-3 rounded-xl border border-border bg-surface p-6 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
          >
            <Icon className="h-6 w-6 text-primary" />
            <div>
              <p className="font-semibold text-foreground">{label}</p>
              <p className="text-sm text-muted">{description}</p>
            </div>
            <p className="truncate text-sm font-mono text-secondary">
              {label === "Email" ? email : getSocialHandle(href)}
            </p>
          </a>
        ))}
      </div>
    );
  }

  if (variant === "inline") {
    return (
      <div className={cn("flex flex-col gap-2 sm:flex-row sm:gap-6", className)}>
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
        >
          <GitHubIcon className="h-4 w-4" />
          <span className="font-mono">{getSocialHandle(github)}</span>
        </a>
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
        >
          <LinkedInIcon className="h-4 w-4" />
          <span className="font-mono">{getSocialHandle(linkedin)}</span>
        </a>
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <a
        href={github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile"
        className={iconButtonClass}
        title="GitHub"
      >
        <GitHubIcon className="h-4 w-4" />
        {showLabels && <span className="sr-only">GitHub</span>}
      </a>
      <a
        href={linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile"
        className={iconButtonClass}
        title="LinkedIn"
      >
        <LinkedInIcon className="h-4 w-4" />
        {showLabels && <span className="sr-only">LinkedIn</span>}
      </a>
      {email && (
        <a
          href={`mailto:${email}`}
          aria-label="Send email"
          className={iconButtonClass}
          title="Email"
        >
          <Mail className="h-4 w-4" />
        </a>
      )}
    </div>
  );
}
