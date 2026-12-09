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
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { streamAi } from "@/lib/ai-client";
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
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([]);
  const [loading, setLoading] = useState(false);
  async function send() {
    const text = prompt.trim();
    if (!text || loading) return;
    const history = [...messages, { role: "user" as const, content: text }];
    setMessages(history);
    setPrompt("");
    setError("");
    setLoading(true);
    try {
      await streamAi({ kind: "chat", messages: history }, (full) =>
        setMessages([...history, { role: "assistant", content: full }]),
      );
    } catch (e) {
      setMessages(history.slice(0, -1));
      setPrompt(text);
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }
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
            {messages.map((m, i) => (
              <Message key={i} from={m.role}>
                <MessageContent>
                  {m.role === "assistant" ? (
                    <MessageResponse>{m.content}</MessageResponse>
                  ) : (
                    <p className="whitespace-pre-wrap">{m.content}</p>
                  )}
                </MessageContent>
              </Message>
            ))}
            {loading && messages[messages.length - 1]?.role === "user" && (
              <Shimmer className="text-sm">Thinking…</Shimmer>
            )}
            {messages.length === 0 && (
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
            )}
          </ConversationContent>
        </Conversation>
        <PromptInput
          onSubmit={() => void send()}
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
            <PromptInputSubmit aria-label="Send message" status={loading ? "streaming" : "ready"}
              disabled={!prompt.trim() || loading}
            />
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
          Powered by Lovable AI · Conversations are not saved.
        </p>
      </div>
      <Disclaimer />
    </main>
  );
}
