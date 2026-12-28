# Real-Time Collaborative Kanban Board

A full-stack, multi-room Kanban board built in pure JavaScript (`.js` / `.jsx`) using **NestJS 12**, **Socket.io**, and **React + Vite**. Designed around small, single-responsibility ES6 classes on both tiers, featuring optimistic drag-and-drop moves with server-enforced version conflict rollback.

## Live Demo

- **Frontend (Vercel):** https://realtime-kanban-iota.vercel.app
- **Backend WebSocket API (Render):** https://realtime-kanban-mk9f.onrender.com

> **Note:** The backend runs on Render's free tier and spins down after inactivity. On first load, allow 30–50 seconds while the header badge displays `Waking up server...`—the client reconnects and re-joins the active room automatically.

## Key Engineering Features

- **Room-Isolated Real-Time Sync:** Clients join independent board rooms (`demo`, `sprint-2`, etc.) over Socket.io with live online viewer presence counts.
- **Optimistic UI with Conflict Rollback:** Dragging a card updates local state immediately (`OptimisticMover`), tracks a backup snapshot (`MoveTracker`), and sends `expectedVersion` to the backend. If another client updated the card first, `BoardsService` rejects the stale move with `VERSION_CONFLICT` and returns `currentCard`, snapping the UI back to server truth.
- **Debounced Client Search:** Filters cards across columns via a standalone `DebounceTimer` class (250 ms delay) without lagging input responsiveness.
- **Live Activity Feed:** Bounded 20-entry room activity log kept consistent between server state and connected clients (`ActivityHelper`).
- **Environment-Driven CORS Hardening:** `CorsConfig` restricts both HTTP and WebSocket origins via `CORS_ORIGIN` in production while keeping local dev seamless.

## Architecture

### Backend (`backend/src`)
- `boards/boards.service.js` — In-memory `Map` store per room, seeded demo board, and optimistic concurrency guard (`card.version !== expectedVersion`).
- `boards/boards.gateway.js` — Socket.io gateway handling room membership, presence broadcasts, and card lifecycle acknowledgments.
- `config/cors.config.js` — Parses comma-separated `CORS_ORIGIN` values and normalizes trailing slashes.
- `boards/boards.service.spec.js` — Jest unit tests covering board seeding, card creation, version-checked moves, conflict rejection, and deletion.

### Frontend (`frontend/src`)
- **State & Networking (`src/classes/`):** `KanbanAppEngine`, `BoardSocketClient`, `BoardActions`, `BoardSync`, `BoardController`, `BoardStore`, `OptimisticMover`, `MoveRunner`, `MoveTracker`, `CardListHelper`, `ActivityHelper`, `DebounceTimer`.
- **Class-Based UI (`src/components/`):** `HeaderBar`, `RoomControls`, `SearchBox`, `CardForm`, `BoardWorkspace`, `KanbanColumn`, `KanbanCard`, `ActivityPanel`.

## WebSocket Event Contract

| Event | Direction | Purpose |
| :--- | :--- | :--- |
| `board:join` | Client → Server | Join a room, receive board snapshot + online viewer count |
| `card:create` | Client → Server | Create a card and broadcast `card:created` to the room |
| `card:move` | Client → Server | Move a card with `expectedVersion`; returns `VERSION_CONFLICT` on mismatch |
| `card:delete` | Client → Server | Remove a card and broadcast `card:deleted` to the room |
| `board:presence` | Server → Room | Broadcast updated online viewer count on join/disconnect |

## Local Development

### Prerequisites
- Node.js v22+ (tested on Node v24 / v26)

### 1. Run Backend
```bash
cd backend
cp .env.example .env
npm install
npm run start:dev
