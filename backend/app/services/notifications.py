"""Personalized passenger notification generator (local demo engine)."""

from datetime import datetime
from typing import Dict, Optional


def generate_notification(passenger: Dict, flight: Optional[Dict], notification_type: str, tone: str = "Empathetic") -> Dict:
    name = passenger.get("name", "Valued Passenger")
    flight_no = passenger.get("flight_number", "N/A")
    route = f"{passenger.get('origin', '')} → {passenger.get('destination', '')}"
    gate = (flight.get("gate") if flight else passenger.get("gate")) or "TBD"
    delay = int(flight.get("delay_minutes", 0)) if flight else 0
    reason = (flight.get("disruption_reason") if flight else None) or "Operational schedule adjustment (demo)"
    conn = passenger.get("connecting_flight")

    salutation = f"Dear {name}," if tone != "Concise" else f"Hello {name},"
    closing = (
        "Thank you for your patience. Our ground team is ready to help."
        if tone == "Empathetic"
        else "Please review airport displays for confirmed updates."
        if tone == "Formal"
        else "AeroNexus Demo Ops."
    )

    templates = {
        "Flight delay": (
            f"DEMO: Flight {flight_no} Delay Update",
            f"{salutation} flight {flight_no} ({route}) is currently experiencing a simulated delay of {delay} minutes due to {reason}. Please remain near Gate {gate} for confirmed airline announcements. {closing}",
            "Monitor departure screens and check connection buffer if transferring.",
        ),
        "Flight cancellation": (
            f"DEMO: Flight {flight_no} Cancellation Notice",
            f"{salutation} we regret to inform you that demo flight {flight_no} ({route}) has been marked cancelled ({reason}). No booking has been altered automatically. Our recovery desk has prepared alternative schedule proposals for your review. {closing}",
            "Proceed to the nearest AeroNexus Rebooking Desk or await operator approval.",
        ),
        "Gate change": (
            f"DEMO: Gate Change for {flight_no}",
            f"{salutation} departure gate for demo flight {flight_no} ({route}) has been updated to Gate {gate}. Please allow extra walking time to reach the new gate. {closing}",
            f"Proceed to Gate {gate} at least 40 minutes before departure.",
        ),
        "Connecting-flight risk": (
            f"DEMO: Connection Risk Alert for {flight_no}",
            f"{salutation} due to a {delay}-minute delay on {flight_no}, your onward connection {conn or 'itinerary'} may be at risk. Our transfer team is reviewing feasible backup options pending human approval. {closing}",
            "Visit Transfer Desk Alpha upon arrival for expedited guidance.",
        ),
        "Boarding update": (
            f"DEMO: Boarding Update for {flight_no}",
            f"{salutation} demo flight {flight_no} ({route}) is preparing for updated boarding at Gate {gate}. Please keep your boarding pass ready and listen for priority zone calls. {closing}",
            f"Assemble at Gate {gate} and follow crew boarding announcements.",
        ),
        "Alternative flight recommendation": (
            f"DEMO: Proposed Alternative Option for {flight_no}",
            f"{salutation} to help protect your journey on {route}, AeroNexus has identified a feasible alternative flight proposal for operator review. Your original ticket remains unchanged until you and an airline agent approve. {closing}",
            "Review alternative options with the recovery desk to approve or decline.",
        ),
    }

    subject, message, next_step = templates.get(notification_type, templates["Flight delay"])
    return {
        "id": f"NTF-{int(datetime.now().timestamp() * 1000) % 90000 + 10000}",
        "passenger_id": passenger["id"],
        "passenger_name": name,
        "flight_number": flight_no,
        "notification_type": notification_type,
        "subject": subject,
        "message": message,
        "reason": reason,
        "next_step": next_step,
        "status": "Draft",
        "created_at": datetime.now().strftime("%Y-%m-%d %H:%M"),
    }
