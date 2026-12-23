"""FastAPI entrypoint for AeroNexus - Smart Passenger Management & Recovery System."""

import csv
import io
import os
from datetime import datetime
from typing import Dict, List, Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse

from .database import Base, engine
from .schemas import (
    AssistanceCreateRequest,
    AssistanceUpdateRequest,
    ChatRequest,
    NotificationGenerateRequest,
    RebookingApproveRequest,
    SimulationRequest,
)
from .seed_data import ASSISTANCE_SEED, FLIGHTS_SEED, NOTIFICATIONS_SEED, PASSENGERS_SEED
from .services.agents import run_multi_agent_pipeline
from .services.chatbot import answer_passenger_query
from .services.notifications import generate_notification
from .services.rebooking import find_rebooking_options
from .services.risk_engine import assess_passenger_risk

# Ensure database tables exist when using SQLAlchemy/PostgreSQL
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AeroNexus API",
    description="AI-powered smart passenger management & recovery platform (demo mode with LangGraph-ready multi-agent architecture).",
    version="1.0.0",
)

cors_origins = os.getenv("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in cors_origins] + ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _fresh_state() -> Dict:
    import copy
    flights = copy.deepcopy(FLIGHTS_SEED)
    passengers = copy.deepcopy(PASSENGERS_SEED)
    assistance = copy.deepcopy(ASSISTANCE_SEED)
    notifications = copy.deepcopy(NOTIFICATIONS_SEED)
    state = {
        "flights": flights,
        "passengers": passengers,
        "assistance": assistance,
        "notifications": notifications,
        "last_agent_run": None,
        "disruption_history": [],
    }
    _recompute_all_risks(state)
    return state


def _recompute_all_risks(state: Dict) -> None:
    flights_map = {f["flight_number"]: f for f in state["flights"]}
    for p in state["passengers"]:
        alt_seats = sum(
            f.get("available_seats", 0) for f in state["flights"]
            if f.get("origin") == p["origin"] and f.get("destination") == p["destination"]
            and f.get("flight_number") != p["flight_number"] and f.get("status") != "Cancelled"
        )
        res = assess_passenger_risk(p, flights_map.get(p["flight_number"]), alt_seats)
        p["risk_score"] = res.score
        p["risk_level"] = res.level
        p["risk_factors"] = [f.model_dump() for f in res.factors]
        p["effective_buffer_minutes"] = res.effective_buffer_minutes
        p["risk_summary"] = res.summary


STORE: Dict = _fresh_state()


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "AeroNexus API", "mode": "demo_simulation", "database_ready": True}


@app.get("/api/state")
def get_full_state():
    return STORE


@app.get("/api/dashboard")
def get_dashboard():
    pax = STORE["passengers"]
    ast = STORE["assistance"]
    risk_counts = {"CRITICAL": 0, "HIGH": 0, "MEDIUM": 0, "LOW": 0}
    for p in pax:
        risk_counts[p["risk_level"]] = risk_counts.get(p["risk_level"], 0) + 1
    return {
        "total_passengers": len(pax),
        "affected_passengers": sum(1 for p in pax if p["status"] in ("Affected", "At Risk", "Missed Connection")),
        "critical_risk": risk_counts["CRITICAL"],
        "missed_connection_risks": sum(1 for p in pax if p.get("effective_buffer_minutes") is not None and p["effective_buffer_minutes"] < 30),
        "successfully_assisted": sum(1 for p in pax if p["status"] in ("Assisted", "Rebooked (Demo)")),
        "pending_assistance": sum(1 for a in ast if a["status"] != "Resolved"),
        "risk_distribution": risk_counts,
        "flights": STORE["flights"],
    }


@app.get("/api/passengers")
def list_passengers(search: Optional[str] = None, flight: Optional[str] = None, risk: Optional[str] = None):
    results = STORE["passengers"]
    if search:
        s = search.lower()
        results = [p for p in results if s in p["name"].lower() or s in p["id"].lower() or s in p["flight_number"].lower() or s in p["destination"].lower()]
    if flight:
        results = [p for p in results if p["flight_number"] == flight]
    if risk:
        results = [p for p in results if p["risk_level"] == risk.upper()]
    return {"items": results, "total": len(results), "demo_data": True}


