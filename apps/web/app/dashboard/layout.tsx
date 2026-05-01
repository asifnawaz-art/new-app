import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  BookOpen,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Users,
} from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

const NAV = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/boards", label: "Boards", icon: Layers, role: "ADMIN_OR_CONTRIB" as const },
  { href: "/dashboard/classes", label: "Classes", icon: BookOpen, role: "ADMIN_OR_CONTRIB" as const },
  { href: "/dashboard/subjects", label: "Subjects", icon: GraduationCap, role: "ADMIN_OR_CONTRIB" as const },
  { href: "/dashboard/users", label: "Users", icon: Users, role: "ADMIN" as const },
];

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const filtered = NAV.filter((item) => {
    if (!item.role) return true;
    if (item.role === "ADMIN") return user.role === "ADMIN";
    return user.role === "ADMIN" || user.role === "CONTRIBUTOR";
  });

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 gap-8 px-4 py-10 lg:gap-12">
      <aside className="hidden w-56 shrink-0 lg:block">
        <div className="sticky top-20">
          <div className="mb-4 rounded-lg border border-border/60 bg-card p-3">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Signed in as
            </p>
            <p className="mt-1 truncate text-sm font-medium">
              {user.name || user.email}
            </p>
            <Badge variant="secondary" className="mt-2">
              {user.role}
            </Badge>
          </div>
          <nav className="flex flex-col gap-1">
            {filtered.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <item.icon className="size-4" />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
