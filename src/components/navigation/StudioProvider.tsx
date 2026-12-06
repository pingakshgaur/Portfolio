"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { usePathname, useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  Briefcase,
  Check,
  Copy,
  Cpu,
  Download,
  FileText,
  FlaskConical,
  Home,
  Layers,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/profile";
import { GitHubMark, LinkedInMark } from "@/components/ui/BrandIcons";

export type MonoTheme = "dark" | "light";

interface StudioUIContextValue {
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  mobileDrawerOpen: boolean;
  setMobileDrawerOpen: (open: boolean) => void;
  mobileSearchOpen: boolean;
  setMobileSearchOpen: (open: boolean) => void;
  mobileSearchQuery: string;
  setMobileSearchQuery: (q: string) => void;
  recentSearches: string[];
  addRecentSearch: (term: string) => void;
  clearRecentSearches: () => void;
  particlesEnabled: boolean;
  toggleParticles: () => void;
  theme: MonoTheme;
  toggleTheme: (e?: React.MouseEvent | { clientX?: number; clientY?: number }) => void;
}

const StudioUIContext = createContext<StudioUIContextValue>({
  commandOpen: false,
  setCommandOpen: () => {},
  mobileDrawerOpen: false,
  setMobileDrawerOpen: () => {},
  mobileSearchOpen: false,
  setMobileSearchOpen: () => {},
  mobileSearchQuery: "",
  setMobileSearchQuery: () => {},
  recentSearches: [],
  addRecentSearch: () => {},
  clearRecentSearches: () => {},
  particlesEnabled: true,
  toggleParticles: () => {},
  theme: "dark",
  toggleTheme: () => {},
});

export function useStudioUI() {
  return useContext(StudioUIContext);
}

