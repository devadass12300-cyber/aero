"""Transparent, explainable passenger connection risk scoring engine (demo logic)."""

from typing import Dict, List, Optional
from ..schemas import RiskAssessmentResult, RiskFactor

MIN_SAFE_BUFFER_MINUTES = 60


def assess_passenger_risk(passenger: Dict, flight: Optional[Dict], alternative_seats: int = 10) -> RiskAssessmentResult:
    """Calculate an explainable 0-100 risk score without inferring sensitive conditions."""
    delay = int(flight.get("delay_minutes", 0)) if flight else 0
    flight_status = (flight.get("status") if flight else passenger.get("status", "On Time")) or "On Time"
    conn_time = passenger.get("connection_time_minutes")
    has_connection = bool(passenger.get("connecting_flight")) and conn_time is not None
    assistance_req = passenger.get("assistance_required") or "None"

    factors: List[RiskFactor] = []

    # 1. Flight Delay Duration (max 35)
    if flight_status == "Cancelled":
        delay_pts = 35
        delay_detail = "Origin flight marked Cancelled (simulated disruption)."
    elif delay >= 120:
        delay_pts = 35
        delay_detail = f"Severe delay of {delay} min (>= 120 min threshold)."
    elif delay >= 75:
        delay_pts = 28
        delay_detail = f"Major delay of {delay} min (75-119 min)."
    elif delay >= 40:
        delay_pts = 18
        delay_detail = f"Moderate delay of {delay} min (40-74 min)."
    elif delay >= 15:
        delay_pts = 9
        delay_detail = f"Minor delay of {delay} min (15-39 min)."
    else:
        delay_pts = 0
        delay_detail = f"Operating normally ({delay} min delay)."
    factors.append(RiskFactor(factor="Flight Delay Duration", points=delay_pts, max_points=35, detail=delay_detail))

    # 2. Effective Connection Buffer (max 35)
    effective_buffer: Optional[int] = None
    if not has_connection:
        buf_pts = 0
        buf_detail = "Direct itinerary (no connecting flight risk)."
    else:
        effective_buffer = int(conn_time) - delay
        if flight_status == "Cancelled" or effective_buffer <= 0:
            buf_pts = 35
            buf_detail = f"Missed connection projected (buffer {effective_buffer} min vs {MIN_SAFE_BUFFER_MINUTES} min MCT)."
        elif effective_buffer < 30:
            buf_pts = 28
            buf_detail = f"Critically tight buffer ({effective_buffer} min remaining)."
        elif effective_buffer < MIN_SAFE_BUFFER_MINUTES:
            buf_pts = 19
            buf_detail = f"Below safe {MIN_SAFE_BUFFER_MINUTES} min transfer buffer ({effective_buffer} min)."
        elif effective_buffer < 90:
            buf_pts = 10
            buf_detail = f"Moderate buffer ({effective_buffer} min); monitor inbound arrival."
        else:
            buf_pts = 2
            buf_detail = f"Healthy buffer ({effective_buffer} min remaining)."
    factors.append(RiskFactor(factor="Available Connection Buffer", points=buf_pts, max_points=35, detail=buf_detail))

    # 3. Connecting Flight Departure Urgency (max 10)
    if has_connection and effective_buffer is not None and effective_buffer < 45:
        urg_pts = 10
        urg_detail = "Connecting flight departs shortly; minimal recovery window."
    elif has_connection and effective_buffer is not None and effective_buffer < 90:
        urg_pts = 6
        urg_detail = "Connecting flight departs within 90 min effective window."
    elif has_connection:
        urg_pts = 2
        urg_detail = "Adequate lead time before connecting departure."
    else:
        urg_pts = 0
        urg_detail = "No onward departure window constraint."
    factors.append(RiskFactor(factor="Connecting-Flight Departure Urgency", points=urg_pts, max_points=10, detail=urg_detail))

    # 4. Alternative Flight Availability (max 10)
    if alternative_seats <= 3:
        alt_pts = 10
        alt_detail = f"Scarce seat capacity ({alternative_seats} demo seats across alternatives)."
    elif alternative_seats <= 10:
        alt_pts = 6
        alt_detail = f"Limited seats ({alternative_seats} demo seats available)."
    else:
        alt_pts = 2 if delay > 0 else 0
        alt_detail = f"Good alternative capacity ({alternative_seats} demo seats available)."
    factors.append(RiskFactor(factor="Alternative Flight Availability", points=alt_pts, max_points=10, detail=alt_detail))

    # 5. Explicitly Recorded Assistance Requirements (max 10)
    if assistance_req != "None":
        ast_pts = 10 if delay >= 30 or flight_status == "Cancelled" else 5
        ast_detail = f"Explicit demo request on file: '{assistance_req}' (no sensitive inference)."
    else:
        ast_pts = 0
        ast_detail = "No explicit assistance request on file."
    factors.append(RiskFactor(factor="Explicit Assistance Requirement", points=ast_pts, max_points=10, detail=ast_detail))

    total = min(100, sum(f.points for f in factors))
    if total >= 75:
        level = "CRITICAL"
        summary = "Very high probability of missed connection or urgent operator assistance needed."
    elif total >= 50:
        level = "HIGH"
        summary = "Limited connection window or significant disruption; prepare recovery options."
    elif total >= 25:
        level = "MEDIUM"
        summary = "Moderate disruption possibility; monitor schedule and send advisory."
    else:
        level = "LOW"
        summary = "Minimal immediate disruption risk under current simulated schedule."

    return RiskAssessmentResult(
        passenger_id=passenger["id"],
        passenger_name=passenger["name"],
        score=total,
        level=level,
        effective_buffer_minutes=effective_buffer,
        factors=factors,
        summary=summary,
        is_demo_scoring=True,
    )
