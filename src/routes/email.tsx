import { createFileRoute } from "@tanstack/react-router";
import { WritingTool } from "@/components/workplace/writing-tool";
import { pageHead } from "@/components/workplace/shared";
export const Route = createFileRoute("/email")({
  head: () =>
    pageHead(
      "Email Generator",
      "Prepare polished professional emails with formal, friendly, or persuasive tones.",
    ),
  component: EmailPage,
});
function EmailPage() {
  return <WritingTool kind="email" />;
}
