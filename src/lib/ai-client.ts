import type { AiRequest } from "./ai-prompts";

/** Calls the app's AI route and reports text as it streams in. Throws with a readable message on failure. */
export async function streamAi(req: AiRequest, onText: (fullText: string) => void): Promise<string> {
  let res: Response;
  try {
    res = await fetch("/api/ai", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(req),
    });
  } catch {
    throw new Error("Could not reach the AI. Check your internet connection and try again.");
  }
  if (!res.ok || !res.body) {
    throw new Error((await res.text().catch(() => "")) || "The AI request failed. Please try again.");
  }
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    text += decoder.decode(value, { stream: true });
    const errIndex = text.indexOf("\u0000ERROR:");
    if (errIndex !== -1) {
      throw new Error(text.slice(errIndex + 7));
    }
    onText(text);
  }
  if (!text.trim()) throw new Error("The AI returned an empty answer. Please try again.");
  return text;
}
