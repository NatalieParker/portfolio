type ProjectLink = {
  label: string;
  href: string;
};

type ProjectMedia =
  | { kind: "image"; src: string; alt: string; width: number; height: number }
  | { kind: "video"; src: string; poster?: string };

export type Project = {
  id: string;
  title: string;
  description: string;
  category?: string;
  stack?: readonly string[];
  contributions?: readonly string[];
  links?: readonly ProjectLink[];
  illustration?: "tv" | "space" | "graph";
  media?: ProjectMedia;
};

export const featuredProjects: readonly Project[] = [
  {
    id: "acceleration-simulator",
    title: "Acceleration Simulator",
    category: "Collaborative LLNL capstone",
    description: "I developed a browser-based physics game that pairs a phone with a desktop session and visualizes the phone’s motion in real time.",
    stack: ["React", "Next.js", "Supabase Realtime", "Chart.js"],
    contributions: [
      "Built QR pairing and real-time sensor interactions.",
      "Implemented authenticated save and load flows, integrated messaging between the game and portal, and added Jest tests.",
    ],
    links: [
      {
        label: "Open live demo",
        href: "https://stemgames.online/games/human-motion",
      },
    ],
  },
  {
    id: "jayu-merchant-tools",
    title: "Jayu merchant tools",
    category: "Frontend internship · December 2024–May 2026",
    description: "I developed features for customer management, loyalty rewards, email campaigns, and marketing automation in Angular and TypeScript.",
    contributions: [
      "Built customer segmentation, dynamic form validation, and workflows for rewarding multiple customers.",
      "Managed configuration and feature flags with NgRx, refactored shared components, and updated unit tests.",
    ],
  },
  {
    id: "merchant-tablet",
    title: "MerchantTablet",
    category: "Android app · Java",
    description: "I led development of a published Android tablet app that lets merchants award loyalty points at checkout.",
    contributions: [
      "Integrated Firebase sign-in, employee verification, and REST APIs.",
      "Built loyalty transactions, input validation, and error feedback.",
    ],
  },
];

export const moreProjects: readonly Project[] = [
  {
    id: "webtv",
    title: "WebTV",
    description: "A team-built site for tracking, rating, and reviewing TV shows.",
    stack: ["Python", "Flask", "SQLAlchemy"],
    illustration: "tv",
  },
  {
    id: "space-shooter",
    title: "Space Shooter",
    description: "A space shooter game built in Python with Pygame.",
    illustration: "space",
  },
  {
    id: "graphing-equations",
    title: "Graphing Equations Game",
    description: "A web game for practicing how equations translate to graphs.",
    stack: ["JavaScript", "Flask"],
    illustration: "graph",
  },
];
