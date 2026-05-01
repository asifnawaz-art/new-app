import { redirect } from "next/navigation";
import { Trash2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";
import type { Board, ClassRecord, Paginated } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CreateClassForm } from "./create-form";
import { deleteClassAction } from "@/app/actions/content";

export const dynamic = "force-dynamic";

export default async function DashboardClasses() {
  const user = await getCurrentUser();
  if (!user || (user.role !== "ADMIN" && user.role !== "CONTRIBUTOR")) {
    redirect("/dashboard");
  }
  const [classes, boards] = await Promise.all([
    apiFetch<Paginated<ClassRecord>>("/classes?pageSize=100", {
      cache: "no-store",
    }).catch(() => ({ items: [], total: 0, page: 1, pageSize: 0 })),
    apiFetch<Paginated<Board>>("/boards?pageSize=100", {
      cache: "no-store",
    }).catch(() => ({ items: [], total: 0, page: 1, pageSize: 0 })),
  ]);

  return (
    <div>
      <h1 className="font-heading text-3xl font-semibold tracking-tight">
        Classes
      </h1>
      <p className="mt-2 text-muted-foreground">
        Each class belongs to a board.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader>
            <CardTitle>All classes ({classes.total})</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {classes.items.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                No classes yet. Create a board first, then add classes.
              </p>
            ) : (
              classes.items.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between gap-4 rounded-lg border border-border/60 p-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate text-sm font-medium">{c.name}</p>
                      {c.board && (
                        <Badge variant="outline" className="text-[10px]">
                          {c.board.name}
                        </Badge>
                      )}
                      {typeof c.level === "number" && (
                        <Badge variant="secondary">Level {c.level}</Badge>
                      )}
                      <Badge variant="secondary">
                        {c._count?.subjects ?? 0} subjects
                      </Badge>
                    </div>
                    {c.description && (
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {c.description}
                      </p>
                    )}
                  </div>
                  {user.role === "ADMIN" && (
                    <form action={deleteClassAction}>
                      <input type="hidden" name="id" value={c.id} />
                      <Button
                        type="submit"
                        size="icon-sm"
                        variant="destructive"
                      >
                        <Trash2 className="size-3.5" />
                      </Button>
                    </form>
                  )}
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>New class</CardTitle>
          </CardHeader>
          <CardContent>
            <CreateClassForm boards={boards.items} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
