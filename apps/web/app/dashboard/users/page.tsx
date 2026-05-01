import { redirect } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { getCurrentUser, getServerToken } from "@/lib/auth";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

interface AdminUser {
  id: string;
  email: string;
  name: string | null;
  role: "ADMIN" | "CONTRIBUTOR" | "USER";
  isActive: boolean;
  createdAt: string;
}

export default async function DashboardUsers() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") redirect("/dashboard");

  const token = await getServerToken();
  const data = await apiFetch<{ users: AdminUser[] }>("/users", {
    token,
    cache: "no-store",
  }).catch(() => ({ users: [] as AdminUser[] }));

  return (
    <div>
      <h1 className="font-heading text-3xl font-semibold tracking-tight">
        Users
      </h1>
      <p className="mt-2 text-muted-foreground">
        All registered users on the platform.
      </p>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>{data.users.length} users</CardTitle>
          <CardDescription>
            Admins can update roles via the API at{" "}
            <code className="rounded bg-muted px-1 text-xs">
              PATCH /api/v1/users/:id
            </code>
            .
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {data.users.map((u) => (
            <div
              key={u.id}
              className="flex items-center justify-between gap-4 rounded-lg border border-border/60 p-3"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">
                  {u.name || u.email}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {u.email}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant={
                    u.role === "ADMIN"
                      ? "default"
                      : u.role === "CONTRIBUTOR"
                      ? "secondary"
                      : "outline"
                  }
                >
                  {u.role}
                </Badge>
                <Badge variant={u.isActive ? "success" : "destructive"}>
                  {u.isActive ? "Active" : "Disabled"}
                </Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
