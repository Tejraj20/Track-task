# Slate Architecture Document

This document outlines the system architecture of the Slate Task Tracker.

## System Overview

Slate is built as a highly polished, modular full-stack application leveraging **React 19** on the frontend and **Express** on the backend. It connects to **MongoDB Atlas** for data persistence and uses **Firebase Authentication** for user login and secure session validation.

```
+--------------------------------------------------------------+
|                        Client Browser                        |
|   +------------------------------------------------------+   |
|   |                      React SPA                       |   |
|   |  - Motion (for animations)                           |   |
|   |  - Recharts (for dynamic operational charts)         |   |
|   |  - Lucide Icons                                      |   |
|   +--------------------------+---------------------------+   |
+------------------------------|-------------------------------+
                               | JSON Requests with JWT bearer
                               v
+--------------------------------------------------------------+
|                         Cloud Run                            |
|   +------------------------------------------------------+   |
|   |                     Express API                      |   |
|   |  - Auth middleware (Firebase token validation)       |   |
|   |  - Task routing and controller workflows             |   |
|   |  - Vite dev server middleware (dev environment only) |   |
|   +---------+----------------------------+---------------+   |
+-------------|----------------------------|-------------------+
              |                            |
              v                            v
  +-----------------------+    +-----------------------+
  |     MongoDB Atlas     |    |     Firebase Auth     |
  |  - Task persistence   |    |  - Authentication     |
  |  - User metrics       |    |  - Access management  |
  +-----------------------+    +-----------------------+
```

## Modular Layers

### 1. Frontend Layer (`/frontend/src`)
* **`api/`**: Axios client instance configured with Firebase ID Token interceptors.
* **`components/`**: Modularized presentation elements split by domain:
  * `auth/`: User logins and profile status dropdowns.
  * `dashboard/`: Rich system operational charts and progress views.
  * `layout/`: Shared layouts, headers, and setting modals.
  * `task/`: Kanban boards, task lists, calendar agendas, and editor modals.
  * `ui/`: Tailored Tailwind interactive design blocks.
* **`context/`**: Core state managers (e.g., `AuthContext`).
* **`hooks/`**: Operational state machines (e.g., `useTasks`).

### 2. Backend Layer (`/backend/src`)
* **`config/`**: Database and security SDK configurations (MongoDB Mongoose, Firebase Admin).
* **`controllers/`**: Handlers coordinating HTTP requests/responses and services.
* **`middleware/`**: JWT validation and standardized global error-handling decorators.
* **`models/`**: Strongly typed mongoose schemas representing persistence models.
* **`routes/`**: Mounting controllers onto request paths.
* **`services/`**: Business logic abstractions isolated from express transport.
* **`utils/`**: High-order error recovery structures (e.g., `catchAsync`).
