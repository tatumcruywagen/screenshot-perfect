import { ShieldCheck } from "lucide-react";
export function Disclaimer() {
  return (
    <footer className="session-note mt-9">
      <span className="flex items-start gap-2">
        <ShieldCheck size={14} className="shrink-0" />
        AI can make mistakes. Review outputs before professional use.
      </span>
      <span>Made for a more focused workday.</span>
    </footer>
  );
}
export function PageHeading({
  title,
  description,
  eyebrow,
}: {
  title: string;
  description: string;
  eyebrow: string;
}) {
  return (
    <div className="mb-8">
      <p className="mb-3 text-[10px] font-semibold tracking-[0.14em] text-muted-foreground">
        {eyebrow}
      </p>
      <h1 className="text-3xl font-semibold">{title}</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
    </div>
  );
}
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} · AI Workplace Productivity Assistant` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} · AI Workplace Productivity Assistant` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
