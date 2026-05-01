import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { ClassRecord, Paginated } from "@/lib/types";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "All Classes",
  description: "Browse every class across all boards on EduPlatform.",
  alternates: { canonical: "/classes" },
};

export default async function ClassesPage() {
  const data = await apiFetch<Paginated<ClassRecord>>(
    "/classes?pageSize=100",
    { revalidate: 600 }
  ).catch(() => ({ items: [], total: 0, page: 1, pageSize: 0 }));

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-12">
      <div className="mb-8 flex items-center gap-3">
        <div className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
          <BookOpen className="size-5" />
        </div>
        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight">
            Classes
          </h1>
          <p className="text-sm text-muted-foreground">
            {data.total} class{data.total === 1 ? "" : "es"} across all boards.
          </p>
        </div>
      </div>

      {data.items.length === 0 ? (
        <Card className="border-dashed">
          <CardHeader>
            <CardTitle>No classes yet</CardTitle>
            <CardDescription>
              Add a board first, then create classes within it.
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((c) => (
            <Link
              key={c.id}
              href={`/boards/${c.board?.slug ?? ""}/${c.slug}`}
              className="group"
            >
              <Card className="h-full transition-all group-hover:translate-y-[-2px] group-hover:ring-foreground/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{c.name}</CardTitle>
                    <Badge variant="secondary">
                      {c._count?.subjects ?? 0} subjects
                    </Badge>
                  </div>
                  <CardDescription className="flex items-center gap-2">
                    {c.board && (
                      <Badge variant="outline" className="text-[10px]">
                        {c.board.name}
                      </Badge>
                    )}
                    {c.description || `Class ${c.level ?? ""} curriculum.`}
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
