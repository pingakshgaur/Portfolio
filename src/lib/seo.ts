import { PROFILE, PROJECTS, type ProjectItem } from "@/data/profile";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://pingakshgaur.vercel.app"
).replace(/\/+$/, "");

export const SITE_TITLE = `${PROFILE.name} | Portfolio`;

export const SITE_DESCRIPTION =
  "Portfolio of Pingaksh Gaur — Data Science undergrad in Bengaluru building production AI & software.";

export const SITE_KEYWORDS = [
  "Pingaksh Gaur",
  "Pingaksh Gaur portfolio",
  "Pingaksh Gaur resume",
  "AI Systems Developer",
  "Software Developer Bengaluru",
  "Data Science Presidency University Bengaluru",
  "TatvaX Platform",
  "Virpn",
  "Virpn Onion VPN",
  "Tor VPN",
  "SCAI Desktop Assistant",
  "Agentic AI",
  "Python Developer",
  "React Next.js TypeScript",
  "FastAPI Django Flask",
  "Elecbits AzooX Technologies",
  "Smart India Hackathon SIH 25",
];

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export function buildRootJsonLd() {
  const skills = Array.from(
    new Set(PROFILE.capabilities.flatMap((cap) => cap.skills))
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: PROFILE.name,
        alternateName: "Pingaksh Gaur Portfolio",
        description: SITE_DESCRIPTION,
        inLanguage: "en-IN",
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: PROFILE.name,
        alternateName: PROFILE.handle,
        url: SITE_URL,
        image: `${SITE_URL}${PROFILE.photo.src}`,
        email: `mailto:${PROFILE.links.email}`,
        jobTitle: "AI Systems & Software Developer",
        description: SITE_DESCRIPTION,
        knowsAbout: skills,
        knowsLanguage: ["English", "Hindi"],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Presidency University, Bengaluru",
        },
        worksFor: {
          "@type": "Organization",
          name: "Elecbits | AzooX Technologies Pvt. Ltd.",
        },
        sameAs: [PROFILE.links.github, PROFILE.links.linkedin],
      },
    ],
  };
}

export function buildHomeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: "en-IN",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#projects`,
        name: "Featured Projects by Pingaksh Gaur",
        itemListElement: PROJECTS.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${SITE_URL}/work/${project.slug}`,
          name: project.title,
          description: project.summary,
        })),
      },
    ],
  };
}

export function buildResumeJsonLd() {
  const resumeUrl = `${SITE_URL}/resume`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${resumeUrl}#page`,
        url: resumeUrl,
        name: `Resume — ${PROFILE.name}`,
        description: PROFILE.resumeCopy.summary,
        inLanguage: "en-IN",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Resume",
            item: resumeUrl,
          },
        ],
      },
    ],
  };
}

export function buildProjectJsonLd(project: ProjectItem) {
  const projectUrl = `${SITE_URL}/work/${project.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${projectUrl}#software`,
        name: project.title,
        headline: project.subtitle,
        description: project.summary,
        url: project.liveUrl || projectUrl,
        mainEntityOfPage: projectUrl,
        applicationCategory:
          project.slug === "tatvax"
            ? "EducationalApplication"
            : project.slug === "virpn"
              ? "SecurityApplication"
              : "UtilitiesApplication",
        operatingSystem:
          project.slug === "tatvax"
            ? "Web, Android, iOS, Desktop"
            : project.slug === "virpn"
              ? "Windows, Android"
              : "Windows",
        programmingLanguage: project.stack,
        codeRepository: project.githubUrl,
        author: { "@id": PERSON_ID },
        creator: { "@id": PERSON_ID },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${SITE_URL}/#projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: projectUrl,
          },
        ],
      },
    ],
  };
}
