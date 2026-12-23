# AeroNexus — Smart Passenger Management & Recovery System

**Tagline:** *Smarter Passenger Care. Intelligent Airport Recovery.*

AeroNexus is a futuristic, interactive, full-stack airport passenger management and disruption recovery platform designed for academic demonstration (B.Tech final-year project) and portfolio showcase.

> **Important Demo Disclaimer:** All flight schedules, passenger records, booking references, notifications, and recovery scenarios are **100% fictional simulated data**. No real airline booking systems are connected or modified. Every rebooking recommendation requires explicit **human operator approval**, and risk scoring never infers sensitive medical conditions.

---

## Key Features (12 Interactive Pages)

1. **Home** — Futuristic landing page with animated flight-network visual, live demo stats, AI overview, features, and workflow steps.
2. **Command Dashboard** — Real-time KPI cards, Risk Distribution Donut Chart, Flight Disruption Analytics Bar Chart, Recovery Trend Area Chart, Disruption Alerts feed, and live AI Agent Snapshot.
3. **Passenger Management** — Searchable, filterable, sortable table of fictional passengers with slide-over detail drawer, connection buffer warnings, and quick recovery actions.
4. **Passenger Risk Analysis** — Transparent, explainable 100-point risk scoring engine across 5 documented factors + interactive What-If Risk Calculator.
5. **AI Agent Control Room** — Visual 7-agent communication pipeline (`Monitoring → Flight Analysis → Risk Assessment → Rebooking → Communication → Assistance → Coordinator`) with live sequential execution, progress bars, logs, and unified human-reviewed recommendation.
6. **Smart Rebooking** — Alternative flight matcher comparing departure times, wait duration, open seats, terminal match, and explainable rationale. Supports demo approval & undo.
7. **AI Passenger Chatbot** — *AeroNexus AI Passenger Assistant* with quick-prompt chips, passenger context switching, clear simulated-data labeling, and pluggable LLM API hook.
8. **Notification Center** — Personalized alert generator for 6 notification types (Flight delay, cancellation, gate change, connecting-flight risk, boarding update, alternative recommendation) with inline edit, clipboard copy, delete, and Mark Sent (Demo).
9. **Passenger Assistance Center** — Tracks explicit demo requests across 5 categories (*General, Connection, Mobility, Family, Language*) with priority badges, team assignment, status tracking, and New Request modal.
10. **Disruption Simulator** — Interactive What-If engine (*Delay, Cancellation, Heavy Rainfall, Missed Connection, Gate Change*) that executes the full 7-step recovery pipeline, generates draft alerts, updates KPIs, shows before/after deltas, and supports one-click Reset.
11. **Recovery Reports** — Printable executive briefing with downloadable **PDF** (`jsPDF` + `jspdf-autotable`), **CSV**, and **JSON** exports.
12. **About Project** — Architecture diagram, responsible AI guardrails, and FastAPI endpoint reference.

---

## Architecture Diagram

```mermaid
flowchart TD
    UI["React.js + Vite + Tailwind + Recharts + jsPDF\n(12 Interactive Pages + LocalStorage Persistence)"]
    API["Python FastAPI REST Gateway\n(/api/dashboard, /passengers, /agents/run, /simulate, /reports/csv)"]
    MA["LangGraph-Ready 7-Agent Orchestrator\nMonitoring -> Flight Analysis -> Risk Engine -> Rebooking -> Comms -> Assistance -> Coordinator"]
    HITL["Human Operator Approval Gate\n(No auto-rebooking • Demo data only)"]
    DB["SQLAlchemy 2.0 ORM\n(SQLite Demo -> PostgreSQL Ready via DATABASE_URL)"]

    UI <-->|"Optional REST Sync (Standalone Local Demo Default)"| API
    API --> MA
    MA --> HITL
    API --> DB
```

---

## Transparent Risk Scoring Formula (0–100)

