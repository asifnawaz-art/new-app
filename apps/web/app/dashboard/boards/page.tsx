import { redirect } from "next/navigation";
import { Trash2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";
import type { Board, Paginated } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CreateBoardForm } from "./create-form";
import { deleteBoardAction } from "@/app/actions/content";

export const dynamic = "force-dynamic";

export default async function DashboardBoards() {
  const user = await getCurrentUser();
  if (!user || (user.role !== "ADMIN" && user.role !== "CONTRIBUTOR")) {
    redirect("/dashboard");
  }
  const data = await apiFetch<Paginated<Board>>("/boards?pageSize=100", {
    cache: "no-store",
  }).catch(() => ({ items: [], total: 0, page: 1, pageSize: 0 }));

  return (
    <div>
      <h1 className="font-heading text-3xl font-semibold tracking-tight">
        Boards
      </h1>
      <p className="mt-2 text-muted-foreground">
        Create and manage education boards.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader>
            <CardTitle>All boards ({data.total})</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {data.items.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                No boards yet.
              </p>
            ) : (
              data.items.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center justify-between gap-4 rounded-lg border border-border/60 p-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-medium">{b.name}</p>
                      <Badge variant="outline" className="text-[10px]">
                        /{b.slug}
                      </Badge>
                      <Badge variant="secondary">
                        {b._count?.classes ?? 0} classes
                      </Badge>
                    </div>
                    {b.description && (
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {b.description}
                      </p>
                    )}
                  </div>
                  {user.role === "ADMIN" && (
                    <form action={deleteBoardAction}>
                      <input type="hidden" name="id" value={b.id} />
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
            <CardTitle>New board</CardTitle>
          </CardHeader>
          <CardContent>
            <CreateBoardForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
