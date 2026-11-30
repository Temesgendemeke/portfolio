export const site = {
  url: "https://temesgen.pro.et",
  name: "Temesgen Demeke",
  initials: "TD",
  role: "Software Engineer",
  bio: [
    "I design and build production-ready web and mobile applications, robust backend services, and practical automation tools for clients and independent products.",
  ],
  photo: "/profile.jpg" as string,
  skills: {
    "Programming languages": [
      "C",
      "C++",
      "Java",
      "JavaScript",
      "TypeScript",
      "Python",
      "Kotlin",
      "Shell",
    ],
    "Web & mobile": [
      "React",
      "Next.js",
      "React Native",
      "Expo",
      "Tailwind CSS",
    ],
    "Backend & data": [
      "FastAPI",
      "Django",
      "Flask",
      "Node.js",
      "Express",
      "Supabase",
      "PostgreSQL",
      "MySQL",
      "Redis",
    ],
    Tools: [
      "Git",
      "GitHub",
      "Nginx",
      "Figma",
      "Claude Code",
      "Codex",
      "GitHub Copilot",
      "Cursor",
      "Gemini CLI"
    ],
    "Spoken languages": ["Amharic", "English"],
  } as Record<string, string[]>,
  experience: [
    {
      company: "Drakker",
      role: "Full Stack Developer",
      location: "Remote, Norway",
      period: "2025 - Present",
      details: [
        "Contribute to a ride-hailing platform built with Expo, Supabase, and TypeScript.",
        "Work across mobile and web features, backend integration, authentication, real-time functionality, and performance.",
      ],
    },
    {
      company: "Fiverr",
      role: "Full Stack Developer",
      location: "Freelance",
      period: "2024 - Present",
      details: [
        "Build web applications, automation scripts, and API integrations for international clients.",
        "Deliver client work with clear communication, reliable timelines, and ongoing technical support.",
      ],
    },
  ],
  education: [
    {
      institution: "Wolkite University",
      program: "Software Engineering",
      period: "2020 - Present",
    },
    {
      institution: "ALX Africa",
      program: "Software Engineering",
      period: "2023 - 2024",
    },
  ],
  projects: [
    {
      title: "CeepUP",
      category: "Telegram Bot",
      blurb:
        "Track creators across social platforms and receive new videos and photos directly in Telegram.",
      details:
        "CeepUP monitors creators across YouTube, TikTok, Instagram, Reddit, X, and Pinterest, then delivers new content to your Telegram chat.",
      highlights: [
        "Creator monitoring across six social platforms",
        "Direct video and photo delivery in Telegram",
        "Content filters for different post types",
      ],
      tags: ["Telegram"],
      href: "https://ceekup.pro.et/",
      telegramHref: "https://t.me/Ceepupbot",
      hue: 198,
    },
    {
      title: "Sira",
      category: "Web",
      blurb:
        "Labor market intelligence for job seekers navigating Ethiopia's job market.",
      details:
        "Sira analyzes Ethiopian job listings to surface hiring trends, in-demand skills, and salary insights, helping people make better-informed career decisions.",
      highlights: [
        "Built around Ethiopian job market data",
        "Focuses on hiring trends, skills, and compensation",
        "TypeScript and Next.js",
      ],
      tags: ["Next.js", "TypeScript", "Python"],
      href: "https://github.com/Temesgendemeke/sira",
      hue: 198,
    },
    {
      title: "Dora",
      category: "Mobile",
      blurb:
        "An offline-first phonebook for Ethiopian bank and mobile wallet accounts.",
      details:
        "Dora helps people save, search, and quickly copy bank account details. Accounts stay on the device, with reminders, favorites, and optional Google Drive backup.",
      highlights: [
        "Expo and React Native mobile app",
        "Offline storage with expo-sqlite",
        "Search, reminders, favorites, and backup",
      ],
      tags: ["Expo", "React Native", "SQLite"],
      href: "https://github.com/Temesgendemeke/dora",
      hue: 160,
    },
    // {
    //   title: "WKU Connect",
    //   category: "Web",
    //   blurb:
    //     "A university community mini app built around the Telegram platform.",
    //   details:
    //     "WKU Connect combines a Next.js frontend with Convex backend services and Telegram Mini App authentication to connect users with university services.",
    //   highlights: [
    //     "Next.js and TypeScript frontend",
    //     "Convex backend services",
    //     "Telegram Mini App sign-in",
    //   ],
    //   tags: ["Next.js", "Convex", "Telegram"],
    //   href: "https://github.com/Temesgendemeke/wkuconnect",
    //   hue: 28,
    // },
    {
      title: "F-Tele",
      category: "Android",
      blurb:
        "An on-device Android app that silences unwanted SMS notifications without deleting messages.",
      details:
        "F-Tele filters notification content locally with configurable rules and regional spam shields. Messages remain in the inbox, and the app does not need internet access.",
      highlights: [
        "Native Android app built with Kotlin and Jetpack Compose",
        "Local rules with a live pattern tester",
        "Preserves messages and works offline",
      ],
      tags: ["Kotlin", "Android", "Jetpack Compose"],
      href: "https://github.com/Temesgendemeke/f-tele",
      hue: 112,
    },
  ],
  contact: {
    location: "Wolkite, Ethiopia",
    website: "temesgendemeke.vercel.app",
    phone: "+251963980170",
    email: "tdemeke36@gmail.com",
  },
  follow: [
    { label: "GitHub", href: "https://github.com/Temesgendemeke" },
    { label: "LinkedIn", href: "https://linkedin.com/in/temesgen-demeke" },
    { label: "X", href: "https://x.com/temesgendora" },
    { label: "Telegram", href: "https://t.me/temesjen" },
  ],
};
