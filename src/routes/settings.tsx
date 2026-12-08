import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, SlidersHorizontal, CircleAlert } from "lucide-react";
import { useWorkplaceSession } from "@/components/workspace-shell";
import { PageHeading, Disclaimer, pageHead } from "@/components/workplace/shared";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/settings")({
  head: () =>
    pageHead(
      "Settings",
      "Manage session preferences and review your workplace assistant privacy and AI connection status.",
    ),
  component: SettingsPage,
});
function SettingsPage() {
  const { tone, setTone } = useWorkplaceSession();
  return (
    <main className="page-content">
      <PageHeading
        eyebrow="YOUR WORKSPACE"
        title="Settings"
        description="A few preferences to make this workspace yours."
      />
      <div className="max-w-3xl">
        <section className="border-y border-border py-7">
          <h2 className="flex items-center gap-2 text-base font-semibold">
            <SlidersHorizontal size={18} />
            Writing preferences
          </h2>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
            <div>
              <h3 className="text-sm font-medium">Default email tone</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Applies when you open a new email brief.
              </p>
            </div>
            <div className="flex gap-2">
              {["Formal", "Friendly", "Persuasive"].map((t) => (
                <Button
                  size="sm"
                  variant={tone === t ? "default" : "outline"}
                  aria-pressed={tone === t}
                  key={t}
                  onClick={() => setTone(t)}
                >
                  {t}
                </Button>
              ))}
            </div>
          </div>
        </section>
        <section className="border-b border-border py-7">
          <h2 className="flex items-center gap-2 text-base font-semibold">
            <ShieldCheck size={18} />
            Privacy & session
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            No account, no saved conversations, and no stored drafts. Your preferences only apply
            while this workspace is open. Refreshing clears your session.
          </p>
        </section>
        <section className="py-7">
          <h2 className="flex items-center gap-2 text-base font-semibold">
            <CircleAlert size={18} />
            AI connection
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            Not connected. Live generation needs a secure AI connection, which is outside the
            current frontend-only scope. No API keys are collected or exposed in this workspace.
          </p>
        </section>
      </div>
      <Disclaimer />
    </main>
  );
}
