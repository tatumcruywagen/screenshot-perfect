import { createContext, useContext, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Mail,
  Search,
  MessagesSquare,
  Settings,
  PanelLeftClose,
  Menu,
  ChevronRight,
  ShieldCheck,
  ArrowUpRight,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
const navigation = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/email", label: "Email Generator", icon: Mail },
  { to: "/research", label: "Research Assistant", icon: Search },
  { to: "/chat", label: "AI Chat", icon: MessagesSquare },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;
const SessionContext = createContext({
  tone: "Formal",
  setTone: (_tone: string) => {},
  counts: { email: 0, research: 0, chat: 0 },
});
export const useWorkplaceSession = () => useContext(SessionContext);
export function BrandMark() {
  return (
    <div className="brand-mark">
      <svg className="brand-symbol" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M3 17V7h5v10M9 17V3h5v14M15 17V10h5v7M3 21h17"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
export function WorkspaceShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [tone, setTone] = useState("Formal");
  const title = navigation.find((n) => n.to === pathname)?.label ?? "Workspace";
  return (
    <SessionContext.Provider value={{ tone, setTone, counts: { email: 0, research: 0, chat: 0 } }}>
      <TooltipProvider>
        <div className="workspace-shell">
          {mobileOpen && (
            <div
              className="fixed inset-0 z-30 bg-workspace/40 md:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
          )}
          <aside
            className={`workspace-sidebar ${collapsed ? "collapsed" : ""} ${mobileOpen ? "mobile-open" : ""}`}
          >
            <Link to="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
              <BrandMark />
              <div className="sidebar-label">
                <div className="text-base font-semibold">
                  workplace<span className="text-mint">.</span>
                </div>
                <div className="mt-0.5 text-[10px] text-workspace-foreground/50">
                  YOUR AI ASSISTANT
                </div>
              </div>
            </Link>
            <div className="sidebar-label mb-3 mt-12 px-3 text-[10px] font-medium tracking-[0.12em] text-workspace-foreground/40">
              WORKSPACE
            </div>
            <nav className={collapsed ? "mt-10" : ""} aria-label="Main navigation">
              {navigation.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  className="nav-item"
                  data-active={pathname === n.to}
                  title={n.label}
                  onClick={() => setMobileOpen(false)}
                >
                  <n.icon size={18} />
                  <span className="sidebar-label">{n.label}</span>
                  {pathname === n.to && (
                    <ChevronRight size={14} className="sidebar-label ml-auto" />
                  )}
                </Link>
              ))}
            </nav>
            <div className="sidebar-bottom mt-auto">
              <div className="rounded-md border border-workspace-foreground/15 p-4">
                <ShieldCheck size={20} className="mb-3 text-mint" />
                <p className="text-xs font-medium">A little help. A lot of focus.</p>
                <p className="mt-2 text-[11px] leading-relaxed text-workspace-foreground/50">
                  Make room for the work that matters.
                </p>
                <Button asChild variant="mint" size="sm" className="mt-4 w-full">
                  <Link to="/chat">
                    Meet your assistant
                    <ArrowUpRight />
                  </Link>
                </Button>
              </div>
              <div className="mt-6 flex items-center gap-3 border-t border-workspace-foreground/10 pt-5">
                <div className="grid size-8 place-items-center rounded-full bg-workspace-foreground/10 text-xs">
                  W
                </div>
                <div>
                  <p className="text-xs">Personal workspace</p>
                  <p className="mt-1 text-[10px] text-workspace-foreground/45">No account needed</p>
                </div>
              </div>
            </div>
          </aside>
          <div className={`workspace-main ${collapsed ? "collapsed" : ""}`}>
            <header className="topbar">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="icon"
                  title="Toggle sidebar"
                  aria-label="Toggle sidebar"
                  onClick={() => {
                    if (window.matchMedia("(max-width:767px)").matches) {
                      setMobileOpen(!mobileOpen);
                    } else {
                      setCollapsed(!collapsed);
                    }
                  }}
                >
                  {mobileOpen ? (
                    <X />
                  ) : (
                    <>
                      <Menu className="md:hidden" />
                      <PanelLeftClose className="hidden md:block" />
                    </>
                  )}
                </Button>
                <span className="text-sm font-medium">{title}</span>
              </div>
              <div className="flex items-center gap-5">
                <span className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
                  <span className="size-1.5 rounded-full bg-mint-foreground" />
                  Your personal workspace
                </span>
                <div
                  className="grid size-8 place-items-center rounded-full border border-border bg-muted text-[11px] font-semibold"
                  title="Personal workspace"
                >
                  W
                </div>
              </div>
            </header>
            {children}
          </div>
        </div>
        <Toaster position="bottom-right" />
      </TooltipProvider>
    </SessionContext.Provider>
  );
}
