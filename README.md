# TaskFlow — Task Manager

A clean, full-stack task management app with Kanban-style board, authentication, and task CRUD.

**Live Demo:** [Frontend on Vercel](https://your-app.vercel.app) · [Backend on Render](https://your-backend.onrender.com)

**GitHub:** https://github.com/YOUR_USERNAME/taskflow

---

## Features

- **Auth** — Register & Login with JWT (7-day tokens, bcrypt hashed passwords)
- **Tasks** — Create, edit, delete tasks with title, description, and stage
- **Kanban Board** — Three columns: To Do, In Progress, Done
- **Quick Move** — Prev/Next stage buttons on each card
- **Search** — Live filter across all tasks
- **Responsive** — Works on mobile, tablet, desktop
- **Loading & Error States** — Spinner on all async operations, toast notifications

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite, React Router v6 |
| Backend | Node.js + Express |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Storage | In-memory (Map) — easily swappable to MongoDB/Postgres |
| Frontend Deploy | Vercel |
| Backend Deploy | Render |

---

## Local Setup

### Prerequisites
- Node.js 18+

### Backend

```bash
cd backend
cp .env.example .env       # Edit JWT_SECRET and FRONTEND_URL
npm install
node src/index.js          # Runs on http://localhost:4000
```

### Frontend

```bash
cd frontend
cp .env.example .env       # Set VITE_API_URL=http://localhost:4000
npm install
npm run dev                # Runs on http://localhost:5173
```

---

## Deployment

### Frontend → Vercel

1. Push repo to GitHub
2. Import in [vercel.com](https://vercel.com)
3. **Root Directory:** `frontend`
4. **Build Command:** `npm run build`
5. **Output Directory:** `dist`
6. **Environment Variable:** `VITE_API_URL` = your Render backend URL

### Backend → Render

1. Create a new **Web Service** on [render.com](https://render.com)
2. **Root Directory:** `backend`
3. **Build Command:** `npm install`
4. **Start Command:** `node src/index.js`
5. **Environment Variables:**
   - `JWT_SECRET` = (any strong random string)
   - `FRONTEND_URL` = your Vercel URL
   - `NODE_ENV` = `production`

---

## API Reference

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login, returns JWT |

All task routes require `Authorization: Bearer <token>` header.

### Tasks
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all user's tasks |
| POST | `/api/tasks` | Create task |
| PATCH | `/api/tasks/:id` | Update task (title/desc/stage) |
| DELETE | `/api/tasks/:id` | Delete task |

**Task stages:** `todo` | `in_progress` | `done`

---

## Assumptions & Tradeoffs

### Storage — In-Memory vs Database
**Decision:** In-memory Maps instead of a real database.  
**Why:** Keeps the project self-contained with zero infra setup. A Render free-tier instance is sufficient for demo/evaluation. The store module is isolated — replacing it with a MongoDB/Postgres adapter requires changes in only one file (`store.js` + routes).  
**Tradeoff:** Data resets on server restart. Not suitable for production.

### Auth — JWT vs Sessions
**Decision:** Stateless JWT with 7-day expiry.  
**Why:** No session store needed; works naturally with a stateless serverless/Render deployment. Simple to implement and test.  
**Tradeoff:** No token revocation (logout is client-side only). Acceptable for a task manager MVP.

### No Drag-and-Drop
**Decision:** Quick move buttons (← Prev / Next →) instead of DnD.  
**Why:** Fully functional with zero dependency overhead. DnD libraries (react-beautiful-dnd, dnd-kit) add significant complexity and bundle size.  
**Tradeoff:** Less "flashy" but more accessible and keyboard-friendly.

### No Database Schema Migrations
Since we're using in-memory storage, there's nothing to migrate. If switching to a real DB, Prisma or Knex migrations would be the next step.

### AI Tools Used
This project was built with AI assistance (Claude). Per the assignment requirements, the backend is fully implemented with:
- Express REST API
- JWT-based authentication
- Isolated storage layer
- CORS, input validation, ownership checks on all task operations

---

## Project Structure

```
taskflow/
├── backend/
│   └── src/
│       ├── index.js         # Express app entry
│       ├── store.js         # In-memory data store
│       ├── middleware/
│       │   └── auth.js      # JWT verification middleware
│       └── routes/
│           ├── auth.js      # Register / Login
│           └── tasks.js     # Task CRUD
└── frontend/
    └── src/
        ├── App.jsx          # Router + providers
        ├── api.js           # Fetch wrapper
        ├── context/
        │   ├── AuthContext  # User state, login/register/logout
        │   └── ToastContext # Toast notifications
        ├── hooks/
        │   └── useTasks     # Task fetch/create/update/delete
        ├── pages/
        │   ├── AuthPage     # Login + Register
        │   └── Dashboard    # Kanban board
        └── components/
            ├── TaskCard     # Individual task card
            └── TaskModal    # Create/Edit modal
```

---

## Screenshots

> Add screenshots after deployment.

---

*Built for the TaskFlow Intern Assignment — Lohith (1CD22IS089)*
