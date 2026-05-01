import type { Metadata } from "next";
import Link from "next/link";
import { FileText } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { Paginated, Subject } from "@/lib/types";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "All Subjects",
  description: "Browse all published subjects across every board and class.",
  alternates: { canonical: "/subjects" },
};

export default async function SubjectsPage() {
  const data = await apiFetch<Paginated<Subject>>(
    "/subjects?pageSize=60&published=true",
    { revalidate: 300 }
  ).catch(() => ({ items: [], total: 0, page: 1, pageSize: 0 }));

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-12">
      <div className="mb-8 flex items-center gap-3">
        <div className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
          <FileText className="size-5" />
        </div>
        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight">
            Subjects
          </h1>
          <p className="text-sm text-muted-foreground">
            {data.total} published subject{data.total === 1 ? "" : "s"}.
          </p>
        </div>
      </div>

      {data.items.length === 0 ? (
        <Card className="border-dashed">
          <CardHeader>
            <CardTitle>No subjects yet</CardTitle>
            <CardDescription>
              Contributors can publish subjects from the dashboard.
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((s) => (
            <Link key={s.id} href={`/subjects/${s.id}`} className="group">
              <Card className="h-full transition-all group-hover:translate-y-[-2px] group-hover:ring-foreground/20">
                <CardHeader>
                  <div className="flex items-center gap-2 text-xs">
                    {s.class?.board && (
                      <Badge variant="outline">{s.class.board.name}</Badge>
                    )}
                    {s.class && (
                      <Badge variant="secondary">{s.class.name}</Badge>
                    )}
                  </div>
                  <CardTitle className="mt-1">{s.name}</CardTitle>
                  <CardDescription>
                    {s.description || `Read about ${s.name}.`}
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
