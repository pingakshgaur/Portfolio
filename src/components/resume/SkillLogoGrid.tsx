"use client";

import React, { useEffect, useRef, useState } from "react";
import { useStudioUI } from "@/components/navigation/StudioProvider";
import { GitHubMark } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/utils";

interface SkillBadgeItem {
  name: string;
  src?: string;
  invertInDark?: boolean;
  custom?: "github" | "antigravity" | "openai" | "gemini";
}

interface SkillCategoryGroup {
  label: string;
  items: SkillBadgeItem[];
}

const SKILL_GROUPS: SkillCategoryGroup[] = [
  {
    label: "Programming & DB",
    items: [
      {
        name: "Python",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
      },
      {
        name: "C",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg",
      },
      {
        name: "Java",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
      },
      {
        name: "MySQL",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
      },
      {
        name: "PostgreSQL",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
      },
    ],
  },
  {
    label: "Full Stack",
    items: [
      {
        name: "ReactJS",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      },
      {
        name: "Next.js",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
        invertInDark: true,
      },
      {
        name: "FastAPI",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
      },
      {
        name: "Django",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg",
        invertInDark: true,
      },
      {
        name: "Flask",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg",
        invertInDark: true,
      },
    ],
  },
  {
    label: "Data & Automation",
    items: [
      {
        name: "Pandas",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg",
      },
      {
        name: "NumPy",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg",
      },
      {
        name: "Matplotlib",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/matplotlib/matplotlib-original.svg",
      },
      {
        name: "Jupyter",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jupyter/jupyter-original.svg",
      },
      {
        name: "Anaconda",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/anaconda/anaconda-original.svg",
      },
    ],
  },
  {
    label: "AI-Assisted & DevOps",
    items: [
      { name: "Antigravity", custom: "antigravity" },
      { name: "Gemini", custom: "gemini" },
      { name: "Claude", src: "https://cdn.simpleicons.org/claude/D97757" },
      { name: "Codex / OpenAI", custom: "openai" },
      { name: "Perplexity", src: "https://cdn.simpleicons.org/perplexity/20B2AA" },
      {
        name: "Git",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
      },
      { name: "GitHub", custom: "github" },
      {
        name: "Docker",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
      },
    ],
  },
];

function SkillTile({
  item,
  isActive,
  align = "center",
  onToggle,
}: {
  item: SkillBadgeItem;
  isActive: boolean;
  align?: "left" | "center" | "right";
  onToggle: () => void;
}) {
  const { theme } = useStudioUI();
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      title={item.name}
      aria-label={item.name}
      aria-pressed={isActive}
      style={{ backgroundColor: "var(--lab-tile-bg)" }}
      className={cn(
        "group relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border transition duration-200 hover:-translate-y-0.5 hover:border-[var(--border-glass-strong)] focus:outline-none",
        isActive
          ? "z-30 -translate-y-0.5 border-[var(--fg-primary)] shadow-md"
          : "border-[var(--border-glass)]"
      )}
    >
      {item.custom === "github" ? (
        <GitHubMark
          className={cn("h-5 w-5", theme === "light" ? "fill-[#09090b]" : "fill-white")}
        />
      ) : item.custom === "antigravity" ? (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M12 3L4.5 20h3.1l1.7-4h5.4l1.7 4h3.1L12 3zm-1.5 10.2L12 9.4l1.5 3.8h-3z"
            fill="currentColor"
            className="text-[var(--fg-primary)]"
          />
        </svg>
      ) : item.custom === "gemini" ? (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
          <defs>
            <linearGradient id="geminiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1C7EFF" />
              <stop offset="50%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            fill="url(#geminiGrad)"
            d="M12 2C12.3 7.5 16.5 11.7 22 12C16.5 12.3 12.3 16.5 12 22C11.7 16.5 7.5 12.3 2 12C7.5 11.7 11.7 7.5 12 2Z"
          />
        </svg>
      ) : item.custom === "openai" ? (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={cn("h-5 w-5", theme === "light" ? "fill-[#09090b]" : "fill-white")}
        >
          <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
        </svg>
      ) : !failed && item.src ? (
        <img
          src={item.src}
          alt={item.name}
          onError={() => setFailed(true)}
          className={cn(
            "h-5 w-5 object-contain transition",
            item.invertInDark && theme === "dark" && "invert brightness-200"
          )}
        />
      ) : (
        <span className="font-mono text-[10px] font-bold text-[var(--fg-primary)]">
          {item.name.slice(0, 2).toUpperCase()}
        </span>
      )}

      {/* Hover & Click/Tap Pop-up Name Pill (edge-safe on narrow mobile screens) */}
      <span
        className={cn(
          "pointer-events-none absolute -top-9 z-40 whitespace-nowrap rounded-lg border border-[var(--border-glass-strong)] bg-[var(--accent-solid-bg)] px-2.5 py-1 font-mono text-[10.5px] font-semibold text-[var(--accent-solid-fg)] shadow-lg transition-all duration-150",
          align === "left"
            ? "left-0"
            : align === "right"
              ? "right-0"
              : "left-1/2 -translate-x-1/2",
          isActive
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-1 scale-95 opacity-0 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100"
        )}
      >
        {item.name}
      </span>
    </button>
  );
}

export function SkillLogoGrid() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!activeSkill) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (gridRef.current && !gridRef.current.contains(e.target as Node)) {
        setActiveSkill(null);
      }
    };
    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, [activeSkill]);

  return (
    <div ref={gridRef} className="mt-3 space-y-3.5">
      {SKILL_GROUPS.map((group) => (
        <div key={group.label}>
          <p className="mb-2 font-mono text-[10.5px] font-medium text-[var(--fg-muted)]">
            {group.label}
          </p>
          <div className="flex flex-wrap gap-2">
            {group.items.map((item, idx) => (
              <SkillTile
                key={item.name}
                item={item}
                isActive={activeSkill === item.name}
                align={
                  idx === 0
                    ? "left"
                    : idx === group.items.length - 1
                      ? "right"
                      : "center"
                }
                onToggle={() =>
                  setActiveSkill((prev) => (prev === item.name ? null : item.name))
                }
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
