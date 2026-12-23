"""Pydantic v2 request and response schemas for AeroNexus API."""

from typing import Any, Dict, List, Optional
from pydantic import BaseModel, Field


class RiskFactor(BaseModel):
    factor: str
    points: int
    max_points: int
    detail: str


class RiskAssessmentResult(BaseModel):
    passenger_id: str
    passenger_name: str
    score: int
    level: str
    effective_buffer_minutes: Optional[int]
    factors: List[RiskFactor]
    summary: str
    is_demo_scoring: bool = True


class RebookingOption(BaseModel):
    option_id: str
    flight_number: str
    airline: str
    origin: str
    destination: str
    scheduled_departure: str
    scheduled_arrival: str
    gate: str
    terminal: str
    available_seats: int
    wait_time_minutes: int
    feasibility: str
    match_score: int
    rationale: str


class SimulationRequest(BaseModel):
    scenario: str = Field(..., description="delay | cancellation | rainfall | missed_connection | gate_change")
    target_flight: Optional[str] = None
    delay_minutes: int = Field(60, ge=0, le=360)
    affected_count: int = Field(8, ge=1, le=50)
    notes: Optional[str] = None


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=1000)
    passenger_id: Optional[str] = None


class ChatResponse(BaseModel):
    reply: str
    intent: str
    source_label: str
    confirmed_airline_data: bool = False
    suggestions: List[str]
    metadata: Dict[str, Any] = {}


class NotificationGenerateRequest(BaseModel):
    passenger_id: str
    notification_type: str
    tone: str = "Empathetic"


class AssistanceCreateRequest(BaseModel):
    passenger_id: str
    category: str
    priority: str
    description: str
    assigned_team: Optional[str] = None


class AssistanceUpdateRequest(BaseModel):
    status: str
    resolution_note: Optional[str] = None
    assigned_team: Optional[str] = None


class RebookingApproveRequest(BaseModel):
    passenger_id: str
    alternative_flight_number: str
    operator_note: Optional[str] = None
