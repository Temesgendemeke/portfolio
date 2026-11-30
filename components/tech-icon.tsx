import { BrainCircuitIcon } from "lucide-react";

const iconSlugs: Record<string, string> = {
  C: "c",
  "C++": "cplusplus",
  Java: "openjdk",
  JavaScript: "javascript",
  TypeScript: "typescript",
  Python: "python",
  Kotlin: "kotlin",
  Shell: "gnubash",
  React: "react",
  "Next.js": "nextdotjs",
  "React Native": "react",
  Expo: "expo",
  "Tailwind CSS": "tailwindcss",
  FastAPI: "fastapi",
  Django: "django",
  Flask: "flask",
  "Node.js": "nodedotjs",
  Express: "express",
  Supabase: "supabase",
  PostgreSQL: "postgresql",
  MySQL: "mysql",
  Redis: "redis",
  Git: "git",
  GitHub: "github",
  Nginx: "nginx",
  Figma: "figma",
  SQLite: "sqlite",
  Android: "android",
  Convex: "convex",
  Telegram: "telegram",
  "Jetpack Compose": "jetpackcompose",
  "Claude Code": "anthropic",
  "GitHub Copilot": "githubcopilot",
  Cursor: "cursor",
  "Gemini CLI": "googlegemini",
};

export function TechIcon({ name }: { name: string }) {
  const slug = iconSlugs[name];

  if (name === "Codex" || name === "ChatGPT") {
    return (
      <BrainCircuitIcon
        aria-hidden="true"
        className="size-4 shrink-0 text-muted-foreground"
      />
    );
  }

  if (!slug) return null;

  return (
    // Simple Icons are served as brand SVGs so their marks stay recognizable.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://cdn.simpleicons.org/${slug}`}
      alt=""
      aria-hidden="true"
      width={16}
      height={16}
      loading="lazy"
      className="size-4 shrink-0 brightness-0 dark:invert"
    />
  );
}
