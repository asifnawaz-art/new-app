"use client";

import { useActionState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  createBoardAction,
  type ActionResult,
} from "@/app/actions/content";

export function CreateBoardForm() {
  const ref = useRef<HTMLFormElement>(null);
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(
    createBoardAction,
    null
  );

  useEffect(() => {
    if (state?.ok) ref.current?.reset();
  }, [state]);

  return (
    <form ref={ref} action={action} className="flex flex-col gap-3">
      <div className="grid gap-1.5">
        <Label htmlFor="board-name">Name</Label>
        <Input id="board-name" name="name" required placeholder="CBSE" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="board-desc">Description</Label>
        <Textarea
          id="board-desc"
          name="description"
          rows={3}
          placeholder="Short description (optional)"
        />
      </div>
      {state?.error && (
        <p className="text-xs text-destructive">{state.error}</p>
      )}
      {state?.ok && <p className="text-xs text-emerald-600">Board created.</p>}
      <Button type="submit" disabled={pending}>
        {pending ? "Creating..." : "Create board"}
      </Button>
    </form>
  );
}