export function StudioProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [commandOpen, setCommandOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileSearchQuery, setMobileSearchQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [particlesEnabled, setParticlesEnabled] = useState(true);
  const [theme, setTheme] = useState<MonoTheme>("dark");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem("pg-portfolio-recent-searches");
      if (savedHistory) {
        const parsed = JSON.parse(savedHistory);
        if (Array.isArray(parsed)) {
          setRecentSearches(parsed.filter((s): s is string => typeof s === "string").slice(0, 8));
        }
      }
    } catch {}
  }, []);

  const addRecentSearch = (rawTerm: string) => {
    const clean = rawTerm.trim();
    if (clean.length < 2) return;
    setRecentSearches((prev) => {
      const next = [clean, ...prev.filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(
        0,
        8
      );
      try {
        localStorage.setItem("pg-portfolio-recent-searches", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    try {
      localStorage.removeItem("pg-portfolio-recent-searches");
    } catch {}
  };

  const toggleTheme = (e?: React.MouseEvent | { clientX?: number; clientY?: number }) => {
    const next: MonoTheme = theme === "dark" ? "light" : "dark";
    const applyTheme = () => {
      try {
        localStorage.setItem("pg-portfolio-theme", next);
      } catch {}
      document.documentElement.classList.toggle("light-theme", next === "light");
      flushSync(() => {
        setTheme(next);
      });
    };

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (typeof docWithVT.startViewTransition === "function" && !prefersReducedMotion) {
      // Expand radial theme wave from exact click coordinates (or top-right fallback)
      const x =
        typeof e?.clientX === "number" && e.clientX > 0 ? e.clientX : window.innerWidth - 36;
      const y = typeof e?.clientY === "number" && e.clientY > 0 ? e.clientY : 36;
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = docWithVT.startViewTransition(() => {
        applyTheme();
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxRadius}px at ${x}px ${y}px)`],
            },
            {
              duration: 520,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => {});
      return;
    }

    // Graceful crossfade fallback for browsers without View Transitions API
    document.documentElement.classList.add("theme-transitioning");
    applyTheme();
    window.setTimeout(() => {
      document.documentElement.classList.remove("theme-transitioning");
    }, 420);
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem("pg-portfolio-theme");
      if (saved === "light" || saved === "dark") {
        setTheme(saved);
      }
    } catch {}
  }, []);

  const toggleParticles = () => {
    setParticlesEnabled((prev) => !prev);
  };

  useEffect(() => {
    document.documentElement.classList.toggle("light-theme", theme === "light");
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((open) => !open);
      }
      if (e.key === "Escape") {
        setCommandOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Lock background page scroll while Search / Command Palette is open (fixes mobile scroll leak)
  useEffect(() => {
    if (!commandOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [commandOpen]);

  function navigate(path: string) {
    setCommandOpen(false);
    if (path === "/" && pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (path.startsWith("/#") && pathname === "/") {
      const targetId = path.slice(2);
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    router.push(path);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.links.email}`;
    }
  }

  return (
    <StudioUIContext.Provider
      value={{
        commandOpen,
        setCommandOpen,
        mobileDrawerOpen,
        setMobileDrawerOpen,
        mobileSearchOpen,
        setMobileSearchOpen,
        mobileSearchQuery,
        setMobileSearchQuery,
        recentSearches,
        addRecentSearch,
        clearRecentSearches,
        particlesEnabled,
        toggleParticles,
        theme,
        toggleTheme,
      }}
    >
      {children}

      {commandOpen && (
        <div
          className={
            theme === "light"
              ? "fixed inset-0 z-50 flex items-stretch justify-center bg-zinc-900/25 p-3 backdrop-blur-md sm:items-start sm:px-4 sm:pt-[10vh]"
              : "fixed inset-0 z-50 flex items-stretch justify-center bg-black/65 p-3 backdrop-blur-md sm:items-start sm:px-4 sm:pt-[10vh]"
          }
          onClick={() => setCommandOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass-bright flex h-[calc(100dvh-1.5rem)] w-full flex-col overflow-hidden rounded-2xl sm:h-auto sm:max-h-[78vh] sm:max-w-xl"
          >
            <Command label="Portfolio Command Palette" className="flex h-full flex-col">
              <div className="flex shrink-0 items-center gap-2.5 border-b border-[var(--border-glass)] px-4 py-3.5">
                <Search className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" />
                <Command.Input
                  autoFocus
                  placeholder="Jump to project, switch theme, or toggle particles..."
                  className="w-full bg-transparent text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-subtle)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setCommandOpen(false)}
                  aria-label="Close search"
                  className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center bg-transparent text-[var(--fg-muted)] transition hover:text-[var(--fg-primary)] active:scale-90"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <Command.List className="flex-1 overflow-y-auto p-2.5 sm:max-h-[62vh]">
                <Command.Empty className="py-8 text-center font-mono text-xs text-[var(--fg-subtle)]">
                  No matching commands.
                </Command.Empty>

                <Command.Group
                  heading="Navigation"
                  className="px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--fg-subtle)]"
                >
                  <CommandItem onSelect={() => navigate("/")}>
                    <Home className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" />
                    Overview &amp; Manifesto
                  </CommandItem>
                  <CommandItem onSelect={() => navigate("/#projects")}>
                    <Layers className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" />
                    Projects Deck
                  </CommandItem>
                  <CommandItem onSelect={() => navigate("/#lab")}>
                    <FlaskConical className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" />
                    AI &amp; Automation Lab
                  </CommandItem>
                  <CommandItem onSelect={() => navigate("/#stack")}>
                    <Cpu className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" />
                    Capabilities &amp; Stack
                  </CommandItem>
                  <CommandItem onSelect={() => navigate("/#journey")}>
                    <Briefcase className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" />
                    Experience &amp; Education
                  </CommandItem>
                  <CommandItem onSelect={() => navigate("/#contact")}>
                    <Mail className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" />
                    Contact &amp; Email
                  </CommandItem>
                  <CommandItem onSelect={() => navigate("/resume")}>
                    <FileText className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" />
                    View Resume
                  </CommandItem>
                </Command.Group>

                <Command.Group
                  heading="Projects"
                  className="mt-2 px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--fg-subtle)]"
                >
                  {PROJECTS.map((project) => (
                    <CommandItem
                      key={project.slug}
                      onSelect={() => navigate(`/work/${project.slug}`)}
                    >
                      <Layers className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" />
                      <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
                        <span className="truncate">{project.title}</span>
                        <span className="truncate font-mono text-[10.5px] text-[var(--fg-subtle)]">
                          {project.category}
                        </span>
                      </div>
                    </CommandItem>
                  ))}
                </Command.Group>

                <Command.Group
                  heading="Appearance"
                  className="mt-2 px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--fg-subtle)]"
                >
                  <CommandItem
                    onSelect={() => {
                      toggleTheme();
                      setCommandOpen(false);
                    }}
                  >
                    {theme === "dark" ? (
                      <Sun className="h-4 w-4 text-[var(--fg-primary)]" />
                    ) : (
                      <Moon className="h-4 w-4 text-[var(--fg-primary)]" />
                    )}
                    Switch to {theme === "dark" ? "White / Light" : "Black / Dark"} Mode
                  </CommandItem>
                  <CommandItem
                    onSelect={() => {
                      toggleParticles();
                      setCommandOpen(false);
                    }}
                  >
                    <Sparkles className="h-4 w-4 text-[var(--fg-primary)]" />
                    {particlesEnabled ? "Turn Particles OFF" : "Turn Particles ON"}
                  </CommandItem>
                </Command.Group>

                <Command.Group
                  heading="Quick Actions"
                  className="mt-2 px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--fg-subtle)]"
                >
                  <CommandItem onSelect={copyEmail}>
                    {copied ? (
                      <Check className="h-4 w-4 text-[var(--fg-primary)]" />
                    ) : (
                      <Copy className="h-4 w-4 text-[var(--fg-muted)]" />
                    )}
                    {copied ? "Email Copied!" : `Copy Email (${PROFILE.links.email})`}
                  </CommandItem>
                  <CommandItem
                    onSelect={() => {
                      const a = document.createElement("a");
                      a.href = PROFILE.links.cvPath;
                      a.download = "Pingaksh_Gaur_CV.pdf";
                      a.click();
                      setCommandOpen(false);
                    }}
                  >
                    <Download className="h-4 w-4 text-[var(--fg-muted)]" />
                    Download CV (PDF)
                  </CommandItem>
                  <CommandItem
                    onSelect={() => {
                      window.open(PROFILE.links.github, "_blank", "noopener,noreferrer");
                      setCommandOpen(false);
                    }}
                  >
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded border border-white/25 bg-[#0d1117]">
                      <GitHubMark className="h-3 w-3" />
                    </span>
                    Open GitHub Profile
                  </CommandItem>
                  <CommandItem
                    onSelect={() => {
                      window.open(PROFILE.links.linkedin, "_blank", "noopener,noreferrer");
                      setCommandOpen(false);
                    }}
                  >
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#0A66C2]">
                      <LinkedInMark className="h-3 w-3" />
                    </span>
                    Open LinkedIn Profile
                  </CommandItem>
                </Command.Group>
              </Command.List>
            </Command>
          </div>
        </div>
      )}
    </StudioUIContext.Provider>
  );
}

function CommandItem({
  children,
  onSelect,
}: {
  children: React.ReactNode;
  onSelect: () => void;
}) {
  return (
    <Command.Item
      onSelect={onSelect}
      className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[var(--fg-secondary)] transition aria-selected:bg-[var(--surface-inset-strong)] aria-selected:text-[var(--fg-primary)]"
    >
      {children}
    </Command.Item>
  );
}