@app.get("/api/risk/analyze")
def analyze_all_risks():
    _recompute_all_risks(STORE)
    return {
        "passengers": [
            {
                "id": p["id"], "name": p["name"], "flight_number": p["flight_number"],
                "risk_score": p["risk_score"], "risk_level": p["risk_level"],
                "effective_buffer_minutes": p.get("effective_buffer_minutes"),
                "risk_factors": p.get("risk_factors", []), "risk_summary": p.get("risk_summary", ""),
            }
            for p in sorted(STORE["passengers"], key=lambda x: -x["risk_score"])
        ],
        "formula": "Delay (35) + Connection Buffer (35) + Departure Urgency (10) + Alt Availability (10) + Explicit Assistance (10) = 100",
    }


@app.post("/api/agents/run")
def run_agents():
    result = run_multi_agent_pipeline(STORE["flights"], STORE["passengers"], STORE["assistance"])
    STORE["last_agent_run"] = result
    return result


@app.get("/api/rebooking/{passenger_id}")
def get_rebooking_options(passenger_id: str):
    pax = next((p for p in STORE["passengers"] if p["id"] == passenger_id), None)
    if not pax:
        raise HTTPException(status_code=404, detail="Passenger not found")
    flight = next((f for f in STORE["flights"] if f["flight_number"] == pax["flight_number"]), None)
    options = find_rebooking_options(pax, flight, STORE["flights"])
    return {"passenger": pax, "options": [o.model_dump() for o in options], "human_approval_required": True}


@app.post("/api/rebooking/approve")
def approve_rebooking(req: RebookingApproveRequest):
    pax = next((p for p in STORE["passengers"] if p["id"] == req.passenger_id), None)
    if not pax:
        raise HTTPException(status_code=404, detail="Passenger not found")
    pax["approved_rebooking_flight"] = req.alternative_flight_number
    pax["status"] = "Rebooked (Demo)"
    return {"status": "approved_demo_only", "passenger": pax, "note": "Human operator approval recorded in demo. Real bookings are never modified."}


@app.post("/api/chatbot")
def chat(req: ChatRequest):
    pax = next((p for p in STORE["passengers"] if p["id"] == req.passenger_id), None) if req.passenger_id else STORE["passengers"][0]
    flight = next((f for f in STORE["flights"] if f["flight_number"] == pax["flight_number"]), None) if pax else None
    alts = [o.model_dump() for o in find_rebooking_options(pax, flight, STORE["flights"])] if pax and flight else []
    return answer_passenger_query(req.message, pax, flight, alts)


@app.get("/api/notifications")
def list_notifications():
    return {"items": STORE["notifications"]}


@app.post("/api/notifications/generate")
def create_notification(req: NotificationGenerateRequest):
    pax = next((p for p in STORE["passengers"] if p["id"] == req.passenger_id), None)
    if not pax:
        raise HTTPException(status_code=404, detail="Passenger not found")
    flight = next((f for f in STORE["flights"] if f["flight_number"] == pax["flight_number"]), None)
    note = generate_notification(pax, flight, req.notification_type, req.tone)
    STORE["notifications"].insert(0, note)
    return note


@app.get("/api/assistance")
def list_assistance():
    return {"items": STORE["assistance"]}


@app.post("/api/assistance")
def create_assistance(req: AssistanceCreateRequest):
    pax = next((p for p in STORE["passengers"] if p["id"] == req.passenger_id), None)
    if not pax:
        raise HTTPException(status_code=404, detail="Passenger not found")
    new_req = {
        "id": f"AST-{500 + len(STORE['assistance']) + 1}",
        "passenger_id": pax["id"],
        "passenger_name": pax["name"],
        "flight_number": pax["flight_number"],
        "category": req.category,
        "priority": req.priority,
        "description": req.description,
        "assigned_team": req.assigned_team or "Passenger Care Desk",
        "status": "Pending",
        "resolution_note": "",
        "created_at": datetime.now().strftime("%Y-%m-%d %H:%M"),
    }
    STORE["assistance"].insert(0, new_req)
    pax["assistance_required"] = req.category
    pax["assistance_status"] = "Pending"
    _recompute_all_risks(STORE)
    return new_req


