# Slate API Documentation

This document describes the REST API endpoints provided by the Slate backend.

## Base URL
All API requests are routed through `/api`. When running locally in development or production, the base URL is relative:
`http://localhost:3000/api`

## Authentication API

### 1. Check Authentication Status
Users are authenticated using Firebase Auth ID tokens. Secure routes verify the token passed in the `Authorization` header.

* **Header**: `Authorization: Bearer <Firebase_ID_Token>`

---

## Tasks API

### 1. Fetch Tasks
Retrieve all tasks with optional query filters.

* **URL**: `/api/tasks`
* **Method**: `GET`
* **Query Parameters**:
  * `search` (string): Filter tasks by title or description
  * `status` (string): Filter by status (`Todo`, `In Progress`, `Completed`)
  * `priority` (string): Filter by priority (`Low`, `Medium`, `High`)
  * `category` (string): Filter by category
  * `sortBy` (string): Sort field (e.g., `dueDate`, `createdAt`)
  * `sortOrder` (string): `asc` or `desc`
* **Success Response (200 OK)**:
  ```json
  [
    {
      "id": "60d5ec49f8d54c1a58c89a01",
      "title": "Implement Analytics Dashboard",
      "description": "Create Recharts graphs for completion velocity",
      "status": "In Progress",
      "priority": "High",
      "category": "Feature",
      "progress": 40,
      "dueDate": "2026-07-05T00:00:00.000Z",
      "createdAt": "2026-06-28T13:00:00.000Z"
    }
  ]
  ```

### 2. Create Task
Create a new task under the current user's workspace.

* **URL**: `/api/tasks`
* **Method**: `POST`
* **Headers**: `Content-Type: application/json`
* **Body**:
  ```json
  {
    "title": "Design Landing Page",
    "description": "Create wireframes and visual design in Figma",
    "status": "Todo",
    "priority": "Medium",
    "category": "Design",
    "dueDate": "2026-07-10T00:00:00.000Z"
  }
  ```
* **Success Response (201 Created)**:
  ```json
  {
    "id": "60d5ec49f8d54c1a58c89a02",
    "title": "Design Landing Page",
    ...
  }
  ```

### 3. Update Task
Update an existing task's fields.

* **URL**: `/api/tasks/:id`
* **Method**: `PUT`
* **Body**:
  ```json
  {
    "status": "Completed",
    "progress": 100
  }
  ```
* **Success Response (200 OK)**:
  ```json
  {
    "id": "60d5ec49f8d54c1a58c89a02",
    "status": "Completed",
    "progress": 100,
    ...
  }
  ```

### 4. Delete Task
Delete a task from the system.

* **URL**: `/api/tasks/:id`
* **Method**: `DELETE`
* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "message": "Task successfully deleted"
  }
  ```

---

## Health Status API

### 1. Retrieve System Health
Check connection status and environment health.

* **URL**: `/api/status`
* **Method**: `GET`
* **Success Response (200 OK)**:
  ```json
  {
    "status": "online",
    "dbConnected": true,
    "time": "2026-06-28T13:28:00.000Z"
  }
  ```
