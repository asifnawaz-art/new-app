import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FileText } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { Board, ClassRecord, Paginated, Subject } from "@/lib/types";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Props {
  params: Promise<{ slug: string; classSlug: string }>;
}

export const revalidate = 300;

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug, classSlug } = await params;
  try {
    const { board } = await apiFetch<{ board: Board }>(`/boards/${slug}`, {
      revalidate: 600,
    });
    const klass = board.classes?.find((c) => c.slug === classSlug);
    if (!klass) return { title: "Class" };
    return {
      title: `${klass.name} – ${board.name}`,
      description:
        klass.description ||
        `${board.name} ${klass.name} subjects on EduPlatform.`,
      alternates: { canonical: `/boards/${board.slug}/${klass.slug}` },
    };
  } catch {
    return { title: "Class" };
  }
}

export default async function ClassPage({ params }: Props) {
  const { slug, classSlug } = await params;
  let board: Board;
  try {
    const data = await apiFetch<{ board: Board }>(`/boards/${slug}`, {
      revalidate: 600,
    });
    board = data.board;
  } catch {
    notFound();
  }
  const klass: ClassRecord | undefined = board!.classes?.find(
    (c) => c.slug === classSlug
  );
  if (!klass) notFound();

  const subjectsRes = await apiFetch<Paginated<Subject>>(
    `/subjects?classId=${klass!.id}&pageSize=100&published=true`,
    { revalidate: 300 }
  ).catch(() => ({ items: [], total: 0, page: 1, pageSize: 0 }));

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-12">
      <Link
        href={`/boards/${board!.slug}`}
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> {board!.name}
      </Link>
      <div className="mb-8 flex items-center gap-3">
        <Badge variant="outline">{board!.name}</Badge>
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          {klass!.name}
        </h1>
      </div>
      {klass!.description && (
        <p className="mb-8 max-w-2xl text-muted-foreground">
          {klass!.description}
        </p>
      )}

      <h2 className="mb-4 font-heading text-xl font-medium">Subjects</h2>
      {subjectsRes.items.length === 0 ? (
        <Card className="border-dashed">
          <CardHeader>
            <CardTitle>No subjects yet</CardTitle>
            <CardDescription>
              Contributors can add subjects from the dashboard.
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subjectsRes.items.map((s) => (
            <Link key={s.id} href={`/subjects/${s.id}`} className="group">
              <Card className="h-full transition-all group-hover:translate-y-[-2px] group-hover:ring-foreground/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="size-4 text-muted-foreground" />
                    {s.name}
                  </CardTitle>
                  <CardDescription>
                    {s.description || `Explore ${s.name}.`}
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
