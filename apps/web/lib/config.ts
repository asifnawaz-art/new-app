export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "EduPlatform",
  description:
    "Learn smarter. Curated subjects, classes and boards for students, teachers, and contributors. Modern, fast, and free.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "http://localhost:3000",
  apiUrl:
    process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
    "http://localhost:4000/api/v1",
  ogImage: "/og.png",
  keywords: [
    "education",
    "learning",
    "classes",
    "subjects",
    "boards",
    "students",
    "teachers",
    "online courses",
  ],
} as const;

export type Role = "ADMIN" | "CONTRIBUTOR" | "USER";
