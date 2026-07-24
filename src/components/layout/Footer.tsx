import { ArrowUp } from "lucide-react";
import { SocialLinks } from "@/components/ui/SocialLinks";

interface FooterProps {
  name: string;
  email: string;
  github: string;
  linkedin: string;
}

export function Footer({ name, email, github, linkedin }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-semibold text-foreground">{name}</p>
          <p className="text-sm text-muted">
            © {year} {name}. All rights reserved.
          </p>
        </div>

        <SocialLinks
          github={github}
          linkedin={linkedin}
          email={email}
          variant="icons"
        />

        <a
          href="#"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
        >
          <ArrowUp className="h-4 w-4" />
          Back to top
        </a>
      </div>
    </footer>
  );
}
