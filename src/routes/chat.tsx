import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, MessagesSquare, CircleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
} from "@/components/ai-elements/conversation";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
} from "@/components/ai-elements/prompt-input";
import { PageHeading, Disclaimer, pageHead } from "@/components/workplace/shared";
import { BrandMark } from "@/components/workspace-shell";
export const Route = createFileRoute("/chat")({
  head: () =>
    pageHead(
      "AI Workplace Chat",
      "A dedicated space to think through workplace challenges and prepare custom questions for your AI assistant.",
    ),
  component: ChatPage,
});
function ChatPage() {
  const [prompt, setPrompt] = useState("");
  const [error, setError] = useState("");
  return (
    <main className="page-content">
      <PageHeading
        eyebrow="THINK BETTER, TOGETHER"
        title="AI Workplace Chat"
        description="A little perspective for whatever is on your mind."
      />
      <div className="mx-auto max-w-3xl">
        <Conversation className="min-h-72">
          <ConversationContent>
            <ConversationEmptyState>
              <div className="mb-5">
                <BrandMark />
              </div>
              <h2 className="text-xl font-semibold">What’s on your mind?</h2>
              <p className="mt-2 max-w-sm text-center text-sm leading-6 text-muted-foreground">
                Your next big idea, a tricky conversation, or simply where to start.
              </p>
              <div className="mt-7 grid w-full gap-3 sm:grid-cols-2">
                {[
                  "Help me prioritize a busy workday",
                  "Prepare for a difficult conversation",
                  "Brainstorm ideas for a team meeting",
                  "Improve my presentation outline",
                ].map((p) => (
                  <Button
                    key={p}
                    variant="outline"
                    className="h-auto justify-between whitespace-normal py-3 text-left text-xs font-normal shadow-none"
                    onClick={() => {
                      setPrompt(p);
                      setError("");
                    }}
                  >
                    {p}
                    <ArrowUpRight className="shrink-0" />
                  </Button>
                ))}
              </div>
            </ConversationEmptyState>
          </ConversationContent>
        </Conversation>
        <PromptInput
          onSubmit={() =>
            setError(
              "Live AI is not connected. Your question has been kept, but no response can be generated in this frontend-only version.",
            )
          }
        >
          <PromptInputTextarea
            aria-label="Your workplace question"
            placeholder="Ask a workplace question…"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <PromptInputFooter>
            <span className="flex items-center gap-1.5 text-[10px]">
              <MessagesSquare size={13} />
              Workplace assistant
            </span>
            <PromptInputSubmit aria-label="Send message" status="ready" disabled={!prompt.trim()} />
          </PromptInputFooter>
        </PromptInput>
        {error && (
          <p
            role="alert"
            className="mt-4 flex items-start gap-2 text-xs leading-6 text-destructive"
          >
            <CircleAlert size={16} className="mt-1 shrink-0" />
            {error}
          </p>
        )}
        <p className="mt-3 text-center text-[10px] text-muted-foreground">
          Live AI connection pending · Conversations are not saved.
        </p>
      </div>
      <Disclaimer />
    </main>
  );
}