@app.patch("/api/assistance/{request_id}")
def update_assistance(request_id: str, req: AssistanceUpdateRequest):
    item = next((a for a in STORE["assistance"] if a["id"] == request_id), None)
    if not item:
        raise HTTPException(status_code=404, detail="Assistance request not found")
    item["status"] = req.status
    if req.resolution_note is not None:
        item["resolution_note"] = req.resolution_note
    if req.assigned_team is not None:
        item["assigned_team"] = req.assigned_team
    return item


@app.post("/api/simulate")
def simulate_disruption(req: SimulationRequest):
    target_flights = [
        f for f in STORE["flights"]
        if not f["is_alternative"] and (not req.target_flight or f["flight_number"] == req.target_flight)
    ]
    for f in target_flights:
        if req.scenario == "cancellation":
            f["status"] = "Cancelled"
            f["delay_minutes"] = max(f["delay_minutes"], 180)
            f["disruption_reason"] = req.notes or "Simulated cancellation event (demo)"
        elif req.scenario == "rainfall":
            f["status"] = "Delayed"
            f["delay_minutes"] = max(f["delay_minutes"], req.delay_minutes or 75)
            f["disruption_reason"] = req.notes or "Heavy rainfall & low visibility hold (demo)"
        elif req.scenario == "gate_change":
            f["status"] = "Gate Changed"
            f["gate"] = f["terminal"] + "-G28"
            f["disruption_reason"] = req.notes or "Simulated gate reassignment (demo)"
        elif req.scenario == "missed_connection":
            f["status"] = "Delayed"
            f["delay_minutes"] = max(f["delay_minutes"], 110)
            f["disruption_reason"] = req.notes or "Severe inbound delay causing missed connections (demo)"
        else:
            f["status"] = "Delayed"
            f["delay_minutes"] = max(f["delay_minutes"], req.delay_minutes)
            f["disruption_reason"] = req.notes or f"Simulated +{req.delay_minutes} min delay (demo)"

    affected_pax = [
        p for p in STORE["passengers"]
        if not req.target_flight or p["flight_number"] == req.target_flight
    ][: req.affected_count]
    for p in affected_pax:
        p["status"] = "Missed Connection" if req.scenario in ("cancellation", "missed_connection") else "At Risk"

    _recompute_all_risks(STORE)
    agent_run = run_multi_agent_pipeline(STORE["flights"], STORE["passengers"], STORE["assistance"])
    STORE["last_agent_run"] = agent_run
    STORE["disruption_history"].insert(0, {
        "scenario": req.scenario,
        "target_flight": req.target_flight or "ALL",
        "affected_count": len(affected_pax),
        "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
    })
    return {"status": "simulated", "affected_count": len(affected_pax), "agent_run": agent_run, "dashboard": get_dashboard()}


@app.post("/api/reset")
def reset_demo():
    global STORE
    STORE = _fresh_state()
    return {"status": "reset", "message": "Demo dataset restored to baseline."}


@app.get("/api/reports/summary")
def report_summary():
    return {
        "generated_at": datetime.now().isoformat(),
        "disclaimer": "All data is fictional demo data. Human approval required before any operational action.",
        "dashboard": get_dashboard(),
        "notifications_total": len(STORE["notifications"]),
        "assistance_total": len(STORE["assistance"]),
        "high_risk_passengers": [p for p in STORE["passengers"] if p["risk_level"] in ("CRITICAL", "HIGH")],
    }


@app.get("/api/reports/csv")
def export_csv():
    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow(["Passenger ID", "Name", "Flight", "Route", "Connecting Flight", "Scheduled Departure", "Connection Buffer (min)", "Status", "Risk Score", "Risk Level", "Assistance"])
    for p in STORE["passengers"]:
        writer.writerow([
            p["id"], p["name"], p["flight_number"], f"{p['origin']}-{p['destination']}",
            p.get("connecting_flight") or "Direct", p["scheduled_departure"],
            p.get("effective_buffer_minutes") if p.get("effective_buffer_minutes") is not None else "N/A",
            p["status"], p["risk_score"], p["risk_level"], p["assistance_required"],
        ])
    buf.seek(0)
    return StreamingResponse(iter([buf.getvalue()]), media_type="text/csv", headers={"Content-Disposition": "attachment; filename=aeronexus_recovery_report.csv"})
