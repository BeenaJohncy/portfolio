# Personal Portfolio and Bleez Chatbot

**Load when:** the portfolio, Bleez, how the chatbot works, Gemini, AI learning, "is she experienced in AI".
This is her own project, not employer or client work.

## 1. Project Overview
Her personal developer portfolio, with an AI chatbot named Bleez. Visitors such as recruiters and interviewers can ask Bleez about her background, experience, projects and skills. It shows her backend and API skills and her move into AI-powered application development. [USER-STATED][OLD-KB: "built this assistant as her first AI project"]

## 2. Project Context
Personal project and learning exercise. Users: visitors to the portfolio. Status and public URL: [NEEDS CONFIRMATION]. The frontend design is under active development, and the visual design is not documented here.

## 3. My Role
I built it myself: the React/Tailwind frontend, the Flask backend, the Gemini integration and the knowledge content. [USER-STATED] [NEEDS CONFIRMATION: any outside help or templates.]

## 4. Technical Architecture
- Frontend: React and Tailwind CSS. Backend: Flask. AI: Google Gemini API, called from the backend.
- Configuration: the Gemini API key is read from an environment variable, never stored in the code or sent to the browser.
- Data flow: the visitor's question goes from the React chat UI to a Flask endpoint; the backend combines it with the knowledge documents and calls Gemini; the answer returns to the UI. [Flow described in her brief; endpoint names, streaming and session handling: NEEDS CONFIRMATION.]
- Hosting and deployment: [NEEDS CONFIRMATION]. Database: [NEEDS CONFIRMATION: none is documented].

## 5. Key Features
- Chatbot that answers questions about her professional background.
- Answers drawn from her knowledge documents rather than from the model's own guesses.
- [NEEDS CONFIRMATION: chat history, suggested questions, rate limiting.]

## 6. Technical Implementation
- **Using knowledge documents:** these markdown files are the knowledge source. The backend places relevant content in the prompt so Gemini answers from verified information, and the files include rules telling Bleez not to make unsupported claims.
- **Knowledge retrieval and token efficiency:** the knowledge base is split into focused files so that the backend can load only what a question needs (see the retrieval guide in knowledge.md). The previous version used a single knowledge file. [NEEDS CONFIRMATION: whether selective loading is implemented yet or planned, how files are selected (keywords, categories, embeddings), and any token measurements. Bleez must not say it is implemented until confirmed.]
- **API communication, error handling, input validation, prompt design:** [NEEDS CONFIRMATION].

## 7. Technical Challenges
Documented need: keeping prompts small and answers accurate as the knowledge grows, which is the reason for the multi-file structure. [Her brief states the goal.] Other challenges and solutions: [NEEDS CONFIRMATION].

## 8. My Contributions
Everything in this project is personal work, apart from the Gemini model and API, which belong to Google. I did not train a model or build an LLM; I integrated an existing model through its API.

## 9. Technologies Used
React, Tailwind CSS, Flask, Gemini API, environment variables for configuration.

## 10. Results and Learning
It demonstrates my interest in AI-powered applications and my learning path from backend developer toward AI application development. I learned how to integrate an LLM API into a Flask backend, supply it with curated context, and think about token cost and answer accuracy. Possible future work (suggestions, not implemented unless confirmed): retrieval that selects files by question category, response streaming.

## 11. Interview Explanation
**30 seconds:** My portfolio includes a chatbot called Bleez. It's a Flask backend calling the Gemini API, and it answers visitors' questions using a set of documents about my experience and projects. I built it to learn how to put an LLM into a real application.

**1 minute:** The frontend is React and Tailwind. When a visitor asks a question, the React app calls my Flask API, which gathers the relevant knowledge documents and sends the question and that context to Gemini. The API key stays in an environment variable on the server. I split my knowledge into focused files and wrote rules against unsupported claims, so answers stay accurate and token use stays low. I didn't train a model; I integrated one.

**Detailed:** Request flow, prompt construction, how files are chosen, key handling, accuracy guardrails and what I would improve. Fill the confirmed details.

**Recruiter questions:** Is she experienced in AI or learning? (Learning, with a real AI-integrated project; no model training.) Why a chatbot? (To learn AI application development with a practical project.)

**Technical questions and answer points:**
- *How does the chatbot know about you?* It is given curated markdown documents as context; the model is not trained on them.
- *How do you keep the API key safe?* It is stored in a server-side environment variable and used only by the Flask backend.
- *How do you reduce tokens?* Load only the files relevant to the question. [Confirm implementation status.]
- *How do you prevent hallucinations?* Answer only from provided documents, and say so when information is missing.