| Factor | Max Points | Logic |
| --- | ---: | --- |
| Flight Delay Duration | 35 | 0 (on time) up to 35 (≥120m delay or cancelled) |
| Available Connection Buffer | 35 | Scheduled buffer − delay vs 60 min MCT |
| Connecting-Flight Departure Urgency | 10 | Tighter onward departure window scores higher |
| Alternative Flight Availability | 10 | Fewer open demo seats on same route increases risk |
| Explicit Assistance Requirement | 10 | Only explicitly provided demo requests (never inferred) |

**Tiers:** `CRITICAL` (75–100) • `HIGH` (50–74) • `MEDIUM` (25–49) • `LOW` (0–24)

---

## Folder Structure

```text
Terminal/
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── src/
│       ├── components/         # Logo, AppLayout (sidebar/topbar), UIPrimitives, Toasts
│       ├── context/            # AeroNexusContext (persistent localStorage state + 7-agent runner)
│       ├── data/               # Fictional seed dataset (flights, passengers, assistance, alerts)
│       ├── pages/              # All 12 interactive pages
│       ├── services/           # Optional FastAPI client hook
│       └── utils/              # Explainable risk, rebooking, chatbot, notifications, PDF/CSV export
├── backend/
│   ├── requirements.txt
│   ├── .env.example
│   └── app/
│       ├── main.py             # FastAPI REST endpoints
│       ├── database.py         # SQLAlchemy 2.0 setup (SQLite/PostgreSQL)
│       ├── models.py           # ORM tables
│       ├── schemas.py          # Pydantic v2 schemas
│       ├── seed_data.py        # Demo fixtures
│       └── services/           # risk_engine, rebooking, notifications, chatbot, agents (LangGraph-ready)
└── README.md
```

---

## Getting Started

### Prerequisites
- **Node.js 18+** and **npm** (for the React + Vite frontend)
- **Python 3.10+** (for the FastAPI backend)

On Windows, you can install both via `winget`:
```powershell
winget install OpenJS.NodeJS.LTS
winget install Python.Python.3.12
```

### 1. Start the Frontend (React + Vite)

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.
*(The frontend includes full local persistence and local AI simulation, so every single page and feature works immediately even before starting the backend.)*

### 2. Start the Backend (Python FastAPI)

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload --port 8000
```

Interactive Swagger API docs will be available at `http://127.0.0.1:8000/docs`.

### 3. Optional PostgreSQL & LLM Integration

- **PostgreSQL:** Update `DATABASE_URL` in `backend/.env` to `postgresql://user:password@localhost:5432/aeronexus` and uncomment `psycopg2-binary` in `requirements.txt`.
- **LangGraph / Real LLMs:** Replace the local `execute()` method inside each `BaseRecoveryAgent` subclass in `backend/app/services/agents.py` and configure `LLM_PROVIDER` / `LLM_API_KEY` in `backend/.env` for `backend/app/services/chatbot.py`.

---

## FastAPI REST Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Service health & demo mode status |
| `GET` | `/api/state` | Full current demo state |
| `GET` | `/api/dashboard` | KPI counts, risk distribution, flight list |
| `GET` | `/api/passengers` | Search & filter passengers (`search`, `flight`, `risk`) |
| `GET` | `/api/risk/analyze` | Recompute & return explainable risk scores |
| `POST` | `/api/agents/run` | Execute 7-agent pipeline sequentially |
| `GET` | `/api/rebooking/{passenger_id}` | Ranked alternative flight options |
| `POST` | `/api/rebooking/approve` | Record human-approved demo rebooking |
| `POST` | `/api/chatbot` | AeroNexus AI Passenger Assistant query |
| `GET` | `/api/notifications` | List notification queue |
| `POST` | `/api/notifications/generate` | Generate personalized notification draft |
| `GET` | `/api/assistance` | List explicit assistance requests |
| `POST` | `/api/assistance` | Create assistance request |
| `PATCH` | `/api/assistance/{request_id}` | Update status / team / resolution note |
| `POST` | `/api/simulate` | Run interactive disruption scenario |
| `POST` | `/api/reset` | Restore baseline fictional demo dataset |
| `GET` | `/api/reports/summary` | JSON executive report summary |
| `GET` | `/api/reports/csv` | Downloadable passenger recovery CSV |
