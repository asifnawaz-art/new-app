import { redirect } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Trash2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { getCurrentUser, getServerToken } from "@/lib/auth";
import type { ClassRecord, Paginated, Subject } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CreateSubjectForm } from "./create-form";
import {
  deleteSubjectAction,
  toggleSubjectPublishAction,
} from "@/app/actions/content";

export const dynamic = "force-dynamic";

export default async function DashboardSubjects() {
  const user = await getCurrentUser();
  if (!user || (user.role !== "ADMIN" && user.role !== "CONTRIBUTOR")) {
    redirect("/dashboard");
  }
  const token = await getServerToken();
  const [subjects, classes] = await Promise.all([
    apiFetch<Paginated<Subject>>("/subjects?pageSize=100", {
      token,
      cache: "no-store",
    }).catch(() => ({ items: [], total: 0, page: 1, pageSize: 0 })),
    apiFetch<Paginated<ClassRecord>>("/classes?pageSize=100", {
      cache: "no-store",
    }).catch(() => ({ items: [], total: 0, page: 1, pageSize: 0 })),
  ]);

  return (
    <div>
      <h1 className="font-heading text-3xl font-semibold tracking-tight">
        Subjects
      </h1>
      <p className="mt-2 text-muted-foreground">
        Author and publish subject content.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_400px]">
        <Card>
          <CardHeader>
            <CardTitle>All subjects ({subjects.total})</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {subjects.items.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                No subjects yet.
              </p>
            ) : (
              subjects.items.map((s) => {
                const canEdit =
                  user.role === "ADMIN" || s.authorId === user.id;
                return (
                  <div
                    key={s.id}
                    className="flex items-center justify-between gap-4 rounded-lg border border-border/60 p-3"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          href={`/subjects/${s.id}`}
                          className="truncate text-sm font-medium hover:underline"
                        >
                          {s.name}
                        </Link>
                        {s.class?.board && (
                          <Badge variant="outline" className="text-[10px]">
                            {s.class.board.name}
                          </Badge>
                        )}
                        {s.class && (
                          <Badge variant="secondary" className="text-[10px]">
                            {s.class.name}
                          </Badge>
                        )}
                        <Badge
                          variant={s.isPublished ? "success" : "warning"}
                        >
                          {s.isPublished ? "Published" : "Draft"}
                        </Badge>
                      </div>
                      {s.description && (
                        <p className="mt-0.5 truncate text-xs text-muted-foreground">
                          {s.description}
                        </p>
                      )}
                    </div>
                    {canEdit && (
                      <div className="flex items-center gap-1">
                        <form action={toggleSubjectPublishAction}>
                          <input type="hidden" name="id" value={s.id} />
                          <input
                            type="hidden"
                            name="isPublished"
                            value={String(s.isPublished)}
                          />
                          <Button
                            type="submit"
                            size="icon-sm"
                            variant="outline"
                            title={s.isPublished ? "Unpublish" : "Publish"}
                          >
                            {s.isPublished ? (
                              <EyeOff className="size-3.5" />
                            ) : (
                              <Eye className="size-3.5" />
                            )}
                          </Button>
                        </form>
                        <form action={deleteSubjectAction}>
                          <input type="hidden" name="id" value={s.id} />
                          <Button
                            type="submit"
                            size="icon-sm"
                            variant="destructive"
                          >
                            <Trash2 className="size-3.5" />
                          </Button>
                        </form>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>New subject</CardTitle>
          </CardHeader>
          <CardContent>
            <CreateSubjectForm classes={classes.items} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
