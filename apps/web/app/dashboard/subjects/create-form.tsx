"use client";

import { useActionState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  createSubjectAction,
  type ActionResult,
} from "@/app/actions/content";
import type { ClassRecord } from "@/lib/types";

const SELECT =
  "h-9 rounded-lg border border-border bg-background px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 dark:bg-input/30";

export function CreateSubjectForm({ classes }: { classes: ClassRecord[] }) {
  const ref = useRef<HTMLFormElement>(null);
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(
    createSubjectAction,
    null
  );
  useEffect(() => {
    if (state?.ok) ref.current?.reset();
  }, [state]);

  return (
    <form ref={ref} action={action} className="flex flex-col gap-3">
      <div className="grid gap-1.5">
        <Label htmlFor="subject-name">Name</Label>
        <Input id="subject-name" name="name" required placeholder="Mathematics" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="subject-class">Class</Label>
        <select
          id="subject-class"
          name="classId"
          required
          className={SELECT}
          defaultValue=""
        >
          <option value="" disabled>
            Select a class
          </option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.board ? `${c.board.name} – ` : ""}
              {c.name}
            </option>
          ))}
        </select>
        {classes.length === 0 && (
          <p className="text-xs text-muted-foreground">
            No classes yet — create one first.
          </p>
        )}
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="subject-desc">Description</Label>
        <Textarea
          id="subject-desc"
          name="description"
          rows={2}
          placeholder="Short tagline (optional)"
        />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="subject-content">Content</Label>
        <Textarea
          id="subject-content"
          name="content"
          rows={6}
          placeholder="Long-form subject content (markdown / plain text)"
        />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="isPublished" className="size-4" />
        Publish immediately
      </label>
      {state?.error && (
        <p className="text-xs text-destructive">{state.error}</p>
      )}
      {state?.ok && <p className="text-xs text-emerald-600">Subject created.</p>}
      <Button type="submit" disabled={pending || classes.length === 0}>
        {pending ? "Creating..." : "Create subject"}
      </Button>
    </form>
  );
}
