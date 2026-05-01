import Link from "next/link";
import { siteConfig } from "@/lib/config";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border/60 bg-muted/20">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} {siteConfig.name}. Built for
          students, teachers and contributors.
        </p>
        <nav className="flex items-center gap-4 text-sm text-muted-foreground">
          <Link href="/boards" className="hover:text-foreground">
            Boards
          </Link>
          <Link href="/classes" className="hover:text-foreground">
            Classes
          </Link>
          <Link href="/subjects" className="hover:text-foreground">
            Subjects
          </Link>
          <Link href="/login" className="hover:text-foreground">
            Sign in
          </Link>
        </nav>
      </div>
    </footer>
  );
}
