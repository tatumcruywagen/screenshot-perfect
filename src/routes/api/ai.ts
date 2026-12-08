import { createFileRoute } from "@tanstack/react-router";
import { aiRequestSchema } from "@/lib/ai-prompts";
import { streamAiText } from "@/lib/ai.server";

export const Route = createFileRoute("/api/ai")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = aiRequestSchema.safeParse(await request.json().catch(() => null));
        if (!parsed.success) {
          return new Response("Please fill in the form before generating.", { status: 400 });
        }
        const body = await streamAiText(parsed.data);
        return new Response(body, {
          headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
        });
      },
    },
  },
});
