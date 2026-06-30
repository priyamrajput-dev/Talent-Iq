<h1 align="center">✨ Full-Stack Interview Platform (Talent-IQ) ✨</h1>

![Demo App](/frontend/public/screenshot-for-readme.png)

## 📖 What is this project?

Talent-IQ is a comprehensive full-stack interview platform designed to facilitate seamless technical interviews and coding assessments. It provides a highly collaborative environment where interviewers can evaluate candidates in real-time. 

The platform offers a VSCode-powered code editor, secure code execution, 1-on-1 video/audio rooms, and real-time chat, making it an all-in-one solution for technical hiring. Additionally, users can leverage the platform to practice coding problems in a solo mode, receiving instant, automated feedback based on predefined test cases.

## ⚙️ How it works

- **Authentication**: Managed via **Clerk**, providing a secure and seamless login experience for both interviewers and candidates.
- **Frontend**: Built with **React** and **Vite**, utilizing **TanStack Query** for efficient data fetching, caching, and state management. The UI is responsive and modern.
- **Backend**: Powered by **Node.js** and **Express**, serving a RESTful API that handles application logic, user data, and code execution requests.
- **Real-Time Communication**: Integrates 1-on-1 video and audio rooms with screen sharing and recording capabilities, ensuring a smooth live interview experience.
- **Code Execution Engine**: Code written in the integrated VSCode-like editor is securely executed in an isolated environment. The backend evaluates the submitted code against predefined test cases and returns immediate feedback.
- **Background Jobs**: Asynchronous tasks, such as analytics, webhooks, or heavy processing, are handled reliably using **Inngest**.
- **Database**: Uses **MongoDB** to persist user profiles, interview session details, and practice problem data.

## ✨ Highlights

- 🧑‍💻 VSCode-Powered Code Editor
- 🔐 Authentication via Clerk
- 🎥 1-on-1 Video Interview Rooms
- 🧭 Dashboard with Live Stats
- 🔊 Mic & Camera Toggle, Screen Sharing & Recording
- 💬 Real-time Chat Messaging
- ⚙️ Secure Code Execution in Isolated Environment
- 🎯 Auto Feedback — Success / Fail based on test cases
- 🎉 Confetti on Success + Notifications on Fail
- 🧩 Practice Problems Page (solo coding mode)
- 🔒 Room Locking — allows only 2 participants
- 🧠 Background Jobs with Inngest (async tasks)
- 🧰 REST API with Node.js & Express
- ⚡ Data Fetching & Caching via TanStack Query
- 🤖 CodeRabbit for PR Analysis & Code Optimization
- 🧑‍💻 Git & GitHub Workflow (branches, PRs, merges)
- 🚀 Deployment on Sevalla (free-tier friendly)

---

## 📂 Folder Structure

```text
talent-IQ/
├── backend/                  # Node.js & Express Backend
│   ├── src/
│   │   ├── controllers/      # Route handlers containing business logic
│   │   ├── lib/              # Utility functions and shared libraries
│   │   ├── middleware/       # Express middlewares (auth, validation, etc.)
│   │   ├── models/           # Database schemas and models (MongoDB)
│   │   ├── routes/           # API route definitions
│   │   └── server.js         # Entry point for the backend server
│   ├── .env.example          # Example environment variables for backend
│   └── package.json          # Backend dependencies and scripts
│
├── frontend/                 # React & Vite Frontend
│   ├── public/               # Static assets (images, icons)
│   ├── src/
│   │   ├── api/              # API client setup and queries
│   │   ├── components/       # Reusable React components (UI elements)
│   │   ├── data/             # Static data or mock data
│   │   ├── hooks/            # Custom React hooks
│   │   ├── lib/              # Frontend utilities and helpers
│   │   ├── pages/            # Page-level components (Routing)
│   │   ├── App.jsx           # Main application component and routing logic
│   │   ├── index.css         # Global styles
│   │   └── main.jsx          # Entry point for the React application
│   ├── vite.config.js        # Vite configuration
│   └── package.json          # Frontend dependencies and scripts
│
├── docker-compose.yml        # Docker configuration for local services
└── package.json              # Root package.json for workspace management
```

---

## 🧪 .env Setup

### Backend (`/backend`)

```bash
PORT=3000
NODE_ENV=development

DB_URL=your_mongodb_connection_url

INNGEST_EVENT_KEY=your_inngest_event_key
INNGEST_SIGNING_KEY=your_inngest_signing_key

STREAM_API_KEY=your_stream_api_key
STREAM_API_SECRET=your_stream_api_secret

CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

CLIENT_URL=http://localhost:5173
```

### Frontend (`/frontend`)

```bash
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key

VITE_API_URL=http://localhost:3000/api

VITE_STREAM_API_KEY=your_stream_api_key
```

---

## 🔧 Run the Backend

```bash
cd backend
npm install
npm run dev
```

---

## 🔧 Run the Frontend

```bash
cd frontend
npm install
npm run dev
```
