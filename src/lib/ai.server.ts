import { streamResponse, GatewayError } from "@lovable.dev/ai-gateway";
import type { AiRequest } from "./ai-prompts";

const MODEL = "openai/gpt-6-astra";

const EMAIL_INSTRUCTIONS =
  "You are a professional workplace email writer. Write one complete, ready-to-send email from the user's brief in the requested tone. Start with 'Subject: ...' on the first line, then a blank line, then greeting, body and sign-off. Use [placeholders] only for names or details the brief does not give. Return only the email in plain text, no commentary.";

const RESEARCH_INSTRUCTIONS =
  "You are a workplace research assistant. Produce a clear briefing in Markdown-free plain text with these headed sections: Summary, Key insights (bulleted with '- '), Recommendations (bulleted with '- '). Be accurate and concise; if the source material is thin or you are unsure, say so rather than inventing facts.";

const CHAT_INSTRUCTIONS =
  "You are a friendly, practical AI workplace assistant. Help with productivity, communication, planning, career and team questions. Give clear, actionable answers using Markdown where it helps readability. Use the conversation history for context.";

async function fetchArticle(url: string): Promise<string> {
  const parsed = new URL(url);
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new Error("Please enter a web address starting with http or https.");
  }
  const res = await fetch(parsed.toString(), {
    headers: { "user-agent": "Mozilla/5.0 (compatible; WorkplaceAssistant/1.0)" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`That page could not be opened (status ${res.status}).`);
  const html = (await res.text()).slice(0, 600_000);
  const text = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 40_000);
  if (text.length < 200) throw new Error("Not enough readable text was found on that page.");
  return text;
}

async function buildRequest(req: AiRequest) {
  if (req.kind === "email") {
    return {
      instructions: EMAIL_INSTRUCTIONS,
      input: [
        { role: "user" as const, content: `Tone: ${req.tone}\n\nBrief:\n${req.brief}` },
      ],
    };
  }
  if (req.kind === "research") {
    let content: string;
    if (req.source === "URL") {
      const article = await fetchArticle(req.input);
      content = `Summarise this web page (${req.input}):\n\n${article}`;
    } else if (req.source === "Article text") {
      content = `Summarise this article:\n\n${req.input}`;
    } else {
      content = `Research topic: ${req.input}`;
    }
    return { instructions: RESEARCH_INSTRUCTIONS, input: [{ role: "user" as const, content }] };
  }
  return {
    instructions: CHAT_INSTRUCTIONS,
    input: req.messages.map((m) => ({ role: m.role, content: m.content })),
  };
}

/** Streams plain text deltas; errors are written as a final line prefixed with \u0000ERROR: */
export async function streamAiText(req: AiRequest): Promise<ReadableStream<Uint8Array>> {
  const encoder = new TextEncoder();
  return new ReadableStream({
    async start(controller) {
      try {
        const { instructions, input } = await buildRequest(req);
        const stream = await streamResponse({ model: MODEL, instructions, input });
        for await (const event of stream) {
          if (event.type === "response.output_text.delta") {
            controller.enqueue(encoder.encode(event.delta));
          }
        }
      } catch (error) {
        let message = "Something went wrong while generating. Please try again.";
        if (error instanceof GatewayError) {
          console.error("AI gateway error", error.code, error.ids);
          if (error.httpStatus === 429) message = "The AI is busy right now. Please wait a moment and try again.";
          if (error.httpStatus === 402) message = "AI credits have run out for this workspace. Add credits to continue.";
        } else if (error instanceof Error && !(error instanceof TypeError)) {
          message = error.message;
        } else {
          console.error(error);
          if (req.kind === "research") message = "That web address could not be reached. Try pasting the article text instead.";
        }
        controller.enqueue(encoder.encode(`\u0000ERROR:${message}`));
      } finally {
        controller.close();
      }
    },
  });
}
