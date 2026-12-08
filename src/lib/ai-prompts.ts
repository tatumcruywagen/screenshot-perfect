import { z } from "zod";

export const aiRequestSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("email"),
    brief: z.string().trim().min(1).max(8000),
    tone: z.string().trim().min(1).max(40),
  }),
  z.object({
    kind: z.literal("research"),
    source: z.enum(["Topic", "Article text", "URL"]),
    input: z.string().trim().min(1).max(60000),
  }),
  z.object({
    kind: z.literal("chat"),
    messages: z
      .array(
        z.object({
          role: z.enum(["user", "assistant"]),
          content: z.string().max(20000),
        }),
      )
      .min(1)
      .max(60),
  }),
]);

export type AiRequest = z.infer<typeof aiRequestSchema>;
