import type { Profile } from "@/types";
import { SectionWrapper } from "@/components/layout/SectionWrapper";

interface AboutProps {
  profile: Profile;
}

export function About({ profile }: AboutProps) {
  return (
    <SectionWrapper
      id="about"
      title="About"
      subtitle="A little about who I am and what I'm looking for."
    >
      <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-muted">
        {profile.bio.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </div>
    </SectionWrapper>
  );
}
