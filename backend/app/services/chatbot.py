"""AeroNexus AI Passenger Assistant (local demo engine with optional LLM hook)."""

import os
from typing import Dict, List, Optional
from ..schemas import ChatResponse


DEFAULT_SUGGESTIONS = [
    "Why is my flight delayed?",
    "How can I check my connecting flight?",
    "What happens if I miss my connecting flight?",
    "Can I get an alternative flight?",
    "Where can I find my updated gate?",
    "What assistance is available?",
]


def _llm_integration_available() -> bool:
    return bool(os.getenv("LLM_API_KEY") and os.getenv("LLM_PROVIDER", "local_demo") != "local_demo")


def answer_passenger_query(
    message: str,
    passenger: Optional[Dict] = None,
    flight: Optional[Dict] = None,
    alternatives: Optional[List[Dict]] = None,
) -> ChatResponse:
    q = message.lower()
    pax_name = passenger["name"] if passenger else "there"
    flt_no = flight["flight_number"] if flight else (passenger["flight_number"] if passenger else "your flight")
    delay = flight["delay_minutes"] if flight else 0
    gate = flight["gate"] if flight else (passenger["gate"] if passenger else "the terminal display board")
    reason = (flight.get("disruption_reason") if flight else None) or "simulated operational holding"
    conn = passenger.get("connecting_flight") if passenger else None
    conn_time = passenger.get("connection_time_minutes") if passenger else None

    if any(k in q for k in ["delay", "why", "late", "cancelled", "cancel"]):
        if flight and flight.get("status") == "Cancelled":
            reply = (
                f"Hi {pax_name}. In our **simulated demo schedule**, flight **{flt_no}** is marked **Cancelled** "
                f"due to: {reason}. Please verify confirmed status with airline staff or terminal monitors before taking action."
            )
        elif delay > 0:
            reply = (
                f"Hi {pax_name}. In the **simulated demo dataset**, flight **{flt_no}** is delayed by **{delay} minutes** "
                f"({reason}). This is simulated data for demonstration and is not confirmed live airline information."
            )
        else:
            reply = (
                f"Hi {pax_name}. In our **simulated demo dataset**, **{flt_no}** currently shows **On Time** (0 min delay). "
                "Always double-check official airline announcements for confirmed schedules."
            )
        intent = "flight_delay"
    elif any(k in q for k in ["miss", "missed"]):
        reply = (
            f"If you miss your connecting flight {conn or '(onward leg)'}, AeroNexus flags your itinerary as **High/Critical risk** "
            "and prepares feasible alternative flights for **human operator review**. No booking is automatically changed. "
            "In real operations, please visit the airline transfer desk or app to confirm rebooking."
        )
        intent = "missed_connection"
    elif any(k in q for k in ["connect", "transfer", "buffer", "onward"]):
        if conn and conn_time is not None:
            eff = conn_time - delay
            status = "at risk" if eff < 60 else "currently feasible"
            reply = (
                f"Based on **demo data** for **{pax_name}**, your onward connection **{conn}** has a scheduled buffer of "
                f"**{conn_time} min**; after the **{delay} min** simulated delay, your effective buffer is **{eff} min** "
                f"({status} vs 60 min minimum transfer guidance)."
            )
        else:
            reply = (
                "You can check your connecting flight inside the **Passenger Management** or **Risk Analysis** view using your "
                "demo Passenger ID or Booking Reference. Official airline gate screens always hold the confirmed status."
            )
        intent = "connection_check"
    elif any(k in q for k in ["alternative", "rebook", "another flight", "switch"]):
        if alternatives:
            top = alternatives[0]
            reply = (
                f"In our **sample schedule**, the top proposed alternative for **{flt_no}** is **{top['flight_number']}** "
                f"({top['airline']}) departing **{top['scheduled_departure']}** from Gate **{top['gate']}** "
                f"({top['available_seats']} demo seats). Operator approval is required before any rebooking."
            )
        else:
            reply = (
                "Alternative sample flights can be compared in the **Smart Rebooking** module. "
                "All proposals are **human-in-the-loop recommendations** and never modify real airline reservations."
            )
        intent = "rebooking"
    elif any(k in q for k in ["gate", "terminal", "where", "boarding"]):
        reply = (
            f"In the **simulated demo feed**, flight **{flt_no}** is currently assigned to Gate **{gate}**. "
            "Gate assignments can change rapidly during disruptions, so please confirm on airport terminal monitors."
        )
        intent = "gate_info"
    elif any(k in q for k in ["assist", "help", "wheelchair", "mobility", "family", "language"]):
        reply = (
            "AeroNexus supports five demo assistance categories: **General assistance**, **Connection assistance**, "
            "**Mobility assistance**, **Family assistance**, and **Language support**. "
            "Requests are submitted explicitly in the **Passenger Assistance Center** (we never infer sensitive needs)."
        )
        intent = "assistance"
    else:
        reply = (
            f"I'm the **AeroNexus AI Passenger Assistant** (running in **local demo mode**). I can help explain simulated "
            f"flight delays, connection buffers for **{flt_no}**, alternative schedule options, gate updates, and assistance requests. "
            "Try one of the quick questions below!"
        )
        intent = "general"

    return ChatResponse(
        reply=reply,
        intent=intent,
        source_label="Simulated Demo Response (LLM integration hook ready)" if not _llm_integration_available() else "Configured LLM Provider",
        confirmed_airline_data=False,
        suggestions=DEFAULT_SUGGESTIONS,
        metadata={"passenger_id": passenger["id"] if passenger else None, "flight_number": flt_no},
    )
