# Slate Database Schema Documentation

Slate utilizes MongoDB Atlas as its database layer to persist and query user workspaces.

## Schemas & Models

The database models are designed using **Mongoose** for schema enforcement and validation.

### 1. Task Collection (`tasks`)

Each task contains metadata regarding progress, priorities, status, and system timestamps.

| Field | Mongoose Type | Required | Default | Description |
|---|---|---|---|---|
| `_id` | `ObjectId` | Yes | Auto-generated | Unique identifier for the task |
| `userId` | `String` | Yes | N/A | Firebase unique user ID (`uid`) |
| `title` | `String` | Yes | N/A | Title of the task (trimmed, max 100 chars) |
| `description` | `String` | No | Empty string | Extended text description |
| `priority` | `String` | Yes | `Medium` | Must be: `Low`, `Medium`, or `High` |
| `status` | `String` | Yes | `Todo` | Must be: `Todo`, `In Progress`, or `Completed` |
| `category` | `String` | Yes | `Other` | E.g., `Feature`, `Bug`, `Personal`, `Work` |
| `progress` | `Number` | Yes | `0` | Number between 0 and 100 representing completion percentage |
| `dueDate` | `Date` | No | N/A | Expiration deadline for the task |
| `createdAt` | `Date` | Yes | Auto-managed | ISO timestamp when task was created |
| `updatedAt` | `Date` | Yes | Auto-managed | ISO timestamp when task was last modified |

---

### 2. TaskActivity Collection (`activities`)

Logs actions taken on tasks to construct a historical audit timeline.

| Field | Mongoose Type | Required | Default | Description |
|---|---|---|---|---|
| `_id` | `ObjectId` | Yes | Auto-generated | Unique identifier for the log entry |
| `userId` | `String` | Yes | N/A | Firebase unique user ID (`uid`) |
| `taskId` | `ObjectId` | No | N/A | Associated task reference |
| `taskTitle` | `String` | Yes | N/A | Cached task title at time of logging |
| `action` | `String` | Yes | N/A | Must be: `created`, `updated`, `deleted`, `status_changed`, `priority_changed` |
| `details` | `String` | No | N/A | Contextual description of the change |
| `timestamp` | `Date` | Yes | `Date.now` | Audit occurrence time |

---

## DB Optimizations
* Single-field indexes are configured on `userId` to fast-track user-specific lookups.
* Compound indexes are configured on `{ userId: 1, status: 1 }` and `{ userId: 1, dueDate: 1 }` to optimize dashboard filters and urgency pipelines.
