"use client";

import { useActionState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  createClassAction,
  type ActionResult,
} from "@/app/actions/content";
import type { Board } from "@/lib/types";

const SELECT =
  "h-9 rounded-lg border border-border bg-background px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 dark:bg-input/30";

export function CreateClassForm({ boards }: { boards: Board[] }) {
  const ref = useRef<HTMLFormElement>(null);
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(
    createClassAction,
    null
  );
  useEffect(() => {
    if (state?.ok) ref.current?.reset();
  }, [state]);

  return (
    <form ref={ref} action={action} className="flex flex-col gap-3">
      <div className="grid gap-1.5">
        <Label htmlFor="class-name">Name</Label>
        <Input id="class-name" name="name" required placeholder="Class 10" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="class-board">Board</Label>
        <select
          id="class-board"
          name="boardId"
          required
          className={SELECT}
          defaultValue=""
        >
          <option value="" disabled>
            Select a board
          </option>
          {boards.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>
        {boards.length === 0 && (
          <p className="text-xs text-muted-foreground">
            No boards yet — create one first.
          </p>
        )}
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="class-level">Level</Label>
        <Input
          id="class-level"
          name="level"
          type="number"
          min={0}
          max={20}
          placeholder="10"
        />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="class-desc">Description</Label>
        <Textarea
          id="class-desc"
          name="description"
          rows={3}
          placeholder="Short description (optional)"
        />
      </div>
      {state?.error && (
        <p className="text-xs text-destructive">{state.error}</p>
      )}
      {state?.ok && <p className="text-xs text-emerald-600">Class created.</p>}
      <Button type="submit" disabled={pending || boards.length === 0}>
        {pending ? "Creating..." : "Create class"}
      </Button>
    </form>
  );
}
