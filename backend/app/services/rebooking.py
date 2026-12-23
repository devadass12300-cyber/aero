"""Smart Rebooking Recommendation Engine using sample flight schedules."""

from typing import Dict, List
from ..schemas import RebookingOption


def _parse_hhmm(value: str) -> int:
    try:
        h, m = value.split(":")
        return int(h) * 60 + int(m)
    except Exception:
        return 0


def find_rebooking_options(passenger: Dict, current_flight: Dict, all_flights: List[Dict]) -> List[RebookingOption]:
    """Return ranked alternative flight options from sample schedules (never modifies real bookings)."""
    origin = passenger.get("origin")
    destination = passenger.get("destination")
    orig_min = _parse_hhmm(current_flight.get("scheduled_departure", "14:00")) if current_flight else 840

    candidates = [
        f for f in all_flights
        if f.get("origin") == origin
        and f.get("destination") == destination
        and f.get("flight_number") != passenger.get("flight_number")
        and f.get("status") != "Cancelled"
        and int(f.get("available_seats", 0)) > 0
    ]

    options: List[RebookingOption] = []
    for idx, f in enumerate(candidates):
        alt_min = _parse_hhmm(f.get("scheduled_departure", "18:00"))
        wait = max(15, alt_min - orig_min) if alt_min >= orig_min else (1440 - orig_min + alt_min)
        seats = int(f.get("available_seats", 0))
        same_terminal = f.get("terminal") == (current_flight.get("terminal") if current_flight else "")
        score = max(45, min(98, 95 - int(wait / 18) + (6 if same_terminal else 0) + (4 if seats >= 12 else 0)))

        if wait <= 150 and seats >= 10:
            feasibility = "Recommended"
        elif wait <= 240:
            feasibility = "Feasible"
        else:
            feasibility = "Backup"

        rationale_parts = [
            f"Same route ({origin} → {destination})",
            f"~{wait} min wait vs original scheduled departure",
            f"{seats} demo seats available",
        ]
        if same_terminal:
            rationale_parts.append(f"same terminal ({f.get('terminal')}) simplifies transfer")

        options.append(
            RebookingOption(
                option_id=f"OPT-{passenger['id']}-{idx + 1}",
                flight_number=f["flight_number"],
                airline=f["airline"],
                origin=f["origin"],
                destination=f["destination"],
                scheduled_departure=f["scheduled_departure"],
                scheduled_arrival=f["scheduled_arrival"],
                gate=f["gate"],
                terminal=f["terminal"],
                available_seats=seats,
                wait_time_minutes=wait,
                feasibility=feasibility,
                match_score=score,
                rationale=". ".join(rationale_parts) + ". Requires human operator approval.",
            )
        )

    options.sort(key=lambda o: (-o.match_score, o.wait_time_minutes))
    return options
