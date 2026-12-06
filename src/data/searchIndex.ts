import { LAB_ITEMS, PROFILE, PROJECTS } from "@/data/profile";

export interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  category: "Overview" | "Projects" | "Architecture" | "AI Lab" | "Skills" | "Experience" | "Education" | "Resume" | "Contact";
  keywords: string;
  href?: string;
  sectionId?: "manifesto" | "projects" | "lab" | "stack" | "journey" | "education" | "contact";
  projectSlug?: string;
}

const ALL_SKILLS_LIST = [
  { name: "Agentic AI", group: "AI & Agents" },
  { name: "Vibe Coding", group: "AI & Agents" },
  { name: "Antigravity", group: "AI & Agents" },
  { name: "Gemini", group: "AI & Agents" },
  { name: "Claude", group: "AI & Agents" },
  { name: "Codex / OpenAI", group: "AI & Agents" },
  { name: "Perplexity", group: "AI & Agents" },
  { name: "Emergent", group: "AI & Agents" },
  { name: "ReactJS", group: "Full-Stack" },
  { name: "Next.js", group: "Full-Stack" },
  { name: "TypeScript", group: "Full-Stack" },
  { name: "FastAPI", group: "Full-Stack" },
  { name: "Django", group: "Full-Stack" },
  { name: "Flask", group: "Full-Stack" },
  { name: "Tailwind CSS", group: "Full-Stack" },
  { name: "Python", group: "Data & DevOps" },
  { name: "Java", group: "Data & DevOps" },
  { name: "C", group: "Data & DevOps" },
  { name: "PostgreSQL", group: "Data & DevOps" },
  { name: "MySQL", group: "Data & DevOps" },
  { name: "Docker", group: "Data & DevOps" },
  { name: "Pandas & NumPy", group: "Data & DevOps" },
  { name: "Jupyter", group: "Data & DevOps" },
  { name: "Anaconda", group: "Data & DevOps" },
  { name: "Git & GitHub", group: "Data & DevOps" },
];

export function buildSiteSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [
    // Overview & Manifesto
    {
      id: "overview-who",
      title: "Who Am I",
      subtitle: PROFILE.intro.who,
      category: "Overview",
      sectionId: "manifesto",
      keywords: `who am i overview manifesto ${PROFILE.name} ${PROFILE.location} ${PROFILE.intro.who} think sharp build bold leave a mark wild ideas working software presidency university bca data science 2028`,
    },
    {
      id: "overview-build",
      title: "What I Build",
      subtitle: PROFILE.intro.what,
      category: "Overview",
      sectionId: "manifesto",
      keywords: `what i build ${PROFILE.intro.what} full-stack python react fastapi agentic automation`,
    },
    {
      id: "overview-aim",
      title: "Where I Aim",
      subtitle: PROFILE.intro.aim,
      category: "Overview",
      sectionId: "manifesto",
      keywords: `where i aim ${PROFILE.intro.aim} product intuition technical systems intelligent tools`,
    },

    // Projects + Deep Architecture / Trade-offs / Outcomes
    ...PROJECTS.flatMap<SearchEntry>((project) => [
      {
        id: `project-${project.slug}`,
        title: project.title,
        subtitle: project.subtitle,
        category: "Projects",
        href: `/work/${project.slug}`,
        sectionId: "projects",
        projectSlug: project.slug,
        keywords: [
          project.title,
          project.subtitle,
          project.category,
          project.role,
          project.timeframe,
          project.summary,
          project.resumeSummary ?? "",
          ...project.highlights,
          ...project.stack,
          ...project.metrics.map((m) => `${m.label} ${m.value}`),
          project.tldr.problem,
          project.tldr.solution,
          project.tldr.impact,
          ...project.outcomes,
        ].join(" "),
      },
      ...project.architecture.map<SearchEntry>((node) => ({
        id: `arch-${project.slug}-${node.id}`,
        title: `${project.title.split(" ")[0]} · ${node.label}`,
        subtitle: node.description,
        category: "Architecture",
        href: `/work/${project.slug}`,
        projectSlug: project.slug,
        keywords: `${project.title} ${node.label} ${node.description} ${node.tech} ${node.layer} architecture pipeline`,
      })),
      ...project.tradeoffs.map<SearchEntry>((t, idx) => ({
        id: `tradeoff-${project.slug}-${idx}`,
        title: `${project.title.split(" ")[0]} · ${t.title}`,
        subtitle: t.detail,
        category: "Architecture",
        href: `/work/${project.slug}`,
        projectSlug: project.slug,
        keywords: `${project.title} ${t.title} ${t.detail} design decision tradeoff`,
      })),
    ]),

    // AI & Automation Lab
    ...LAB_ITEMS.map<SearchEntry>((item) => ({
      id: `lab-${item.id}`,
      title: item.title,
      subtitle: item.summary,
      category: "AI Lab",
      sectionId: "lab",
      keywords: [
        item.title,
        item.tag,
        item.status,
        item.summary,
        item.backTitle,
        ...item.backDetails,
        ...item.tools,
      ].join(" "),
    })),

    // Skills
    ...ALL_SKILLS_LIST.map<SearchEntry>((skill) => ({
      id: `skill-${skill.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      title: skill.name,
      subtitle: `${skill.group} · Capabilities & Stack`,
      category: "Skills",
      sectionId: "stack",
      keywords: `${skill.name} ${skill.group} stack skill tool domain`,
    })),

    // Experience
    ...PROFILE.experience.map<SearchEntry>((exp) => ({
      id: `exp-${exp.company.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      title: `${exp.role} — ${exp.company}`,
      subtitle: `${exp.period} · ${exp.location}`,
      category: "Experience",
      sectionId: "journey",
      keywords: [
        exp.role,
        exp.company,
        exp.location,
        exp.period,
        ...exp.highlights,
        PROFILE.resumeCopy.experienceSummary,
        "internship work experience ats",
      ].join(" "),
    })),

    // Education
    ...PROFILE.education.map<SearchEntry>((edu, idx) => ({
      id: `edu-${idx}`,
      title: edu.degree,
      subtitle: `${edu.institution} (${edu.period})`,
      category: "Education",
      sectionId: "education",
      keywords: `${edu.degree} ${edu.institution} ${edu.period} education academic degree college school`,
    })),

    // Resume & Extra Curriculars
    {
      id: "resume-page",
      title: "Full Resume & CV PDF",
      subtitle: PROFILE.resumeCopy.subtitle,
      category: "Resume",
      href: "/resume",
      keywords: `resume cv pdf download ${PROFILE.resumeCopy.subtitle} ${PROFILE.resumeCopy.summary} ${PROFILE.resumeCopy.extraCurriculars} hackathon sih`,
    },

    // Contact & Socials
    {
      id: "contact-direct",
      title: `Email · ${PROFILE.links.email}`,
      subtitle: "Open to Work (After Dec 2026) · English & Hindi",
      category: "Contact",
      sectionId: "contact",
      keywords: `contact email hire hiring ${PROFILE.links.email} github linkedin open to work english hindi bengaluru status language`,
    },
  ];

  return entries;
}

export const SITE_SEARCH_INDEX: SearchEntry[] = buildSiteSearchIndex();

export function searchSiteEntries(rawQuery: string): SearchEntry[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);

  return SITE_SEARCH_INDEX.filter((entry) => {
    const haystack = `${entry.title} ${entry.subtitle} ${entry.category} ${entry.keywords}`.toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}
