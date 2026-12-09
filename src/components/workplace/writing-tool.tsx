import { useState } from "react";
import { Copy, RotateCcw, Wand2, FileText, CircleAlert, Loader2 } from "lucide-react";
import { streamAi } from "@/lib/ai-client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useWorkplaceSession } from "@/components/workspace-shell";
import { PageHeading, Disclaimer } from "./shared";
export function WritingTool({ kind }: { kind: "email" | "research" }) {
  const { tone: defaultTone } = useWorkplaceSession();
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [tone, setTone] = useState(defaultTone);
  const [source, setSource] = useState("Topic");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const email = kind === "email";
  async function generate() {
    setError("");
    setLoading(true);
    setOutput("");
    try {
      await streamAi(
        email
          ? { kind: "email", brief: input, tone }
          : { kind: "research", source: source as "Topic" | "Article text" | "URL", input },
        setOutput,
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(output);
      toast.success("Copied to clipboard");
    } catch {
      toast.error("Copy failed. Select and copy the text manually.");
    }
  }
  return (
    <main className="page-content">
      <PageHeading
        eyebrow={email ? "WRITE WITH CONFIDENCE" : "GET TO THE IMPORTANT PART"}
        title={email ? "Smart Email Generator" : "Research Assistant"}
        description={
          email
            ? "A clear message starts with a little context."
            : "Turn information into a clearer perspective."
        }
      />
      <div className="editor-grid">
        <section className="editor-panel">
          <h2 className="mb-6 text-base font-semibold">
            {email ? "Your email brief" : "Your research brief"}
          </h2>
          {!email && (
            <div className="mb-6 flex gap-2" role="group" aria-label="Source type">
              {["Topic", "Article text", "URL"].map((t) => (
                <Button
                  key={t}
                  variant={source === t ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    setSource(t);
                    setError("");
                  }}
                >
                  {t}
                </Button>
              ))}
            </div>
          )}
          <label htmlFor="brief" className="mb-2 block text-xs font-medium">
            {email
              ? "What would you like to say?"
              : source === "URL"
                ? "Article URL"
                : source === "Article text"
                  ? "Article text"
                  : "Research topic"}
          </label>
          {source === "URL" && !email ? (
            <Input
              id="brief"
              type="url"
              placeholder="https://example.com/article"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          ) : (
            <Textarea
              id="brief"
              className="min-h-52 resize-y bg-background/40 p-4 leading-relaxed"
              placeholder={
                email
                  ? "e.g. Follow up with a client about our proposal. Ask if they have any questions and suggest a call next week."
                  : source === "Article text"
                    ? "Paste the article you’d like to summarize…"
                    : "e.g. How hybrid teams can improve collaboration"
              }
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          )}
          {email && (
            <div className="mt-6">
              <p className="mb-3 text-xs font-medium">Email tone</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Email tone">
                {["Formal", "Friendly", "Persuasive"].map((t) => (
                  <Button
                    key={t}
                    size="sm"
                    variant={tone === t ? "default" : "outline"}
                    aria-pressed={tone === t}
                    onClick={() => setTone(t)}
                  >
                    {t}
                  </Button>
                ))}
              </div>
            </div>
          )}
          <Button
            className="mt-7 w-full"
            disabled={!input.trim() || loading}
            onClick={generate}
          >
            {loading ? <Loader2 className="animate-spin" /> : <Wand2 />}
            {loading ? "Generating…" : email ? "Generate email" : "Generate summary"}
          </Button>
          {error && (
            <p
              role="alert"
              className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-destructive"
            >
              <CircleAlert size={16} className="shrink-0" />
              {error}
            </p>
          )}
          <p className="mt-4 text-[11px] text-muted-foreground">
            Powered by Lovable AI · Nothing is saved.
          </p>
        </section>
        <section className="editor-panel">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-base font-semibold">{email ? "Your email" : "Research notes"}</h2>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="icon-sm"
                title="Clear output"
                aria-label="Clear output"
                disabled={!output}
                onClick={() => setOutput("")}
              >
                <RotateCcw />
              </Button>
              <Button variant="outline" size="sm" disabled={!output} onClick={copy}>
                <Copy />
                Copy
              </Button>
            </div>
          </div>
          <Textarea
            className="min-h-80 resize-y border-0 bg-background/50 p-4 shadow-none"
            aria-label="Editable output"
            placeholder={
              email
                ? "Your generated email will appear here. You can also write your own draft."
                : "Your summary, key insights, and recommendations will appear here. You can also write your own notes."
            }
            value={output}
            aria-busy={loading}
            onChange={(e) => setOutput(e.target.value)}
          />
          <div className="mt-4 flex items-center gap-2 text-[11px] text-muted-foreground">
            <FileText size={14} />
            {output.trim() ? `${output.trim().split(/\s+/).length} words` : "No output yet"}
          </div>
        </section>
      </div>
      <Disclaimer />
    </main>
  );
}
