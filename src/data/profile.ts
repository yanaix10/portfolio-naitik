export interface SkillGroup {
  readonly label: string;
  readonly items: readonly string[];
}

export interface EducationItem {
  readonly school: string;
  readonly location: string;
  readonly degree: string;
  readonly details: string;
  readonly period: string;
}

export interface CredentialItem {
  readonly title: string;
  readonly issuer: string;
  readonly year: string;
  readonly href?: string;
  readonly detail?: string;
}

export const profile = {
  name: "Naitik Yadav",
  mark: "n.y",
  role: "Frontend Engineer",
  location: "Andhra Pradesh, India",
  email: "naitik.yadav641@gmail.com",
  phone: "+91 6307549011",
  website: "https://naitikyadav.pages.dev",
  cv: "/CV.pdf",
  statement:
    "I engineer high-performance web applications, scalable backend architectures, and concurrent low-latency systems - contributing upstream to open-source software.",
  bio: [
    "I am Naitik Yadav, a 3rd-year B.Tech Computer Science & Engineering student at SRM University AP. I love building high-performance web applications, engineering scalable backend architectures, and deep-dive code debugging. Passionate about systems programming and open-source software, I actively contribute to projects like OpenSearch (Linux Foundation / AWS) and develop on Arch Linux as my daily driver.",
  ],
  skills: [
    {
      label: "Languages",
      items: ["C/C++", "TypeScript", "JavaScript (ES6+)", "Go"],
    },
    {
      label: "Frontend & UI",
      items: ["React", "HTML5", "CSS3", "Tailwind CSS", "Vite"],
    },
    {
      label: "Backend",
      items: ["Node.js", "Express.js", "REST APIs", "WebSockets"],
    },
    {
      label: "Databases",
      items: ["MongoDB", "MySQL"],
    },
    {
      label: "Testing & Tools",
      items: [
        "Playwright",
        "Vitest",
        "Jest",
        "Linux",
        "Docker",
        "Git",
        "GitHub Actions",
        "CMake",
      ],
    },
  ] as readonly SkillGroup[],
  education: [
    {
      school: "SRM University AP",
      location: "Andhra Pradesh, India",
      degree: "B.Tech. in Computer Science and Engineering",
      details: "CGPA: 8.40 / 10.0",
      period: "2024 - 2028",
    },
    {
      school: "VidyaGyan School (CBSE)",
      location: "Uttar Pradesh, India",
      degree: "Senior Secondary (Class XII): 88.4%",
      details: "High School (Class X): 95.4%",
      period: "2020 - 2024",
    },
  ] as readonly EducationItem[],
  credentials: [
    {
      title: "Red Hat System Administration I - RH124",
      issuer: "Red Hat",
      year: "2026",
      href: "https://www.credly.com/badges/8c252910-af30-40ea-a035-58bf1a0919df/public_url",
    },
    {
      title: "MongoDB Associate Developer (Node.js)",
      issuer: "MongoDB",
      year: "2026",
      href: "https://www.credly.com/badges/bac70983-8f0f-49c6-8d9c-d32e43b42d9b/public_url",
    },
  ] as readonly CredentialItem[],
} as const;

export const socials = [
  { label: "GitHub", handle: "yanaix10", href: "https://github.com/yanaix10" },
  {
    label: "LinkedIn",
    handle: "naitikyadav15",
    href: "https://linkedin.com/in/naitikyadav15",
  },
  {
    label: "LeetCode",
    handle: "naitik15",
    href: "https://leetcode.com/u/naitik15/",
  },
  {
    label: "X",
    handle: "naitik15dev",
    href: "https://x.com/naitik15dev",
  },
] as const;
