import profile from "@/data/profile.json";
import skills from "@/data/skills.json";
import projects from "@/data/projects.json";
import experience from "@/data/experience.json";
import education from "@/data/education.json";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { ExperienceSection } from "@/components/sections/Experience";
import { EducationSection } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import type {
  Profile,
  SkillCategory,
  Project,
  Experience,
  Education,
} from "@/types";

export default function Home() {
  const profileData = profile as Profile;
  const skillsData = skills as SkillCategory[];
  const projectsData = projects as Project[];
  const experienceData = experience as Experience[];
  const educationData = education as Education;

  return (
    <>
      <Navbar
        name={profileData.name}
        resumeUrl={profileData.resumeUrl}
        github={profileData.social.github}
        linkedin={profileData.social.linkedin}
      />
      <main>
        <Hero profile={profileData} />
        <About profile={profileData} />
        <Skills skills={skillsData} />
        <Projects projects={projectsData} />
        <ExperienceSection experience={experienceData} />
        <EducationSection education={educationData} />
        <Contact profile={profileData} />
      </main>
      <Footer
        name={profileData.name}
        email={profileData.email}
        github={profileData.social.github}
        linkedin={profileData.social.linkedin}
      />
    </>
  );
}
