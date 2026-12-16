import React, { useEffect, useRef, useState } from "react";
import { Briefcase, Calendar, MapPin, TrendingUp } from "lucide-react";

const experiences = [
  {
    role: "Senior Full-Stack Developer",
    company: "MiBOT Ventures India Pvt Ltd",
    location: "Chennai, Tamil Nadu",
    duration: "Dec 2025 - Present",
    tag: "Promoted",
    note: "Promoted from Full-Stack Developer",
    points: [
      "Own the backend of several AI data platforms, the LMS and robot-controller products, from API design to deployment, using Flask, FastAPI and Node.js.",
      "Handle AI detection data and images that arrive every second, using Redis caching and queue-based processing so the platforms stay responsive.",
      "Optimize slow SQL queries and add database indexes as data volume grows.",
      "Containerize services with Docker for deployment.",
      "Mentor 3 full-stack interns: walk them through the codebase and assign and review their tasks.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "MiBOT Ventures India Pvt Ltd",
    location: "Chennai, Tamil Nadu",
    duration: "Apr 2025 - Nov 2025",
    tag: "Joined",
    note: "Joined as Full-Stack Developer",
    points: [
      "Designed and built the LMS backend: APIs and database design for 5 user roles (Admin, College, Trainer, Student, Franchise) across 4 modules.",
      "Developed REST APIs for AI platforms and Robot Controller applications using Flask and Node.js.",
      "Built secure data exchange between AI processing systems and client applications.",
      "Integrated the APIs into React dashboards and web applications.",
    ],
  },
  {
    role: "Python Developer Trainee",
    company: "Phantom Digital Effects Ltd",
    location: "Chennai, Tamil Nadu",
    duration: "Jun 2024 - Mar 2025",
    tag: "Promoted",
    note: "Promoted from Python Developer Intern",
    points: [
      "Added new features to Python-based production tools.",
      "Debugged and fixed production issues, and tested fixes before release.",
      "Improved the reliability of the tools the team used every day.",
    ],
  },
  {
    role: "Python Developer Intern",
    company: "Phantom Digital Effects Ltd",
    location: "Chennai, Tamil Nadu",
    duration: "Jan 2024 - May 2024",
    tag: "Joined",
    note: "Joined as Python Developer Intern",
    points: [
      "Supported the team on Python-based production tools.",
      "Learned debugging and testing in a live production environment.",
    ],
  },
  {
    role: "Software Intern",
    company: "CRUD Operations Pvt Ltd",
    location: "Chennai, Tamil Nadu",
    duration: "Jun 2023 - Dec 2023",
    tag: "Started",
    note: "First role",
    points: [
      "Learning-focused internship covering web development fundamentals and how a software team works.",
    ],
  },
];

const Experience = ({ onAsk }) => {
  const trackRef = useRef(null);
  const dotRefs = useRef([]);
  const [fill, setFill] = useState(0); // px of line that is filled
  const [centers, setCenters] = useState([]); // circle centres, px from track top

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const track = trackRef.current;
      if (!track) return;
      const box = track.getBoundingClientRect();
      const anchor = window.innerHeight * 0.55; // line "head" sits here on screen

      setFill(Math.min(Math.max(anchor - box.top, 0), box.height));
      setCenters(
        dotRefs.current.map((el) => {
          if (!el) return Infinity;
          const r = el.getBoundingClientRect();
          return r.top + r.height / 2 - box.top;
        })
      );
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="experience" className="relative overflow-x-clip bg-[#020817] py-16 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[380px_minmax(0,1fr)] xl:gap-16">
        {/* LEFT: sticky card */}
        <div className="lg:sticky lg:top-28 h-fit">
          <div className="rounded-3xl border border-teal-900/40 bg-[#0B1220] p-6 sm:p-10">
            <span className="inline-block px-4 py-1.5 rounded-full border border-teal-500/30 bg-teal-950/30 text-teal-400 font-mono text-xs">
              Journey
            </span>

            <h2 className="text-4xl sm:text-5xl font-bold mt-6 sm:mt-8 text-white leading-[1.1]">
              Professional
              <span className="block text-teal-400">Experience</span>
            </h2>

            <p className="mt-6 sm:mt-8 text-gray-400 leading-7 sm:leading-8">
              I started by fixing and extending Python production tools, and now
              build and own backend systems for AI, learning and robotics
              products, with React on top.
            </p>

            <h3 className="mt-8 sm:mt-12 text-2xl font-semibold text-white">
              And a new <span className="text-teal-400">adventure</span> ahead.
            </h3>
          </div>
        </div>

        {/* RIGHT: timeline */}
        <div ref={trackRef} className="relative">
          {/* line track */}
          <div className="absolute left-[calc(1rem-1px)] sm:left-[calc(1.25rem-1px)] top-0 bottom-0 w-[2px] bg-gray-800" />
          {/* line fill (grows with scroll) */}
          <div
            className="absolute left-[calc(1rem-1px)] sm:left-[calc(1.25rem-1px)] top-0 w-[2px] bg-teal-400 shadow-[0_0_12px_rgba(45,212,191,0.8)]"
            style={{ height: fill }}
          />

          <div className="space-y-8 sm:space-y-12 lg:space-y-16">
            {experiences.map((exp, i) => {
              const c = centers[i] ?? Infinity;
              const ringOn = fill >= c - 20; // line touched the circle's top
              const dotOn = fill >= c; // line reached its centre

              return (
                <div key={i} className="relative pl-12 sm:pl-20">
                  {/* circle: ring first, then inner dot */}
                  <div
                    ref={(el) => {
                      dotRefs.current[i] = el;
                    }}
                    className={`absolute left-0 top-6 sm:top-8 w-8 h-8 sm:w-10 sm:h-10 rounded-full border-[3px] sm:border-4 bg-[#020817] z-10 flex items-center justify-center
                      transition-[border-color,box-shadow] duration-500 motion-reduce:transition-none
                      ${ringOn
                        ? "border-teal-400 shadow-[0_0_18px_rgba(45,212,191,0.55)]"
                        : "border-gray-700"
                      }`}
                  >
                    <span
                      className={`w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-teal-400 transition-transform duration-500 delay-150 motion-reduce:transition-none
                        ${dotOn ? "scale-100" : "scale-0"}`}
                    />
                  </div>

                  {/* card */}
                  <div className="rounded-3xl bg-[#0B1220] border border-teal-900/30 p-5 sm:p-8 md:p-10">
                    <div>
                      <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
                        {exp.role}
                      </h3>
                      <p className="text-teal-400 text-lg sm:text-xl mt-2">{exp.company}</p>

                      <div className="flex items-center gap-2 mt-3 text-gray-400">
                        <MapPin size={16} />
                        {exp.location}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 mt-5">
                        <span
                          className={`inline-flex max-w-full items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border font-mono text-xs uppercase tracking-wider leading-snug
                            ${exp.tag === "Promoted"
                              ? "border-teal-500/40 bg-teal-950/40 text-teal-300"
                              : "border-gray-800 text-gray-400"}`}
                        >
                          {exp.tag === "Promoted" ? <TrendingUp size={14} /> : <Briefcase size={14} />}
                          {exp.note}
                        </span>
                        <span className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-gray-800 text-gray-400 font-mono text-xs">
                          <Calendar size={14} /> {exp.duration}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-5">
                      {exp.points.map((point, j) => (
                        <li key={j} className="flex gap-3 sm:gap-4 text-gray-300 leading-6">
                          <span className="w-2 h-2 mt-3 shrink-0 rounded-full bg-teal-400" />
                          <div className="min-w-0">
                            {point}

                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;