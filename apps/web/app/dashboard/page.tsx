import Link from "next/link";
import { ArrowRight, BookOpen, Layers, GraduationCap } from "lucide-react";
import { getCurrentUser, getServerToken } from "@/lib/auth";
import { apiFetch } from "@/lib/api";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

async function safeCount(path: string, token: string | null) {
  try {
    const data = await apiFetch<{ total: number }>(path, {
      token,
      cache: "no-store",
    });
    return data.total;
  } catch {
    return 0;
  }
}

export default async function DashboardOverview() {
  const user = await getCurrentUser();
  const token = await getServerToken();
  const [boards, classes, subjects] = await Promise.all([
    safeCount("/boards?pageSize=1", token),
    safeCount("/classes?pageSize=1", token),
    safeCount("/subjects?pageSize=1", token),
  ]);

  return (
    <div>
      <h1 className="font-heading text-3xl font-semibold tracking-tight">
        Welcome{user?.name ? `, ${user.name}` : ""}
      </h1>
      <p className="mt-2 text-muted-foreground">
        Here&apos;s what&apos;s happening across the platform.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <StatCard
          icon={Layers}
          label="Boards"
          value={boards}
          href="/dashboard/boards"
        />
        <StatCard
          icon={BookOpen}
          label="Classes"
          value={classes}
          href="/dashboard/classes"
        />
        <StatCard
          icon={GraduationCap}
          label="Subjects"
          value={subjects}
          href="/dashboard/subjects"
        />
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quick actions</CardTitle>
            <CardDescription>
              Jump straight into managing content.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {(user?.role === "ADMIN" ||
              user?.role === "CONTRIBUTOR") && (
              <>
                <Button asChild size="sm">
                  <Link href="/dashboard/subjects">
                    Manage subjects
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <Link href="/dashboard/classes">Manage classes</Link>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <Link href="/dashboard/boards">Manage boards</Link>
                </Button>
              </>
            )}
            {user?.role === "ADMIN" && (
              <Button asChild size="sm" variant="outline">
                <Link href="/dashboard/users">Manage users</Link>
              </Button>
            )}
            {user?.role === "USER" && (
              <Button asChild size="sm">
                <Link href="/subjects">
                  Browse subjects
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Your role</CardTitle>
            <CardDescription>
              Capabilities granted to your account.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <RoleRow active label="Read all published content" />
            <RoleRow
              active={user?.role === "ADMIN" || user?.role === "CONTRIBUTOR"}
              label="Create & edit subjects"
            />
            <RoleRow
              active={user?.role === "ADMIN" || user?.role === "CONTRIBUTOR"}
              label="Create & edit classes / boards"
            />
            <RoleRow
              active={user?.role === "ADMIN"}
              label="Delete content & manage users"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  href: string;
}) {
  return (
    <Link href={href} className="group">
      <Card className="transition-all group-hover:translate-y-[-2px] group-hover:ring-foreground/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardDescription>{label}</CardDescription>
            <div className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary">
              <Icon className="size-4" />
            </div>
          </div>
          <CardTitle className="text-3xl">{value}</CardTitle>
        </CardHeader>
      </Card>
    </Link>
  );
}

function RoleRow({ active, label }: { active: boolean; label: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className={active ? "" : "text-muted-foreground"}>{label}</span>
      <Badge variant={active ? "success" : "outline"}>
        {active ? "Allowed" : "Restricted"}
      </Badge>
    </div>
  );
}
