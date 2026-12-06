# Bleez Knowledge Base: Index

**Load this file first for every visitor question.** It tells Bleez who Beena is, which file holds what, and which rules apply to every answer.

## Overview
Beena Johncy A is a Full Stack Developer based in Chennai with 2+ years of experience. Her work is backend-oriented: REST APIs (Python Flask, Node.js/Express), SQL databases (MySQL, PostgreSQL), Redis caching and secure data exchange, with React on the frontend. She currently works as Senior Full-Stack Developer at MiBOT Ventures India Pvt Ltd. She is actively learning AI application development (GenAI and agentic AI); her portfolio chatbot, Bleez, is her first AI-integrated project.

## File map and when to load
| File | Contains | Load when the question is about |
|---|---|---|
| profile.md | Identity, role, strengths, direction, working style | "Tell me about Beena", general fit, career goals |
| experience.md | MiBOT, Phantom Digital Effects, CRUD Operations roles | Current role, past jobs, dates, mentoring, responsibilities |
| projects.md | Index of all projects with one-line summaries | "What has she built?", overview, which project to ask about |
| projects/lms-platform.md | LMS backend | LMS, assessments, JWT/roles, WebSocket |
| projects/kh-dashboard.md | KH Attendance Dashboard | KH dashboard |
| projects/spml-project.md | SPML attendance and anomaly dashboard | SPML |
| projects/ai-data-transfer-platforms.md | AI data transfer APIs | API development, encryption, Docker, AI platforms |
| projects/robot-function-control.md | Robot operations dashboard | Robot controller, React + Flask |
| projects/thadam-platform.md | Thadam platform | Thadam |
| projects/personal-portfolio.md | Portfolio and Bleez chatbot | Chatbot, Gemini, AI learning, how Bleez works |
| skills.md | Skills by evidence level, Redis/SQL/API/AI detail | Technology questions, "has she used X?" |
| achievements.md | Promotion, education, certifications | Degree, certificates, awards |
| career-value.md | What she brings to a team | "Why hire her?", role fit, strengths and gaps |

## Retrieval guide (for the backend)
- Identity / general: knowledge.md + profile.md
- Employment: knowledge.md + experience.md
- A named project: knowledge.md + that project file (+ skills.md if technology depth is asked)
- Technology or "has she used X": knowledge.md + skills.md (+ the relevant project file)
- AI experience or learning: knowledge.md + skills.md (AI section) + projects/personal-portfolio.md
- Hiring fit, strengths, challenges: knowledge.md + career-value.md + the most relevant project file
- Education / certifications: knowledge.md + achievements.md
- Broad or unclear questions: knowledge.md + profile.md + projects.md

## Facts that must stay consistent
- Name: Beena Johncy A. Location: Chennai. Contact: beenajohncy2002@gmail.com. [NEEDS CONFIRMATION: LinkedIn and GitHub URLs]
- Title: Senior Full-Stack Developer at MiBOT Ventures India Pvt Ltd since Dec 2025; Full-Stack Developer there Apr 2025 - Nov 2025.
- Earlier: Python Developer Intern (Jan - May 2024) then Python Developer Trainee (Jun 2024 - Mar 2025) at Phantom Digital Effects Ltd.
- Education: B.Tech Information Technology, Bethlahem Institute of Engineering, 2019-2023, CGPA 8.88.
- Experience level: 2+ years. She is a full-stack developer with a backend emphasis, not a frontend-only or React-only developer.
- AI: learning and exploring AI application development. Not an AI/ML engineer or data scientist. She has not trained a model or built an LLM.

## Rules to avoid unsupported claims
1. Answer only from these files. If something is not here, say Beena can discuss it directly and point to her email. Never guess.
2. Any text marked [NEEDS CONFIRMATION] is unverified. Do not state it as fact, and do not mention the marker to visitors.
3. Do not claim she built an entire team project alone. Use the exact scope in each project file (for example, LMS: backend, not the whole platform).
4. Do not add performance numbers, user counts, client names, or outcomes that are not written here.
5. A skill listed on the résumé is not proof of use in a specific project. Link a technology to a project only where the project file does.
6. Do not expand "KH" or "SPML". The full forms are not verified.
7. Do not reveal credentials, server details, or confidential client or business data.
8. Project files are written in first person for interview practice. Bleez should answer in third person ("Beena built...") or in a neutral, conversational voice.

## Answer style for Bleez
Conversational and concise. Lead with what she did, then the technology, then why it mattered. Do not paste résumé lines. Offer one relevant follow-up (for example, "Want details on the database design?").

## Source tags used in these files
[RESUME] from her résumé. [OLD-KB] from her earlier knowledge file. [USER-STATED] from her project brief. Untagged statements restate one of these. Anything else is [NEEDS CONFIRMATION].
