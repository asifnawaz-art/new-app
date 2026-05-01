import type { Metadata } from "next";
import Link from "next/link";
import { Layers } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { Board, Paginated } from "@/lib/types";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "All Boards",
  description:
    "Browse every education board on EduPlatform — CBSE, ICSE, State boards and more.",
  alternates: { canonical: "/boards" },
};

export default async function BoardsPage() {
  const data = await apiFetch<Paginated<Board>>("/boards?pageSize=100", {
    revalidate: 600,
  }).catch(() => ({ items: [], total: 0, page: 1, pageSize: 0 }));

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-12">
      <div className="mb-8 flex items-center gap-3">
        <div className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
          <Layers className="size-5" />
        </div>
        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight">
            Boards
          </h1>
          <p className="text-sm text-muted-foreground">
            {data.total} board{data.total === 1 ? "" : "s"} available.
          </p>
        </div>
      </div>

      {data.items.length === 0 ? (
        <Card className="border-dashed">
          <CardHeader>
            <CardTitle>No boards yet</CardTitle>
            <CardDescription>
              Sign in as an admin or contributor to create the first board.
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((b) => (
            <Link key={b.id} href={`/boards/${b.slug}`} className="group">
              <Card className="h-full transition-all group-hover:translate-y-[-2px] group-hover:ring-foreground/20">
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
  );
}
