import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Layers,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { apiFetch } from "@/lib/api";
import type { Board, Paginated } from "@/lib/types";
import { siteConfig } from "@/lib/config";

export const revalidate = 600;

async function getTopBoards() {
  try {
    return await apiFetch<Paginated<Board>>("/boards?pageSize=6", {
      revalidate: 600,
    });
  } catch {
    return { items: [], total: 0, page: 1, pageSize: 0 };
  }
}

export default async function Home() {
  const boards = await getTopBoards();

  return (
    <div className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_0%,oklch(0.72_0.16_280/0.18),transparent)]" />
        <div className="pointer-events-none absolute inset-x-0 -top-24 -z-10 h-[40rem] bg-[conic-gradient(from_180deg_at_50%_50%,#a78bfa20,#22d3ee20,#f472b620,#a78bfa20)] blur-3xl opacity-60" />
        <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-24 text-center sm:py-28">
          <Badge variant="outline" className="mb-6 gap-1.5 px-3 py-1">
            <Sparkles className="size-3" />
            Now in beta — free for educators
          </Badge>
          <h1 className="font-heading text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl">
            Learn smarter.
            <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
              Teach better.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-balance text-base leading-7 text-muted-foreground sm:text-lg">
            {siteConfig.name} is a modern, scalable platform that connects
            students with curated subjects across every board and class. Built
            for speed, accessibility and SEO.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/boards">
                Browse boards
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/register">Become a contributor</Link>
            </Button>
          </div>
          <dl className="mt-14 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {[
              { label: "Boards", value: boards.total },
              { label: "Classes", value: "12+" },
              { label: "Subjects", value: "36+" },
              { label: "Free", value: "Always" },
            ].map((s) => (
              <div key={s.label} className="text-left">
                <dt className="text-xs uppercase tracking-wide text-muted-foreground">
                  {s.label}
                </dt>
                <dd className="font-heading text-2xl font-semibold">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Features */}
      <section className="border-b border-border/60 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-10 max-w-2xl">
            <h2 className="font-heading text-3xl font-semibold tracking-tight">
              Everything you need to organise learning.
            </h2>
            <p className="mt-2 text-muted-foreground">
              A clean, role-based platform that scales from one classroom to
              an entire institution.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Layers,
                title: "Boards & Classes",
                desc: "Organise content by board (CBSE, ICSE, State) and grade level. Fast, type-safe APIs.",
              },
              {
                icon: BookOpen,
                title: "Curated Subjects",
                desc: "Each subject has rich content authored by contributors. Drafts, publishing & SEO built-in.",
              },
              {
                icon: Users,
                title: "Roles that fit",
                desc: "Admins moderate, contributors create, students learn. Granular JWT-based permissions.",
              },
              {
                icon: Zap,
                title: "Fast by default",
                desc: "Server-rendered, edge-cached, with sitemap.xml & robots.txt out of the box.",
              },
              {
                icon: GraduationCap,
                title: "Built for scale",
                desc: "Turborepo monorepo, Postgres + Prisma, Next.js App Router and Tailwind v4.",
              },
              {
                icon: Sparkles,
                title: "Modern UI",
                desc: "Beautiful shadcn-style components, dark mode aware, accessible everywhere.",
              },
            ].map((f) => (
              <Card key={f.title} className="border-0 ring-1 ring-border/60">
                <CardHeader>
                  <div className="mb-2 grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
                    <f.icon className="size-5" />
                  </div>
                  <CardTitle>{f.title}</CardTitle>
                  <CardDescription>{f.desc}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Boards preview */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <h2 className="font-heading text-3xl font-semibold tracking-tight">
                Popular boards
              </h2>
              <p className="mt-2 text-muted-foreground">
                Start exploring curated content by board.
              </p>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link href="/boards">
                View all
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
          {boards.items.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="py-10 text-center text-sm text-muted-foreground">
                No boards yet. Sign in as an admin and create one.
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {boards.items.map((b) => (
                <Link key={b.id} href={`/boards/${b.slug}`} className="group">
                  <Card className="h-full transition-all group-hover:ring-foreground/20 group-hover:translate-y-[-2px]">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle>{b.name}</CardTitle>
                        <Badge variant="secondary">
                          {b._count?.classes ?? 0} classes
                        </Badge>
                      </div>
                      <CardDescription>
                        {b.description || `Explore ${b.name} curriculum.`}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
