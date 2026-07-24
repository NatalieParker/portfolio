export interface Profile {
  name: string;
  title: string;
  tagline: string;
  roles: string[];
  location: string;
  email: string;
  social: {
    github: string;
    linkedin: string;
  };
  bio: string[];
  resumeUrl: string;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  category: "software" | "game" | "mobile";
  githubUrl: string | null;
  liveUrl: string | null;
  image: string | null;
  featured: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string | null;
  bullets: string[];
}

export interface Education {
  school: string;
  degree: string;
  graduationDate: string;
  details: string[];
}
