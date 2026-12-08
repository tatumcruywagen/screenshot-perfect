import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Search,
  MessagesSquare,
  Clock3,
  Lightbulb,
  Feather,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Disclaimer, PageHeading, pageHead } from "@/components/workplace/shared";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Dashboard",
      "A focused workspace for professional emails, useful research, and everyday workplace questions.",
    ),
  component: Dashboard,
});
const tools = [
  {
    title: "Smart Email Generator",
    description:
      "Find the right words. Turn your ideas into polished, professional emails in seconds.",
    tag: "WRITE WITH CONFIDENCE",
    icon: Mail,
    color: "tool-email",
    to: "/email",
    action: "Write an email",
    chips: ["3 tones", "Editable drafts"],
  },
  {
    title: "Research Assistant",
    description:
      "Cut through the noise. Get clear summaries, key insights, and actionable takeaways.",
    tag: "GET TO THE IMPORTANT PART",
    icon: Search,
    color: "tool-research",
    to: "/research",
    action: "Start researching",
    chips: ["Summaries", "Key insights"],
  },
  {
    title: "AI Workplace Chat",
    description:
      "A fresh perspective, whenever you need it. Think through challenges with your AI assistant.",
    tag: "THINK BETTER, TOGETHER",
    icon: MessagesSquare,
    color: "tool-chat",
    to: "/chat",
    action: "Start a conversation",
    chips: ["Custom prompts", "Workplace advice"],
  },
] as const;
function Dashboard() {
  return (
    <main className="page-content">
      <PageHeading
        eyebrow="YOUR WORKDAY, SIMPLIFIED"
        title="Good work starts here."
        description="Less busywork. More meaningful progress. What will you work on today?"
      />
      <section className="welcome-band">
        <div className="relative z-10 max-w-lg">
          <div className="mb-3 flex items-center gap-2 text-xs text-mint">
            <span className="size-1.5 rounded-full bg-mint" />
            AI Workplace Productivity Assistant
          </div>
          <h2 className="text-2xl font-medium leading-snug">
            Your thinking partner.
            <br />
            Your writing sidekick.
          </h2>
          <p className="mb-5 mt-2 text-xs text-workspace-foreground/60">
            A little intelligence for everything on your to-do list.
          </p>
          <Button asChild variant="mint" size="sm">
            <Link to="/email">
              Let’s get to work
              <ArrowRight />
            </Link>
          </Button>
        </div>
        <svg className="welcome-art" viewBox="0 0 220 160" fill="none" aria-hidden="true">
          <rect
            x="57"
            y="23"
            width="102"
            height="121"
            rx="6"
            stroke="currentColor"
            strokeWidth="1.5"
            transform="rotate(-12 57 23)"
          />
          <rect
            x="82"
            y="21"
            width="98"
            height="122"
            rx="6"
            fill="var(--workspace)"
            stroke="currentColor"
            strokeWidth="1.5"
            transform="rotate(8 82 21)"
          />
          <path
            d="M100 48l52 7M96 64l58 8M94 80l42 6M91 96l51 7"
            stroke="currentColor"
            strokeWidth="3"
            opacity=".5"
          />
          <circle cx="166" cy="116" r="26" fill="currentColor" />
          <path
            d="m156 116 7 7 14-16"
            stroke="var(--workspace)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M30 49v15M23 56h15M194 34v10M189 39h10"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </section>
      <div className="mb-5 mt-9 flex items-end justify-between">
        <div>
          <h2 className="text-lg font-semibold">Your everyday toolkit</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Three ways to make your next task a little easier.
          </p>
        </div>
        <span className="hidden text-[11px] text-muted-foreground sm:block">
          Built for your workday
        </span>
      </div>
      <section className="grid gap-5 lg:grid-cols-3">
        {tools.map((tool) => (
          <article className="tool-card" key={tool.title}>
            <div className="mb-6 flex items-start justify-between">
              <div className={`tool-icon ${tool.color}`}>
                <tool.icon size={23} strokeWidth={1.6} />
              </div>
              <ArrowUpRight size={17} className="text-muted-foreground/60" />
            </div>
            <p className="text-[9px] font-semibold tracking-[0.1em] text-muted-foreground">
              {tool.tag}
            </p>
            <h3 className="mb-3 mt-2 text-lg font-semibold">{tool.title}</h3>
            <p className="text-[13px] leading-6 text-muted-foreground">{tool.description}</p>
            <div className="mb-6 mt-5 flex flex-wrap gap-2">
              {tool.chips.map((c) => (
                <span
                  className="rounded-sm bg-muted px-2 py-1 text-[10px] text-muted-foreground"
                  key={c}
                >
                  {c}
                </span>
              ))}
            </div>
            <Button asChild variant="outline" className="mt-auto justify-between shadow-none">
              <Link to={tool.to}>
                {tool.action}
                <ArrowRight size={15} />
              </Link>
            </Button>
          </article>
        ))}
      </section>
      <section className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold">A fresh start, every session</h2>
          <span className="text-[10px] text-muted-foreground">THIS SESSION</span>
        </div>
        <div className="stats-row">
          {[
            { icon: Mail, value: "0", label: "Emails created", color: "tool-email" },
            { icon: Search, value: "0", label: "Topics researched", color: "tool-research" },
            {
              icon: MessagesSquare,
              value: "0",
              label: "Conversations started",
              color: "tool-chat",
            },
          ].map((s) => (
            <div className="stat" key={s.label}>
              <div className={`grid size-10 shrink-0 place-items-center rounded-md ${s.color}`}>
                <s.icon size={18} />
              </div>
              <div>
                <p className="text-xl font-semibold">{s.value}</p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <div className="mt-7 flex flex-wrap items-center gap-4 border-y border-border py-5">
        <Lightbulb size={20} className="text-email-foreground" />
        <div className="flex-1">
          <p className="text-xs font-semibold">Better context. Better results.</p>
          <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
            Include your audience, goal, and a little background for a more useful response.
          </p>
        </div>
        <Button asChild size="sm" variant="ghost">
          <Link to="/chat">
            Try a prompt
            <ChevronRight />
          </Link>
        </Button>
      </div>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[10px] text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Feather size={13} />
          Your words, your final say
        </span>
        <span className="flex items-center gap-1.5">
          <Clock3 size={13} />
          Nothing saved between sessions
        </span>
      </div>
      <Disclaimer />
    </main>
  );
}
