# LMS Platform

**Load when:** LMS, assessments, JWT/role-based access, WebSocket, Node.js/Express backend.

## 1. Project Overview
A Learning Management System where assessments are created and managed, and results are viewed on dashboards. It also shows live detection results over WebSocket. [USER-STATED] [NEEDS CONFIRMATION: the problem it solves, what "detection" refers to and how it connects to assessments.]

## 2. Project Context
Built at MiBOT Ventures India Pvt Ltd, where the résumé lists an LMS among the applications she builds APIs for. Client or business context, status (live or in development), and number of users: [NEEDS CONFIRMATION]. Users work in different roles (role-based access); role names: [NEEDS CONFIRMATION].

## 3. My Role
I built the entire backend, including the APIs and the database architecture. [OLD-KB] I did not build the whole platform; I do not claim the frontend. [NEEDS CONFIRMATION: who built the React frontend and whether I contributed to it, plus any interaction with other developers.]

## 4. Technical Architecture
- Frontend: React. Backend: Node.js with Express.js. Database: MySQL. Cache: Redis. Authentication: JWT with role-based access. Real-time: WebSocket.
- External APIs, deployment environment, data flow: [NEEDS CONFIRMATION]

## 5. Key Features
- Assessment creation and management.
- Role-based access so each role sees and does only what it should.
- Dashboards.
- Live detection results pushed to the client over WebSocket.
[NEEDS CONFIRMATION: any other features such as grading, scheduling, reports.]

## 6. Technical Implementation
- **Data model:** assessments, questions, options and answers are related entities (an assessment has questions, a question has options, and answers refer to the chosen option). Table and column details: [NEEDS CONFIRMATION].
- **Authentication and authorization:** JWT authentication; role-based access checks on protected endpoints. Token lifetime, refresh, and middleware details: [NEEDS CONFIRMATION].
- **WebSocket:** used to deliver live detection results to the frontend. Event design: [NEEDS CONFIRMATION].
- **Redis:** listed as part of the stack. What is cached or queued: [NEEDS CONFIRMATION].
- Endpoint list, validation and error-handling approach: [NEEDS CONFIRMATION].

## 7. Technical Challenges
None documented. [NEEDS CONFIRMATION: one real challenge and how I solved it, for example around the relational model, role checks or live results.]

## 8. My Contributions
- Personally implemented: backend APIs and database architecture. [OLD-KB]
- Collaborative: [NEEDS CONFIRMATION]
- Other team members: frontend, unless confirmed otherwise [NEEDS CONFIRMATION].

## 9. Technologies Used
React, Node.js, Express.js, MySQL, Redis, JWT, WebSocket.

## 10. Results and Learning
No verified metrics or outcomes. Learning: designing relational models for connected entities, securing APIs with JWT and roles, and serving live results over WebSocket. [Derived from the documented stack; confirm what she learned.] Possible future improvements (suggestions, not implemented): caching frequently read dashboard data, pagination on large result lists.

## 11. Interview Explanation
**30 seconds:** I built the backend for an LMS used to create and manage assessments, with role-based access, dashboards and live detection results. It's a Node.js and Express API on MySQL with Redis, and JWT authentication. I designed the database and the APIs.

**1 minute:** The LMS lets users create assessments with questions and options and record answers, and different roles get different access. My part was the backend: I designed the database architecture so that assessments, questions, options and answers are properly related, and I built the Express APIs with JWT authentication and role checks. The platform also streams live detection results to the frontend over WebSocket. [Add one challenge once confirmed.]

**Detailed:** Walk through the entity relationships, the auth flow (login -> JWT -> role check), what the dashboards read, and how WebSocket results reach the client. Fill in specifics from the [NEEDS CONFIRMATION] items.

**Recruiter questions:** What was your role? (Backend: APIs and database.) Did you build the frontend? (No, unless confirmed.) What stack? (React, Node/Express, MySQL, Redis.)

**Technical questions and answer points:**
- *How did you model assessments?* Assessment -> questions -> options, with answers referencing the selected option; foreign keys keep the relationships consistent.
- *How does role-based access work?* JWT identifies the user; the role is checked on each protected route before the handler runs. [Confirm her implementation.]
- *Why WebSocket for live results?* A persistent connection lets the server push results as they arrive instead of the client polling.
- *Where does Redis fit?* [NEEDS CONFIRMATION before answering.]
