import type { Profile } from "@/types";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SocialLinks } from "@/components/ui/SocialLinks";

interface ContactProps {
  profile: Profile;
}

export function Contact({ profile }: ContactProps) {
  return (
    <SectionWrapper
      id="contact"
      title="Contact"
      subtitle="Let's connect — I'm open to software engineering, game dev, and mobile opportunities."
    >
      <SocialLinks
        github={profile.social.github}
        linkedin={profile.social.linkedin}
        email={profile.email}
        variant="cards"
      />
    </SectionWrapper>
  );
}
