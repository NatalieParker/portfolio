type ProjectLink = {
  label: string;
  href: string;
};

type ProjectImage = {
  kind: "image";
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

type ProjectVideo = {
  kind: "video";
  src: string;
  label: string;
  poster?: string;
  caption?: string;
  captions?: { src: string; language: string; label: string };
};

export type ProjectMedia = ProjectImage | ProjectVideo;

export type Project<Media extends ProjectMedia = ProjectMedia> = {
  id: string;
  title: string;
  description: string;
  category?: string;
  stack?: readonly string[];
  contributions?: readonly string[];
  expandContributionsOnDesktop?: boolean;
  links?: readonly ProjectLink[];
  illustration?: "tv" | "space" | "graph";
  media?: readonly Media[];
};

const merchantTablet: Project<ProjectVideo> = {
  id: "merchant-tablet",
  title: "MerchantTablet",
  category: "Android tablet app",
  description:
    "I led development of a native Android tablet app published on Google Play that helps store staff award loyalty points at checkout. Staff enter a customer’s phone number to award points, and stores can configure how purchase amounts translate into points. The app confirms the award and shows the customer’s progress toward rewards.",
  stack: ["Java", "XML", "Android SDK", "AndroidX", "Material Components", "Firebase Authentication", "Retrofit", "Gradle"],
  contributions: [
    "Built the checkout flow, including customer phone entry, configurable spending-to-points calculations, and reward progress screens.",
    "Integrated Firebase Authentication for merchant sign-in and built the employee verification workflow.",
    "Connected the app to existing REST APIs with Retrofit to load store settings and submit loyalty transactions asynchronously.",
    "Added form validation, success confirmations, and clear error messages for failed transactions.",
  ],
  expandContributionsOnDesktop: true,
  links: [
    {
      label: "View MerchantTablet code",
      href: "https://github.com/NatalieParker/MerchantTablet",
    },
  ],
};

export const accelerationSimulator: Project = {
  id: "acceleration-simulator",
  title: "Acceleration Simulator",
  description:
    "I built Acceleration Simulator for the LLNL STEM Games portal to help students connect everyday movement with the acceleration graphs they study in physics. Students pair a phone with a computer using a QR code, then use the phone’s accelerometer to graph their movement in real time. They can match patterns for walking, running, or jumping, or capture a snippet of their own data for AI analysis. After a level or a successful match, students answer a checkpoint question and get AI feedback that explains the physics behind what they observed.",
  stack: ["JavaScript", "HTML", "CSS", "Preact", "Vite", "Supabase Realtime", "Chart.js", "Cloudflare Workers AI"],
  links: [
    {
      label: "Play Acceleration Simulator",
      href: "https://cse-335.github.io/human-motion-simulator/index.html",
    },
  ],
  media: [
    {
      kind: "image",
      src: "/portfolio/media/acceleration-simulator/motion-matching.png",
      alt: "Human Motion Matching screen with a walking acceleration chart above the live phone sensor chart.",
      width: 1875,
      height: 1219,
    },
  ],
};

export const featuredProjects: readonly Project[] = [
  {
    id: "llnl-stem-games-portal",
    title: "LLNL STEM Games Portal",
    category: "UC Merced team capstone · Spring 2026",
    description:
      "Our UC Merced team partnered with Lawrence Livermore National Laboratory to make hands-on STEM learning more accessible to high school and undergraduate students. We built a free browser portal with eight educational games, AI coaches that offered hints and adaptive feedback, and phone-sensor gameplay in Acceleration Simulator. We also explored how building games with AI could help students learn STEM. I worked on the shared portal and database.",
    stack: ["React", "Next.js", "Supabase", "Jest"],
    contributions: [
      "Implemented authenticated APIs to save and load game data in Supabase.",
      "Built the iframe messaging that connected Acceleration Simulator to the portal’s data-saving flow.",
      "Implemented the feedback submission and email workflow, and added Jest tests for the feedback API.",
      "Contributed to the Supabase setup and built a way to seed the game catalog.",
    ],
    media: [
      {
        kind: "image",
        src: "/portfolio/media/llnl-stem-games/portal-homepage.webp",
        alt: "Full LLNL STEM Games homepage with the welcome banner, Quick Play search, subject filters, and game catalog.",
        width: 3024,
        height: 6957,
        caption: "STEM Games portal homepage",
      },
      {
        kind: "image",
        src: "/portfolio/media/llnl-stem-games/matrix-meadow-academy.webp",
        alt: "Matrix Meadow Academy game page in the STEM Games portal, showing a monster-scaling challenge and game details.",
        width: 3024,
        height: 3704,
        caption: "Matrix Meadow Academy game page",
      },
      {
        kind: "image",
        src: "/portfolio/media/llnl-stem-games/capstone-poster.webp",
        alt: "Advancing STEM Education via AI-Generated Games poster with the project goals, software stack, eight games, team, and mentor.",
        width: 3151,
        height: 4200,
        caption: "Capstone poster",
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
];

export const moreProjects: readonly Project[] = [
  merchantTablet,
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
    title: "Graphscape",
    category: "LLNL STEM Games capstone prototype",
    description:
      "I built Graphscape to help students see how equations shape graphs. Players write a function whose graph passes through a target point on a coordinate grid while avoiding obstacles. The project stayed a standalone prototype. In the Flask-backed version, Gemini suggested a path students could study and try to recreate with their own equation.",
    stack: ["HTML", "CSS", "JavaScript", "Canvas API", "math.js", "Flask", "Gemini API", "KAPLAY (prototype)", "Vite (development)"],
    links: [
      {
        label: "Play Graphscape",
        href: "https://natalieparker.github.io/Graphing-Equations-Game/",
      },
      {
        label: "View Graphscape code",
        href: "https://github.com/NatalieParker/Graphing-Equations-Game",
      },
    ],
    media: [
      {
        kind: "image",
        src: "/portfolio/media/graphscape/gameplay.webp",
        alt: "Graphscape gameplay showing a blue target point and orange obstacles on a coordinate grid, with equation input and calculator controls.",
        width: 1875,
        height: 1109,
      },
    ],
  },
];
