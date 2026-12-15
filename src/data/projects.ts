export interface PortfolioProject {
  slug: string;
  name: string;
  category: string;
  summary: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  demoNote?: string;
}

export const PROFILE = {
  name: "Abid Ardaffa",
  handle: "abdard",
  role: "Fullstack & Backend Software Engineer",
  email: "abidardaffa@gmail.com",
  github: "https://github.com/abdard",
  location: "Indonesia (WIB / UTC+7)",
  bio: "I build practical web applications and backend services with TypeScript, Next.js, Node.js, and PostgreSQL. My focus is clean data modeling, predictable APIs, and interfaces people can use without friction.",
};

export const PROJECTS: PortfolioProject[] = [
  {
    slug: "ruangrapat",
    name: "RUANGRAPAT",
    category: "Fullstack Web Application",
    summary:
      "Meeting room booking system for office teams. Provides a daily room schedule board (08:00 to 18:00 WIB), facility and capacity filters, role-based access control, and concurrency-safe slot reservations backed by PostgreSQL.",
    highlights: [
      "Prevents race-condition double bookings inside a Prisma transaction using PostgreSQL row-level locking (SELECT ... FOR UPDATE).",
      "Separates Employee and Admin capabilities on both UI and server API routes using HTTP-only signed JWT session cookies.",
      "Includes one-click demo accounts on /login and automated Vitest unit tests for time-window validation and overlap logic.",
    ],
    stack: ["Next.js 15", "TypeScript", "Prisma", "PostgreSQL (Neon)", "Tailwind CSS", "Vitest"],
    liveUrl: "https://ruangrapat-seven.vercel.app",
    repoUrl: "https://github.com/abdard/RuangRapat",
    demoNote: "Try immediately on /login with 1-click Demo Employee or Demo Admin.",
  },
  {
    slug: "taskflow-api",
    name: "TaskFlow REST API",
    category: "Backend REST API",
    summary:
      "Versioned REST API (/api/v1) for managing team projects and tasks with JWT Bearer authentication, ownership isolation, filtering, pagination, and interactive OpenAPI 3.0 documentation.",
    highlights: [
      "Validates every request payload and query string with Zod schemas and returns consistent HTTP status codes.",
      "Serves interactive Swagger UI at /docs and raw OpenAPI 3.0.3 JSON at /openapi.json.",
      "Covered by Supertest integration tests verifying auth flows, cross-user 403 isolation, filtering, and pagination metadata.",
    ],
    stack: ["Node.js", "TypeScript", "Express", "Zod", "OpenAPI 3.0", "Vitest", "Supertest"],
    repoUrl: "https://github.com/abdard/taskflow-api",
  },
];

export const SKILLS = [
  {
    group: "Frontend",
    items: ["TypeScript", "React", "Next.js (App Router)", "Tailwind CSS", "Responsive UI"],
  },
  {
    group: "Backend & API",
    items: ["Node.js", "Express", "REST API Design", "OpenAPI / Swagger", "JWT & RBAC", "Zod"],
  },
  {
    group: "Database & Quality",
    items: ["PostgreSQL", "Prisma ORM", "SQL Transactions", "Vitest", "Supertest", "Git & Vercel"],
  },
];
