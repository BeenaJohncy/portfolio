import React from "react";
import {
  Award,
  DownloadIcon,
  MapPinIcon,
  SparklesIcon,
  TrendingUpIcon,
} from "lucide-react";
import logo from "../assets/logo.webp";

// Optional: pass onAsk={(prompt) => openChat(prompt)} to wire the chips to Bleez
const STATS = [
  {
    value: "LMS",
    label: "Backend, end to end",
    text: "Designed the full backend of a Learning Management System with Admin, College, Trainer and Student modules: REST APIs, database architecture and role-based access.",
    prompt: "Tell me about the Learning Management System project",
  },
  {
    value: "AI",
    label: "Data exchange APIs",
    text: "Built the secure APIs and Redis-backed queues that move AI detection results and images between processing systems and client applications.",
    prompt: "Tell me about the AI Data Transfer API Platform",
  },
  {
    value: "SPML",
    label: "Backend, then frontend",
    text: "Architected the backend of a real-time attendance and anomaly dashboard, and later took over its React frontend as well.",
    prompt: "Tell me about the SPML dashboard",
  },
  {
    value: "SQL",
    label: "Performance",
    text: "Query optimization, indexing and Redis caching to keep APIs fast, with JWT authentication on the endpoints.",
    prompt: "How does Beena improve application performance?",
  },
];

const About = ({ onAsk }) => {
  return (
    <section id="about" className="relative overflow-x-clip bg-[#020817] text-white py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute top-40 left-0 w-[500px] h-[500px] rounded-full bg-teal-500/5 blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10 xl:grid-cols-[420px_minmax(0,1fr)]">
          {/* LEFT: sticky profile card */}
          <div className="lg:sticky lg:top-28 self-start">
            <div className="rounded-3xl border border-teal-900/40 bg-[#0B1220] p-6 sm:p-8">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-500/30 bg-teal-950/30 text-teal-400 font-mono text-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                Profile
              </span>

              <h2 className="mt-8 text-4xl font-bold leading-[1.05] sm:mt-10">
                About
                {/* <span className="block text-teal-400">Beena</span> */}
              </h2>

              <p className="mt-6 text-base sm:text-lg text-gray-400 leading-relaxed">
                I build web applications that stay fast and dependable after
                launch: clean APIs, tuned databases and interfaces people
                enjoy using.
              </p>

              <dl className="mt-8 pt-8 border-t border-gray-800 space-y-6">
                <div className="grid grid-cols-[64px_1fr] gap-4 items-start">
                  <dt className="font-mono text-[11px] text-gray-500 uppercase tracking-widest pt-1">
                    Role
                  </dt>
                  <dd>
                    <p className="font-semibold text-lg">
                      Senior Full-Stack Developer
                    </p>
                    <p className="text-sm text-gray-400">
                      MiBOT Ventures · Dec 2025 - present
                    </p>
                  </dd>
                </div>
                <div className="grid grid-cols-[64px_1fr] gap-4 items-center">
                  <dt className="font-mono text-[11px] text-gray-500 uppercase tracking-widest">
                    Based
                  </dt>
                  <dd className="flex items-center gap-2 text-gray-300">
                    <MapPinIcon size={16} className="text-teal-400" />
                    Chennai, Tamil Nadu, India
                  </dd>
                </div>
              </dl>

              <div className="mt-8 pt-6 border-t border-gray-800 flex flex-wrap items-center justify-between gap-4">
                <span className="flex items-center gap-2 text-sm text-gray-400">
                  <span className="w-2 h-2 rounded-full bg-teal-400" />
                  Open to new roles
                </span>
                <a href="/Beena-Resume.pdf" download className="flex items-center gap-2 bg-teal-400 text-black font-semibold px-5 py-2.5 rounded-full hover:bg-teal-300 transition-colors">
                  <DownloadIcon size={16} /> Resume
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="min-w-0 space-y-6 sm:space-y-8">
            {/* Intro with logo */}
            <div className="flex items-start gap-6">
              <div className="hidden sm:flex w-14 h-14 shrink-0 rounded-2xl bg-teal-500/10 border border-teal-900/60 items-center justify-center">
                <img src={logo} alt="" className="w-10 h-10 object-contain" />
              </div>
              <p className="text-gray-300 text-base sm:text-lg leading-7" >
                I work mostly on the backend: REST APIs in Flask, FastAPI and Node.js,
                database design, indexing and Redis caching. I started at
                Phantom Digital Effects fixing Python production tools, and
                at MiBOT I now build the services behind AI, learning and
                robotics products, plus the React dashboards that use them.
              </p>
            </div>

            {/* Career highlight */}
            <div className="rounded-3xl border border-teal-900/40 bg-[#0B1220] p-6 sm:p-8">
              <div className="flex flex-col items-start gap-4 sm:flex-row">
                <div className="w-14 h-14 shrink-0 rounded-2xl border border-teal-500/30 bg-teal-500/10 flex items-center justify-center">
                  <TrendingUpIcon className="text-teal-400" size={26} />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[4px] text-teal-400">
                    Growth
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-bold mt-2">
                    Senior Full-Stack Developer at MiBOT
                  </h3>
                  <p className="text-gray-400 mt-4 text-base sm:text-lg leading-7 sm:leading-8">
                    Joined MiBOT Ventures as a Full-Stack Developer in April
                    2025 and became Senior Full-Stack Developer in December
                    2025. I also mentor the full-stack interns, introducing
                    them to our projects and giving them small tasks from the
                    codebase.
                  </p>
                </div>
              </div>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="rounded-3xl bg-[#0B1220] border border-teal-900/30 p-6 sm:p-8 flex flex-col"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-bold">{s.value}</span>
                    <span className="font-mono text-xs uppercase tracking-wider text-teal-400">
                      {s.label}
                    </span>
                  </div>
                  <p className="text-gray-400 leading-7 sm:leading-8 mt-4 grow">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;