export interface Project {
  readonly slug: string;
  readonly title: string;
  readonly tagline: string;
  readonly description: string;
  readonly role: string;
  readonly year: number | null;
  readonly status: "shipped" | "building";
  readonly tech: readonly string[];
  readonly repo?: string;
  readonly demo?: string;
}

export const projects: readonly Project[] = [
  {
    slug: "skillsphere",
    title: "SkillSphere",
    tagline:
      "Real-time developer workspace combining 1v1 coding duels, technical quizzes, peer chat, and Google Workspace sync.",
    description:
      "Built a responsive developer platform in React 19 and TypeScript featuring interactive practice quizzes, a social community feed with Firestore messaging, task tracking, Google Classroom and Calendar sync, and accessible Radix UI components. Engineered a Monaco Editor 1v1 duel arena powered by Express, Socket.IO, Firebase Auth, MongoDB, and sandboxed Judge0 multi-language execution.",
    role: "Full-stack, Real-time systems",
    year: 2026,
    status: "shipped",
    tech: [
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "MongoDB",
      "Firebase",
    ],
    repo: "https://github.com/yanaix10/Skill-Sphere-",
    demo: "https://xskillsphere.vercel.app/",
  },
  {
    slug: "doodle-io",
    title: "Doodle.io",
    tagline:
      "Multiplayer HTML5 Canvas drawing & guessing game with live brush streaming and Levenshtein fuzzy matching.",
    description:
      "Architected a responsive multiplayer HTML5 Canvas drawing app over WebSockets with live brush streaming, flood-fill tools, a custom SVG avatar builder, and DoodleBot mode. Designed an object-oriented room state machine handling turn-based timers, public and private lobbies, progressive word hints, and Levenshtein fuzzy guess matching.",
    role: "Full-stack, Game state machine",
    year: 2026,
    status: "shipped",
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "Socket.io"],
    repo: "https://github.com/yanaix10/Doodle.io",
    demo: "https://doodle-io-lake.vercel.app/",
  },
  {
    slug: "mini-redis",
    title: "Mini-Redis",
    tagline:
      "Multi-threaded C++17 TCP key-value server with O(1) LRU cache eviction and AOF crash recovery.",
    description:
      "Constructed a multi-threaded TCP key-value server in C++17 using object-oriented modular design, POSIX sockets, and a worker thread pool for concurrent requests. Implemented an O(1) LRU eviction cache synchronized with reader-writer locks, custom command parsing, and Append-Only File (AOF) logging for deterministic crash recovery.",
    role: "Systems & Concurrency",
    year: 2026,
    status: "shipped",
    tech: ["C++17", "POSIX Sockets", "OOP", "Reader-Writer Locks", "CMake"],
    repo: "https://github.com/yanaix10/mini-redis",
  },
  {
    slug: "hey",
    title: "hey",
    tagline:
      "End-to-end encrypted Go terminal chat daemon with TLS 1.3 blind relay, mDNS discovery, and voice notes.",
    description:
      "Built an autonomous Go background daemon decoupled from a Bubble Tea TUI client with AES-256-GCM authenticated encryption, ephemeral 6-digit OTP pairing, local mDNS peer discovery, TLS 1.3 cloud relay routing, and 16 kHz mono PCM voice notes.",
    role: "Systems, Cryptography & CLI",
    year: 2026,
    status: "shipped",
    tech: ["Go", "Bubble Tea", "TLS 1.3", "AES-256-GCM", "mDNS", "Linux"],
    repo: "https://github.com/yanaix10/hey",
  },
  {
    slug: "fileshare",
    title: "fileShare",
    tagline:
      "Zero-dependency Go peer-to-peer ephemeral file transfer with 4-digit PINs and QR handshakes.",
    description:
      "Developed a lightweight file transfer server using pure Go standard library HTTP primitives with burn-after-reading disk deletion, 5-minute TTL cleanup, and QR-based mobile pairing.",
    role: "Backend & Systems",
    year: 2026,
    status: "shipped",
    tech: ["Go", "JavaScript", "HTML5", "Docker"],
    repo: "https://github.com/yanaix10/fileShare",
    demo: "https://fileshare-m9hf.onrender.com/",
  },
] as const;
