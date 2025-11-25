 # Gmail Clone

Full‑stack Gmail‑inspired mail client that pairs a React + Vite front end with an Express + MongoDB back end. It supports composing and sending email via the Resend API, persisting drafts and sent mail, browsing mailbox categories, starring messages, and bin/delete workflows – all behind a Material UI experience that mirrors modern Gmail.

## Features

- Gmail-like shell with header search bar, collapsible sidebar, list + detail panes, and responsive layout.
- Compose dialog that validates recipients, sends mail through Resend, and saves sent mail + drafts to MongoDB.
- Mailbox routing for `inbox`, `starred`, `sent`, `drafts`, `spam`, `bin`, etc., with lazy-loaded routes for fast navigation.
- Bulk actions: select all, move to bin, permanently delete, toggle star.
- Shared `useApi` hook with typed endpoint catalog for consistent client–server calls.
- Express REST API with Mongo models for emails, bin/star transitions, and Resend integration for outgoing mail.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, React Router, Material UI, Axios, custom hooks.
- **Backend:** Node.js, Express 5, MongoDB (Mongoose), Resend SDK, CORS, dotenv, Nodemon.
- **Tooling:** ESLint (flat config), TypeScript build mode, npm workspaces (frontend/backend directories).

## Repository Layout

```
.
├── backend/           # Express server, Mongoose models, controllers, routes
├── frontend/          # Vite + React client
└── README.md          # You are here
```

### Backend Highlights

- `index.js` – boots Express, wires middleware/cors, mounts routes, and starts the server.
- `database/db.js` – connects to MongoDB via connection string from `.env`.
- `model/email.js` – schema covering sender/recipient info, body, timestamps, stars, bin/type flags.
- `controller/email-controller.js` – send via Resend, save or fetch mail by type, move to bin, toggle star, delete.
- `routes/route.js` – REST surface (`/send-email`, `/save`, `/emails/:type`, etc.).

### Frontend Highlights

- `src/pages/Main.tsx` – layout shell (header, sidebar drawer, outlet).
- `src/components/` – `Emails`, `Email`, `ViewEmail`, `MailDialog`, `SideBar`, etc.
- `src/APIs` – strongly typed API map and Axios wrapper.
- `src/hooks/useApi.tsx` – stateful utility for all network calls.
- `src/Configuration` – constants for mailbox tabs and sidebar config.

## Prerequisites

- Node.js ≥ 18 and npm ≥ 10.
- MongoDB Atlas cluster or local Mongo instance.
- Resend account + verified sender domain for outbound email.
- Two terminal sessions (or use scripts that run concurrently).

## Environment Variables

Create `backend/.env` with:

```
PORT=5000
DB_URL = mongodb+srv://axelteam77_db_user:Gmailclone@gmail-clone.xkfkk6d.mongodb.net/?appName=Gmail-Clone
RESEND_API_KEY = re_MtDzkkKd_5JSQDZHsCtqjmvuFniYHe2P3
FROM_EMAIL= onboarding@resend.dev
```

> `FROM_EMAIL` must be a verified sender in Resend.  
> Use your Mongo connection string for `DB_URL` (Atlas URI or local Mongo).

The frontend currently targets `http://localhost:5000` directly in `src/APIs/api.ts`. If you need a different origin, update `API_URL` or refactor to read from `import.meta.env`.

## Installation & Running Locally

### 1. Backend

```bash
cd backend
npm install
npm start          # runs nodemon index.js
```

The server listens on `PORT` (default `5000`). Ensure MongoDB is reachable and `.env` variables are populated before starting.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev        # starts Vite dev server (default http://localhost:5173)
```

The client expects the API at `http://localhost:5000`. Use a proxy or update `API_URL` if your backend host/port differs.

### 3. Access the App

Visit `http://localhost:5173`. Use the sidebar to explore different mailboxes and the Compose button to send mail (requires valid `gmail.com` recipient for the current validation logic).

## Available Scripts

| Location  | Command        | Description                          |
|-----------|----------------|--------------------------------------|
| backend   | `npm start`    | Nodemon reloads Express server       |
| frontend  | `npm run dev`  | Vite dev server with fast refresh    |
| frontend  | `npm run build`| Type-check + production bundle       |
| frontend  | `npm run preview` | Preview production bundle        |
| frontend  | `npm run lint` | Run ESLint across the React app      |

## API Reference

Base URL: `http://localhost:5000`

| Endpoint            | Method | Body / Params                           | Description                                |
|---------------------|--------|-----------------------------------------|--------------------------------------------|
| `/send-email`       | POST   | `{ to, subject, body, replyTo? }`       | Sends email via Resend                     |
| `/save`             | POST   | `EmailPayload`                          | Persists sent mail                         |
| `/save-draft`       | POST   | `EmailPayload`                          | Persists draft mail                        |
| `/emails/:type`     | GET    | `type` path param (`inbox`, `bin`, …)   | Fetches emails filtered by mailbox         |
| `/bin`              | POST   | `string[]` of Mongo `_id`s              | Marks selected emails as `bin=true`        |
| `/starred`          | POST   | `{ id, value }`                         | Toggles `starred` flag                     |
| `/delete`           | DELETE | `string[]` of Mongo `_id`s              | Permanently removes emails in bin          |

`EmailPayload` fields: `from`, `to`, `subject`, `body`, `date`, `image`, `starred`, `bin`, `type`, `name`.

## Development Tips

- **Hot reload:** Nodemon + Vite provide instant reloads; restart backend if you edit controller signatures.
- **CORS:** Enabled globally in Express; adjust origins in `backend/index.js` if deploying.
- **Error surfacing:** `useApi` resets state before each call; inspect `response` / `error` as needed for UI feedback.
- **Linting:** Run `npm run lint` in `frontend` before commits; backend currently has no linter.

## Testing & Validation

Automated tests are not yet included. Manual smoke testing checklist:

- Compose -> send valid email; check backend console and Mongo collections. To view sent emails, see Sent list.
- Compose -> close without sending; verify draft saved.
- Toggle star state from list row; verify UI refresh.
- Toggle star state from list row: you will see them added/removed from the Starred list
- Select multiple emails, move to bin, then permanently delete from `bin` view.

## Deployment Notes

- Host frontend (Vite build) behind any static host (Vercel, Netlify, S3).
- Deploy backend on Node-compatible host (Render, Railway, Fly.io, etc.) with access to MongoDB + environment secrets.
- Update `API_URL` in the frontend bundle (or use env variables) to point to the deployed API origin.

---



