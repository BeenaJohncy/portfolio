import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ExternalLink, Github, Sparkles } from "lucide-react";

import portfolioChatbot from "../assets/Projects/portfolio-chatbot.webp";

const featured = [
  {
    tag: "AI MONITORING · LIVE DASHBOARD",
    status: "",
    title: "SPML Attendance & Anomaly Monitoring",
    description:
      "Real-time dashboard that receives AI detections over APIs and WebSockets and shows attendance, a live headcount, and safety alerts.",
    role: "Full backend architecture, APIs, real-time data flow and authentication; took over the React frontend after it was first built by a teammate",
    impact:
      "Flags unauthorized entry, visitors, and fire/smoke events as they happen and sends email alerts.",
    highlights: [
      "Receives AI detection data through REST APIs and pushes it to the dashboard over WebSockets",
      "Detects unauthorized persons, visitors, and fire/smoke, with a live people count",
      "Multi-factor authentication and email alerts for critical events",
    ],
    tech: ["FastAPI", "React", "Vite", "WebSocket", "MFA", "Email Alerts"],
    image: "",
    live: "",
    source: "",
  },
  {
    tag: "BACKEND · API LAYER",
    status: "",
    title: "AI Data Transfer API Platform",
    description:
      "Secure API layer that carries AI detection results and images from processing systems to databases and client applications.",
    role: "API developer: designed and built the transfer APIs",
    impact:
      "Detection output and images reach databases and dashboards over authenticated, encrypted channels.",
    highlights: [
      "Secure REST APIs between AI services and client applications",
      "Encrypted image transfer",
      "Redis caching and queue-based processing for transfer efficiency",
      "Dockerized for deployment",
    ],
    tech: ["Python", "Flask", "MySQL", "Redis", "Docker", "REST APIs"],
    image: "",
    live: "",
    source: "",
  },
  {
    tag: "FULL-STACK WEB APP",
    status: "",
    title: "Learning Management System",
    description:
      "LMS with separate Admin, College, Trainer, and Student modules.",
    role: "Built the entire backend: REST APIs and database architecture",
    impact:
      "Role-based access control makes sure each user only sees what their module allows.",
    highlights: [
      "Four role-based modules with separate permissions",
      "Secure REST APIs between the React frontend and Node.js backend",
    ],
    tech: ["React.js", "Node.js", "MySQL"],
    image: "",
    live: "",
    source: "",
  },
  {
    tag: "LLM INTEGRATION · PORTFOLIO CHATBOT",
    status: "",
    title: "AI-Powered Portfolio Assistant",
    role: "Built the Gemini API integration and Flask backend, and the React chat interface",
    impact:
      "Recruiters get answers about my projects and stack without reading every section.",
    description:
      "The chatbot on this site. It answers recruiter questions from a structured Markdown knowledge base.",
    highlights: [
      "Loads only the relevant Markdown files per question, cutting token usage",
      "Prompt rules keep answers within my real experience",
      "API key stays on the backend, never in the browser",
    ],
    tech: ["Gemini API", "Flask", "React", "Markdown KB"],
    image: portfolioChatbot,
    live: "",
    source: "",
  },
];

const compact = [
  {
    title: "KH Attendance Dashboard",
    note: "Solo project",
    text: "Processes the Excel attendance data saved by the AI system and displays it in a clean dashboard.",
    tech: ["Python", "Flask", "HTML", "CSS", "Bootstrap"],
  },
  {
    title: "Robot Operations Control Dashboard",
    text: "Dashboard for starting and stopping robots, mapping, navigation, and emergency alerts.",
    tech: ["React.js", "Flask"],
  },
];

/*
 * The stacking (sticky) effect only works when a card fits inside the viewport,
 * which is the case from the `lg` breakpoint up. On phones and tablets the cards
 * are taller than the screen, so they simply stack in normal flow and every part
 * of each card stays reachable.
 */
