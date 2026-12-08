import { createFileRoute } from "@tanstack/react-router";
import { WritingTool } from "@/components/workplace/writing-tool";
import { pageHead } from "@/components/workplace/shared";
export const Route = createFileRoute("/research")({
  head: () =>
    pageHead(
      "Research Assistant",
      "Prepare topics, articles, and URLs for summaries, key insights, and practical recommendations.",
    ),
  component: ResearchPage,
});
function ResearchPage() {
  return <WritingTool kind="research" />;
}
