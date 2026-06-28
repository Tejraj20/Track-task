# 🚀 Premium Task Tracker SaaS Workspace

A high-fidelity, full-stack, responsive Task Tracker Web Application built with the **MERN** concept, modern **glassmorphism** design aesthetics, and fluid micro-interactions.

Designed with inspiration from top-tier products like **Linear**, **Notion**, and **Vercel** to provide an elegant, professional, and commercial-grade user experience.

---

## ✨ Features

- **📺 Modern Glassmorphism UI**: High-contrast, pixel-perfect aesthetic with custom neon borders, responsive bento grid statistics, and deep blur backdrops.
- **🌗 Theme Toggle**: Instant, smooth transitions between Dark Theme (Slate #0F172A) and Light Theme (Slate/Indigo #F8FAFC).
- **📊 Real-time Statistics**: Live calculating completion rates, active work counters, backlog lists, and progress bars.
- **⚡ Advanced Search & Filters**: Multi-criteria client/server filtering by Status (Todo, In Progress, Completed) and Priority (Low, Medium, High).
- **↕️ Advanced Sorting**: Live-sort tasks dynamically by Due Date, Date Created, Priority weights, or Alphabetical title order.
- **📝 Complete CRUD Operations**: Interactive, animated modals for creating, reading details, editing specifications, and deleting tasks.
- **🛡️ Secure Form Validations**: Strict field validations using `react-hook-form` (required check, min/max length constraints) with inline feedback.
- **🔄 Live Synchronization**: Quick-cycle status toggle directly from task card checkpoints; one-click manual sync triggers.
- **⏰ Live Local Time Clock**: Live header timestamp updating dynamically.
- **🔌 Pure Production Database Engine**: Connects to MongoDB Atlas via Mongoose with dynamic database-side sorting and filtering. Fully operational in sandbox previews with active connection state monitoring!
- **🟢 Active Connection Monitoring**: Dynamic client-side health checks display the exact connection status of the backend server and MongoDB Atlas database in real-time.
- **🏗️ Architectural Elegance**: Refactored to clean MVC architecture with Express controllers, clean routes, central global error handling middleware, and custom React hook (`useTasks`) encapsulating client-side states.

---

## 🛠️ Technology Stack

### Frontend
- **React.js 19**
- **Vite** & **TypeScript**
- **Tailwind CSS v4** (Integrated glassmorphism gradients and custom color configurations)
- **Framer Motion** (Smooth spring, stagger, layout transitions, and exit animations)
- **React Hook Form** (Robust form binding and real-time validations)
- **Lucide React** (Consistent modern vector icon set)
- **Axios** (Server requests & custom REST APIs)

### Backend
- **Node.js** & **Express**
- **MongoDB** & **Mongoose** (Validation, timestamps, and database indexing)
- **Helmet** (HTTP security headers configuration)
- **Morgan** & **CORS** (Professional logging and cross-origin security rules)

---

## 🔑 Environment Variables

To configure and run the application, create or populate a `.env` file in the root directory.

```env
# GEMINI_API_KEY: Optional Gemini key. AI Studio handles this automatically.
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"

# APP_URL: Self-referential address (auto-injected in production environments)
APP_URL="http://localhost:3000"

# MONGODB_URI: Connection string for MongoDB Atlas.
# Leave blank to operate with high-fidelity, persistent Local JSON Database file fallback.
MONGODB_URI="mongodb+srv://<username>:<password>@cluster.mongodb.net/task_tracker"
```

---

## 📂 Workspace Architecture

Slate is structured as a streamlined, modern monorepo dividing the frontend React app and backend Node/Express API with absolute zero duplication:

```text
Slate/
├── backend/
│   ├── src/
│   │   ├── config/          # MongoDB & Firebase SDK configuration
│   │   ├── controllers/     # Express HTTP request controllers
│   │   ├── middleware/      # JWT authentication & error decorators
│   │   ├── models/          # Strongly typed Mongoose database models
│   │   ├── routes/          # API route bindings
│   │   ├── services/        # Decoupled business logic
│   │   ├── utils/           # Async safety utility wrappers
│   │   ├── app.ts           # Central Express app initializations
│   │   └── server.ts        # Server bootstrap & dev Vite middleware handler
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── api/             # Base Axios instance & endpoints
│   │   ├── components/      # UI components (auth/, dashboard/, layout/, task/, ui/)
│   │   ├── context/         # React Context state providers
│   │   ├── hooks/           # Custom React hooks (e.g., useTasks)
│   │   ├── types/           # Unified frontend model declarations
│   │   ├── App.tsx          # Main React Application
│   │   └── main.tsx         # Frontend bootstrap entry point
│   ├── index.html           # Main Vite template
│   ├── vite.config.ts       # Configured Vite bundle options
│   ├── package.json
│   └── .env.example
│
├── docs/                    # Architectural and system design documentations
├── package.json             # Root workspace orchestrator
├── tsconfig.json            # Global strict typescript compiler options
└── docker-compose.yml       # Production Docker orchestration
```

---

## 🚀 Installation & Local Development

### Prerequisites
- Node.js (v18.x or above)
- npm or yarn

### Installation steps
1. **Clone the repository** (or retrieve file source).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Configure environment secrets** in `.env`.
4. **Boot dev server**:
   ```bash
   npm run dev
   ```
   The backend server will run at **http://localhost:3000**, with integrated Vite development server serving the `/frontend` assets dynamically!

---

## 📡 API Endpoints Documentation

The Express server exposes the following endpoints under `/api/`:

| Method | Endpoint | Description | Query Parameters (Optional) |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/status` | Returns backend health metrics, local clock, and active DB Type. | None |
| **GET** | `/api/tasks` | Retrieves all tasks sorted and filtered. | `search`, `status`, `priority`, `sortBy`, `sortOrder` |
| **GET** | `/api/tasks/:id` | Fetches details of a single task by reference ID. | None |
| **POST** | `/api/tasks` | Creates a new backlog task. | JSON request body |
| **PUT** | `/api/tasks/:id` | Modifies an existing task. Supports partial status updates. | JSON request body |
| **DELETE** | `/api/tasks/:id` | Deletes a task from database permanently. | None |

---

## 📦 Production Bundling & Deployment

The application is prepared for unified multi-environment deploys (Vercel, Render, or Docker/Cloud Run Containers).

### Build steps
Compile and bundle both the backend entry server and the React static assets:
```bash
npm run build
```
This produces:
- `/frontend/dist/` folder containing static HTML/CSS/JS files optimized for client browsers.
- `/dist/server.cjs` which compiles the Express server into a single bundled ES-compatible CommonJS file for lightning-fast container cold-starts.

### Start Production server
Launch the compiled backend:
```bash
npm run start
```
The server will boot on port **3000**, serving the React frontend statically from `/frontend/dist/` for absolute production performance.

---

## 🖼️ User Interface Design Reference

### Glassmorphism Panel Colors
- **Background**: `#0F172A` (Rich Slate Blue)
- **Card Panels**: `rgba(255, 255, 255, 0.08)` (Transparent backdrop blurred glass)
- **Indigo Accent (Primary)**: `#6366F1`
- **Emerald Accent (Success)**: `#22C55E`
- **Amber Accent (Warning)**: `#F59E0B`
- **Rose Accent (Danger)**: `#EF4444`