const STACK_QUERY = "(min-width: 1024px)";
const subscribeStack = (cb) => {
  const mq = window.matchMedia(STACK_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getStack = () => window.matchMedia(STACK_QUERY).matches;
const getStackServer = () => false;

function ProjectCard({ project, index }) {
  const wrapRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const stacked = useSyncExternalStore(subscribeStack, getStack, getStackServer);

  // rem-based so the offset stays below the navbar when the root font size scales up
  const STICKY_TOP = `${(96 + index * 12) / 16}rem`;

  useEffect(() => {
    if (!stacked) return;
    const onScroll = () => {
      const el = wrapRef.current;
      if (!el) return;
      const next = el.nextElementSibling;
      if (!next) return setProgress(0);
      const top = parseFloat(getComputedStyle(el).top) || 0;
      const nextTop = next.getBoundingClientRect().top;
      const range = window.innerHeight * 0.8;
      const p = 1 - Math.min(Math.max((nextTop - top) / range, 0), 1);
      setProgress(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [stacked]);

  return (
    <div
      ref={wrapRef}
      className="static mb-6 sm:mb-8 lg:sticky lg:mb-[14vh]"
      style={{ top: STICKY_TOP, zIndex: index + 1 }}
    >
      <article
        style={{
          "--top": STICKY_TOP,
          ...(stacked && {
            transform: `scale(${1 - progress * 0.05})`,
            filter: `brightness(${1 - progress * 0.35})`,
          }),
        }}
        className="origin-top overflow-hidden rounded-3xl border border-teal-500/20
             bg-[#07161d] shadow-[0_0_60px_-20px_rgba(45,212,191,0.35)]
             lg:will-change-transform
             lg:min-h-[min(540px,calc(100svh-var(--top)-24px))]"
      >
        <div className="grid grid-cols-1 lg:max-h-[calc(100svh-var(--top)-24px)] lg:grid-cols-2">
          {/* Left: details — every size is in em, so it all scales with one font-size */}
          <div className="project-body flex min-h-0 flex-col gap-6 p-5 sm:p-7 lg:gap-[1.7em] lg:overflow-y-auto lg:p-[2.2em]">
            {/* Group 1: intro */}
            <div className="flex flex-col gap-[0.7em]">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[0.8em] tracking-widest text-teal-400">
                  {project.tag}
                </span>
                {project.status && (
                  <span className="flex items-center gap-1.5 rounded-full border border-teal-500/30 px-[0.8em] py-[0.15em] font-mono text-[0.8em] text-teal-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                    {project.status}
                  </span>
                )}
              </div>

              <h3 className="text-2xl font-bold leading-[1.1] text-white sm:text-3xl lg:text-[2.7em]">
                {project.title}
              </h3>

              <p className="text-slate-400 lg:text-[1.1em] lg:leading-[1.5]">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-[0.5em]">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-teal-500/25 bg-teal-500/10 px-[0.9em] py-[0.25em] font-mono text-[0.8em] text-teal-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Group 2: details */}
            <div className="flex flex-col gap-[1.2em]">
              <dl className="space-y-[0.6em] border-l border-teal-500/20 pl-[1.1em] lg:text-[0.98em]">
                <div className="grid grid-cols-[5.2em_1fr] gap-[0.8em]">
                  <dt className="font-mono text-[0.75em] tracking-widest text-slate-500">ROLE</dt>
                  <dd className="text-slate-200">{project.role}</dd>
                </div>
                <div className="grid grid-cols-[5.2em_1fr] gap-[0.8em]">
                  <dt className="font-mono text-[0.75em] tracking-widest text-slate-500">IMPACT</dt>
                  <dd className="text-slate-400">{project.impact}</dd>
                </div>
              </dl>

              {project.highlights && (
                <div>
                  <p className="mb-[0.6em] font-mono text-[0.75em] tracking-widest text-slate-500">
                    WHAT I BUILT
                  </p>
                  <ul className="space-y-[0.55em] text-slate-300 lg:text-[0.98em]">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex gap-[0.7em]">
                        <span className="mt-[0.6em] h-[0.3em] w-[0.3em] shrink-0 rounded-full bg-teal-400" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Group 3: tech + links */}
            <div className="flex flex-col gap-[1.2em]">

              {(project.live || project.source) && (
                <div className="flex gap-[0.9em] text-[0.95em]">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-[0.5em] rounded-full bg-teal-400 px-[1.5em] py-[0.65em] font-semibold text-slate-900 hover:bg-teal-300"
                    >
                      <ExternalLink size="1.1em" /> Live demo
                    </a>
                  )}
                  {project.source && (
                    <a
                      href={project.source}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-[0.5em] rounded-full border border-slate-600 px-[1.5em] py-[0.65em] font-semibold text-white hover:bg-white/5"
                    >
                      <Github size="1.1em" /> Source
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right: screenshot */}
          <div className="min-h-0 border-t border-teal-500/10 bg-[#050f14] p-4 lg:border-l lg:border-t-0 lg:p-5">
            <div className="min-h-[220px] overflow-hidden rounded-2xl bg-[#0b1f28] sm:min-h-[280px] lg:h-full lg:min-h-[220px]">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className={`h-auto w-full lg:h-full ${project.fit === "contain" ? "object-contain" : "object-cover"
                    }`}
                  style={{ objectPosition: project.position || "top" }}
                  loading="lazy"
                />
              ) : (
                <div className="flex h-full min-h-[inherit] items-center justify-center px-4 text-center font-mono text-xs tracking-widest text-slate-600">
                  SCREENSHOT COMING SOON
                </div>
              )}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

function MoreProjects() {
  return (
    <div className="mt-8">
      <div className="mb-6 flex items-center gap-4">
        <span className="font-mono text-sm tracking-[0.25em] text-teal-300">
          MORE PROJECTS
        </span>
        <span className="h-px flex-1 bg-teal-500/20" />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {compact.map((p) => (
          <div
            key={p.title}
            className="rounded-2xl border border-teal-500/20 bg-[#07161d] p-6"
          >
            <h4 className="text-xl font-semibold text-white">{p.title}</h4>
            {p.note && <p className="mt-1 font-mono text-xs text-teal-400">{p.note}</p>}
            <p className="mt-2 text-sm text-slate-400">{p.text}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-teal-500/25 bg-teal-500/10 px-2.5 py-1 font-mono text-xs text-teal-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Work() {
  return (
    <section id="projects" className="relative px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-center gap-4">
          <span className="font-mono text-sm tracking-[0.25em] text-teal-300">
            BUILT AND SHIPPED
          </span>
          <span className="h-px flex-1 bg-teal-500/20" />
        </div>

        {/* IMPORTANT: no overflow-hidden on this wrapper or any parent, or sticky breaks */}
        <div className="pb-[10vh]">
          {featured.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
        <MoreProjects />
      </div>
    </section>
  );
}