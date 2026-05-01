import type { Role } from "./config";

export interface User {
  id: string;
  email: string;
  name: string | null;
  role: Role;
  bio: string | null;
  avatarUrl: string | null;
  createdAt: string;
}

export interface Board {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
  _count?: { classes: number };
  classes?: ClassRecord[];
}

export interface ClassRecord {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  level: number | null;
  boardId: string;
  board?: Pick<Board, "id" | "name" | "slug">;
  createdAt: string;
  updatedAt: string;
  _count?: { subjects: number };
  subjects?: Subject[];
}

export interface Subject {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  content: string | null;
  classId: string;
  class?: Pick<ClassRecord, "id" | "name" | "slug"> & {
    board?: Pick<Board, "id" | "name" | "slug">;
  };
  authorId: string | null;
  author?: Pick<User, "id" | "name" | "email"> | null;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
