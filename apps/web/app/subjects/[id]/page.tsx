import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { Subject } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

interface Props {
  params: Promise<{ id: string }>;
}

export const revalidate = 120;

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { id } = await params;
  try {
    const { subject } = await apiFetch<{ subject: Subject }>(
      `/subjects/${id}`,
      { revalidate: 120 }
    );
    return {
      title: subject.name,
      description:
        subject.description ||
        `${subject.name} – curated subject content on EduPlatform.`,
      alternates: { canonical: `/subjects/${subject.id}` },
      openGraph: {
        type: "article",
        title: subject.name,
        description:
          subject.description ||
          `${subject.name} – curated subject content on EduPlatform.`,
        publishedTime: subject.createdAt,
        modifiedTime: subject.updatedAt,
      },
    };
  } catch {
    return { title: "Subject" };
  }
}

export default async function SubjectPage({ params }: Props) {
  const { id } = await params;
  let subject: Subject;
  try {
    const data = await apiFetch<{ subject: Subject }>(`/subjects/${id}`, {
      revalidate: 120,
    });
    subject = data.subject;
  } catch {
    notFound();
  }
  if (!subject!) notFound();

  const board = subject!.class?.board;

  return (
    <article className="mx-auto w-full max-w-3xl flex-1 px-4 py-12">
      <Link
        href="/subjects"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> All subjects
      </Link>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {board && <Badge variant="outline">{board.name}</Badge>}
        {subject!.class && (
          <Badge variant="secondary">{subject!.class.name}</Badge>
        )}
        {!subject!.isPublished && (
          <Badge variant="warning">Draft</Badge>
        )}
      </div>
      <h1 className="font-heading text-4xl font-semibold tracking-tight">
        {subject!.name}
      </h1>
      {subject!.description && (
        <p className="mt-4 text-lg text-muted-foreground">
          {subject!.description}
        </p>
      )}
      {subject!.author && (
        <p className="mt-4 text-sm text-muted-foreground">
          By {subject!.author.name || subject!.author.email}
        </p>
      )}
      <hr className="my-8 border-border" />
      {subject!.content ? (
        <div className="prose prose-zinc max-w-none whitespace-pre-wrap text-[0.95rem] leading-7 dark:prose-invert">
          {subject!.content}
        </div>
      ) : (
        <p className="text-muted-foreground">
          No content yet for this subject.
        </p>
      )}
    </article>
  );
}
