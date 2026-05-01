import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { Board } from "@/lib/types";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Props {
  params: Promise<{ slug: string }>;
}

export const revalidate = 600;

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { board } = await apiFetch<{ board: Board }>(`/boards/${slug}`, {
      revalidate: 600,
    });
    return {
      title: board.name,
      description:
        board.description ||
        `${board.name} – classes and subjects on EduPlatform.`,
      alternates: { canonical: `/boards/${board.slug}` },
      openGraph: {
        title: board.name,
        description:
          board.description ||
          `${board.name} – classes and subjects on EduPlatform.`,
        type: "article",
      },
    };
  } catch {
    return { title: "Board" };
  }
}

export default async function BoardPage({ params }: Props) {
  const { slug } = await params;
  let board: Board | null = null;
  try {
    const data = await apiFetch<{ board: Board }>(`/boards/${slug}`, {
      revalidate: 600,
    });
    board = data.board;
  } catch {
    notFound();
  }
  if (!board) notFound();

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-12">
      <Link
        href="/boards"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> All boards
      </Link>
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          {board.name}
        </h1>
        {board.description && (
          <p className="mt-2 max-w-2xl text-muted-foreground">
            {board.description}
          </p>
        )}
      </div>

      <h2 className="mb-4 font-heading text-xl font-medium">Classes</h2>
      {!board.classes || board.classes.length === 0 ? (
        <Card className="border-dashed">
          <CardHeader>
            <CardTitle>No classes yet</CardTitle>
            <CardDescription>
              A contributor can add classes to this board.
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {board.classes.map((c) => (
            <Link
              key={c.id}
              href={`/boards/${board.slug}/${c.slug}`}
              className="group"
            >
              <Card className="h-full transition-all group-hover:translate-y-[-2px] group-hover:ring-foreground/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="size-4 text-muted-foreground" />
                      {c.name}
                    </CardTitle>
                    <Badge variant="secondary">
                      {c._count?.subjects ?? 0} subjects
                    </Badge>
                  </div>
                  <CardDescription>
                    {c.description || `${c.name} curriculum.`}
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
