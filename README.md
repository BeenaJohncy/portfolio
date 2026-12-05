# Personal Portfolio – Beena Johncy

A full-stack personal portfolio showcasing my professional journey, technical skills, projects, experience, and approach to software development.

Built with **React and Tailwind CSS** on the frontend and **Python Flask** on the backend, the portfolio also features an AI-powered chat assistant that helps visitors explore my background, technical experience, and projects through natural conversations.

## Overview

This portfolio is designed to provide more than a traditional resume. It highlights my experience in full-stack development, backend engineering, API development, database optimization, and building practical software solutions.

### Key Features

- **Professional Profile:** Introduction, career journey, strengths, and technical interests.
- **Experience:** Professional experience, responsibilities, contributions, and career growth.
- **Technical Skills:** Technologies, frameworks, tools, and development expertise.
- **Projects:** Selected projects with descriptions of their technical implementation.
- **AI Portfolio Assistant:** Interactive chat assistant that answers questions about my professional background, experience, skills, and projects.
- **Responsive UI:** User-friendly interface designed for different screen sizes.

## Technology Stack

### Frontend
- React.js
- JavaScript
- Tailwind CSS
- Vite
- HTML5 / CSS3

### Backend
- Python
- Flask
- REST API Development
- Flask-CORS

### Development Tools
- Git
- GitHub
- VS Code
- npm
- Python Virtual Environment

## Project Structure

```text
portfolio/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   └── ...
│   ├── package.json
│   ├── vite.config.js
│   └── ...
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   ├── routes/
│   ├── services/
│   └── ...
│
├── .gitignore
└── README.md
```

*The structure above represents the main organization; individual files and modules may vary.*

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js and npm
- Python 3.x
- Git

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd portfolio
```

### 2. Set Up the Frontend

```bash
cd frontend
npm install
npm run dev
```

The Vite development server will display the local URL, typically:

```text
http://localhost:5173
```

### 3. Set Up the Backend

Open another terminal:

```bash
cd backend

python -m venv venv
```

Activate the virtual environment.

**Windows:**
```bash
venv\Scripts\activate
```

**Linux / macOS:**
```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the Flask server:

```bash
python app.py
```

The backend will run at the host and port configured in the application.

## Environment Configuration

Configure environment variables locally as required by the application.

Create a `.env` file inside the backend directory if your backend uses environment variables.

Example:

```env
FLASK_ENV=development
API_KEY=your_api_key_here
```

Use your actual application configuration and never commit API keys, credentials, or other sensitive information.

## AI Portfolio Assistant

The portfolio includes an interactive AI assistant that allows visitors to explore my professional profile through natural-language questions.

It is designed to provide information about:

- Professional experience and responsibilities
- Technical skills and areas of expertise
- Projects and their implementations
- Career development and technical learning
- Professional strengths and contributions

The assistant uses the backend to process requests and communicate with the configured AI service.

## Development

The frontend and backend are maintained as separate application layers within a single Git repository.

- **Frontend:** Responsible for the user interface and visitor interactions.
- **Backend:** Handles API requests, application logic, and AI assistant integration.

This separation keeps the codebase organized and makes individual components easier to maintain and extend.

## Author

**Beena Johncy**

Full-Stack Developer | Python | Flask | Node.js | React

Interested in building scalable applications, developing reliable backend systems, and creating practical solutions through technology.

- GitHub: <YOUR_GITHUB_PROFILE_URL>
- LinkedIn: <YOUR_LINKEDIN_PROFILE_URL>

---

*Designed and developed with a focus on clean architecture, practical engineering, and continuous learning.*