"""Fictional demo airport, flight, passenger, and assistance seed data for AeroNexus."""

FLIGHTS_SEED = [
    {
        "id": "FLT-101", "flight_number": "AN-204", "airline": "AeroDemo Air",
        "origin": "DEL", "destination": "DXB", "origin_city": "New Delhi", "destination_city": "Dubai",
        "scheduled_departure": "14:20", "estimated_departure": "15:45", "scheduled_arrival": "17:00",
        "gate": "T3-G14", "terminal": "T3", "status": "Delayed", "delay_minutes": 85,
        "disruption_reason": "Late inbound aircraft turnaround & ATC slot hold (demo)",
        "available_seats": 4, "is_alternative": False,
    },
    {
        "id": "FLT-102", "flight_number": "AN-312", "airline": "SkyPulse Demo",
        "origin": "BOM", "destination": "SIN", "origin_city": "Mumbai", "destination_city": "Singapore",
        "scheduled_departure": "15:10", "estimated_departure": "15:55", "scheduled_arrival": "23:10",
        "gate": "T2-G08", "terminal": "T2", "status": "Delayed", "delay_minutes": 45,
        "disruption_reason": "Weather holding pattern near departure corridor (demo)",
        "available_seats": 7, "is_alternative": False,
    },
    {
        "id": "FLT-103", "flight_number": "AN-418", "airline": "AeroDemo Air",
        "origin": "BLR", "destination": "FRA", "origin_city": "Bengaluru", "destination_city": "Frankfurt",
        "scheduled_departure": "16:00", "estimated_departure": "16:00", "scheduled_arrival": "22:30",
        "gate": "T1-G22", "terminal": "T1", "status": "On Time", "delay_minutes": 0,
        "disruption_reason": None, "available_seats": 11, "is_alternative": False,
    },
    {
        "id": "FLT-104", "flight_number": "AN-509", "airline": "Meridian Demo",
        "origin": "HYD", "destination": "LHR", "origin_city": "Hyderabad", "destination_city": "London",
        "scheduled_departure": "13:50", "estimated_departure": "16:00", "scheduled_arrival": "19:45",
        "gate": "T3-G05", "terminal": "T3", "status": "Delayed", "delay_minutes": 130,
        "disruption_reason": "Scheduled maintenance inspection delay (demo)",
        "available_seats": 2, "is_alternative": False,
    },
    {
        "id": "FLT-105", "flight_number": "AN-620", "airline": "CloudJet Demo",
        "origin": "MAA", "destination": "DOH", "origin_city": "Chennai", "destination_city": "Doha",
        "scheduled_departure": "17:15", "estimated_departure": "17:35", "scheduled_arrival": "20:05",
        "gate": "T2-G19", "terminal": "T2", "status": "Gate Changed", "delay_minutes": 20,
        "disruption_reason": "Terminal stand reassignment (demo)",
        "available_seats": 14, "is_alternative": False,
    },
    {
        "id": "FLT-106", "flight_number": "AN-775", "airline": "AeroDemo Air",
        "origin": "CCU", "destination": "BKK", "origin_city": "Kolkata", "destination_city": "Bangkok",
        "scheduled_departure": "18:00", "estimated_departure": "18:00", "scheduled_arrival": "22:15",
        "gate": "T1-G11", "terminal": "T1", "status": "On Time", "delay_minutes": 0,
        "disruption_reason": None, "available_seats": 19, "is_alternative": False,
    },
    # Alternative schedules for Smart Rebooking
    {
        "id": "ALT-201", "flight_number": "AN-802", "airline": "AeroDemo Air",
        "origin": "DEL", "destination": "DXB", "origin_city": "New Delhi", "destination_city": "Dubai",
        "scheduled_departure": "16:30", "estimated_departure": "16:30", "scheduled_arrival": "19:05",
        "gate": "T3-G18", "terminal": "T3", "status": "On Time", "delay_minutes": 0,
        "disruption_reason": None, "available_seats": 18, "is_alternative": True,
    },
    {
        "id": "ALT-202", "flight_number": "AN-844", "airline": "SkyPulse Demo",
        "origin": "DEL", "destination": "DXB", "origin_city": "New Delhi", "destination_city": "Dubai",
        "scheduled_departure": "18:10", "estimated_departure": "18:10", "scheduled_arrival": "20:50",
        "gate": "T3-G21", "terminal": "T3", "status": "On Time", "delay_minutes": 0,
        "disruption_reason": None, "available_seats": 26, "is_alternative": True,
    },
    {
        "id": "ALT-203", "flight_number": "AN-880", "airline": "Meridian Demo",
        "origin": "BOM", "destination": "SIN", "origin_city": "Mumbai", "destination_city": "Singapore",
        "scheduled_departure": "17:20", "estimated_departure": "17:20", "scheduled_arrival": "01:15",
        "gate": "T2-G12", "terminal": "T2", "status": "On Time", "delay_minutes": 0,
        "disruption_reason": None, "available_seats": 15, "is_alternative": True,
    },
    {
        "id": "ALT-204", "flight_number": "AN-915", "airline": "CloudJet Demo",
        "origin": "HYD", "destination": "LHR", "origin_city": "Hyderabad", "destination_city": "London",
        "scheduled_departure": "17:50", "estimated_departure": "17:50", "scheduled_arrival": "23:40",
        "gate": "T3-G09", "terminal": "T3", "status": "On Time", "delay_minutes": 0,
        "disruption_reason": None, "available_seats": 9, "is_alternative": True,
    },
    {
        "id": "ALT-205", "flight_number": "AN-940", "airline": "AeroDemo Air",
        "origin": "MAA", "destination": "DOH", "origin_city": "Chennai", "destination_city": "Doha",
        "scheduled_departure": "19:00", "estimated_departure": "19:00", "scheduled_arrival": "21:45",
        "gate": "T2-G04", "terminal": "T2", "status": "On Time", "delay_minutes": 0,
        "disruption_reason": None, "available_seats": 21, "is_alternative": True,
    },
    {
        "id": "ALT-206", "flight_number": "AN-962", "airline": "SkyPulse Demo",
        "origin": "BLR", "destination": "FRA", "origin_city": "Bengaluru", "destination_city": "Frankfurt",
        "scheduled_departure": "19:45", "estimated_departure": "19:45", "scheduled_arrival": "02:05",
        "gate": "T1-G16", "terminal": "T1", "status": "On Time", "delay_minutes": 0,
        "disruption_reason": None, "available_seats": 13, "is_alternative": True,
    },
]

PASSENGERS_SEED = [
    {"id": "PAX-1001", "name": "Aarav Mehta", "booking_ref": "NX48A1", "tier": "Priority", "flight_number": "AN-204", "origin": "DEL", "destination": "DXB", "connecting_flight": "CX-710", "connecting_destination": "LHR", "scheduled_departure": "14:20", "connection_departure": "18:05", "connection_time_minutes": 65, "gate": "T3-G14", "status": "At Risk", "assistance_required": "Connection assistance", "assistance_status": "Pending"},
    {"id": "PAX-1002", "name": "Priya Nair", "booking_ref": "NX48B2", "tier": "Standard", "flight_number": "AN-204", "origin": "DEL", "destination": "DXB", "connecting_flight": "CX-714", "connecting_destination": "JFK", "scheduled_departure": "14:20", "connection_departure": "18:45", "connection_time_minutes": 105, "gate": "T3-G14", "status": "Affected", "assistance_required": "Language support", "assistance_status": "In Progress"},
    {"id": "PAX-1003", "name": "Liam O'Connor", "booking_ref": "NX48C3", "tier": "Business", "flight_number": "AN-509", "origin": "HYD", "destination": "LHR", "connecting_flight": "EU-302", "connecting_destination": "DUB", "scheduled_departure": "13:50", "connection_departure": "20:25", "connection_time_minutes": 40, "gate": "T3-G05", "status": "Missed Connection", "assistance_required": "Connection assistance", "assistance_status": "Pending"},
    {"id": "PAX-1004", "name": "Sofia Alvarez", "booking_ref": "NX48D4", "tier": "Standard", "flight_number": "AN-509", "origin": "HYD", "destination": "LHR", "connecting_flight": "EU-315", "connecting_destination": "MAD", "scheduled_departure": "13:50", "connection_departure": "21:15", "connection_time_minutes": 90, "gate": "T3-G05", "status": "Affected", "assistance_required": "Mobility assistance", "assistance_status": "Pending"},
    {"id": "PAX-1005", "name": "Kenji Takahashi", "booking_ref": "NX48E5", "tier": "Priority", "flight_number": "AN-312", "origin": "BOM", "destination": "SIN", "connecting_flight": "SQ-920", "connecting_destination": "NRT", "scheduled_departure": "15:10", "connection_departure": "00:10", "connection_time_minutes": 60, "gate": "T2-G08", "status": "At Risk", "assistance_required": "None", "assistance_status": "None"},
    {"id": "PAX-1006", "name": "Ananya Sharma", "booking_ref": "NX48F6", "tier": "Standard", "flight_number": "AN-312", "origin": "BOM", "destination": "SIN", "connecting_flight": "SQ-928", "connecting_destination": "SYD", "scheduled_departure": "15:10", "connection_departure": "01:40", "connection_time_minutes": 150, "gate": "T2-G08", "status": "Affected", "assistance_required": "Family assistance", "assistance_status": "Resolved"},
    {"id": "PAX-1007", "name": "Noah Williams", "booking_ref": "NX48G7", "tier": "Standard", "flight_number": "AN-620", "origin": "MAA", "destination": "DOH", "connecting_flight": "QR-402", "connecting_destination": "CDG", "scheduled_departure": "17:15", "connection_departure": "21:20", "connection_time_minutes": 75, "gate": "T2-G19", "status": "Affected", "assistance_required": "General assistance", "assistance_status": "Pending"},
    {"id": "PAX-1008", "name": "Maya Patel", "booking_ref": "NX48H8", "tier": "Business", "flight_number": "AN-204", "origin": "DEL", "destination": "DXB", "connecting_flight": "CX-722", "connecting_destination": "ZRH", "scheduled_departure": "14:20", "connection_departure": "17:50", "connection_time_minutes": 50, "gate": "T3-G14", "status": "At Risk", "assistance_required": "None", "assistance_status": "None"},
    {"id": "PAX-1009", "name": "Elena Petrova", "booking_ref": "NX48J9", "tier": "Standard", "flight_number": "AN-418", "origin": "BLR", "destination": "FRA", "connecting_flight": "LH-118", "connecting_destination": "AMS", "scheduled_departure": "16:00", "connection_departure": "00:35", "connection_time_minutes": 125, "gate": "T1-G22", "status": "On Time", "assistance_required": "None", "assistance_status": "None"},
    {"id": "PAX-1010", "name": "Rohan Verma", "booking_ref": "NX48K0", "tier": "Standard", "flight_number": "AN-775", "origin": "CCU", "destination": "BKK", "connecting_flight": None, "connecting_destination": None, "scheduled_departure": "18:00", "connection_departure": None, "connection_time_minutes": None, "gate": "T1-G11", "status": "On Time", "assistance_required": "None", "assistance_status": "None"},
    {"id": "PAX-1011", "name": "Chloe Martin", "booking_ref": "NX48L1", "tier": "Priority", "flight_number": "AN-509", "origin": "HYD", "destination": "LHR", "connecting_flight": "EU-320", "connecting_destination": "MAN", "scheduled_departure": "13:50", "connection_departure": "20:50", "connection_time_minutes": 65, "gate": "T3-G05", "status": "At Risk", "assistance_required": "Family assistance", "assistance_status": "In Progress"},
    {"id": "PAX-1012", "name": "Vikram Reddy", "booking_ref": "NX48M2", "tier": "Standard", "flight_number": "AN-312", "origin": "BOM", "destination": "SIN", "connecting_flight": None, "connecting_destination": None, "scheduled_departure": "15:10", "connection_departure": None, "connection_time_minutes": None, "gate": "T2-G08", "status": "Assisted", "assistance_required": "General assistance", "assistance_status": "Resolved"},
    {"id": "PAX-1013", "name": "Zara Hassan", "booking_ref": "NX48N3", "tier": "Standard", "flight_number": "AN-204", "origin": "DEL", "destination": "DXB", "connecting_flight": "CX-730", "connecting_destination": "MUC", "scheduled_departure": "14:20", "connection_departure": "19:30", "connection_time_minutes": 150, "gate": "T3-G14", "status": "Affected", "assistance_required": "Language support", "assistance_status": "Resolved"},
    {"id": "PAX-1014", "name": "Daniel Kim", "booking_ref": "NX48P4", "tier": "Business", "flight_number": "AN-620", "origin": "MAA", "destination": "DOH", "connecting_flight": "QR-418", "connecting_destination": "ORD", "scheduled_departure": "17:15", "connection_departure": "21:00", "connection_time_minutes": 55, "gate": "T2-G19", "status": "Affected", "assistance_required": "None", "assistance_status": "None"},
    {"id": "PAX-1015", "name": "Ishita Joshi", "booking_ref": "NX48Q5", "tier": "Standard", "flight_number": "AN-418", "origin": "BLR", "destination": "FRA", "connecting_flight": "LH-122", "connecting_destination": "BRU", "scheduled_departure": "16:00", "connection_departure": "23:55", "connection_time_minutes": 85, "gate": "T1-G22", "status": "On Time", "assistance_required": "None", "assistance_status": "None"},
    {"id": "PAX-1016", "name": "Omar Farooq", "booking_ref": "NX48R6", "tier": "Standard", "flight_number": "AN-775", "origin": "CCU", "destination": "BKK", "connecting_flight": "TG-408", "connecting_destination": "HKG", "scheduled_departure": "18:00", "connection_departure": "00:30", "connection_time_minutes": 135, "gate": "T1-G11", "status": "On Time", "assistance_required": "Mobility assistance", "assistance_status": "Resolved"},
]

ASSISTANCE_SEED = [
    {"id": "AST-501", "passenger_id": "PAX-1001", "passenger_name": "Aarav Mehta", "flight_number": "AN-204", "category": "Connection assistance", "priority": "CRITICAL", "description": "Requesting fast-track transfer escort guide at DXB if flight AN-204 arrives after 16:45 (explicit demo request).", "assigned_team": "Transfer Desk Alpha", "status": "Pending", "resolution_note": "", "created_at": "2026-12-22 13:55"},
    {"id": "AST-502", "passenger_id": "PAX-1003", "passenger_name": "Liam O'Connor", "flight_number": "AN-509", "category": "Connection assistance", "priority": "CRITICAL", "description": "Needs rebooking desk coordination for connecting flight EU-302 due to 130 min delay (demo).", "assigned_team": "Rebooking Desk T3", "status": "Pending", "resolution_note": "", "created_at": "2026-12-22 14:02"},
    {"id": "AST-503", "passenger_id": "PAX-1004", "passenger_name": "Sofia Alvarez", "flight_number": "AN-509", "category": "Mobility assistance", "priority": "HIGH", "description": "Pre-booked wheelchair boarding and gate transfer assistance explicitly listed on demo booking.", "assigned_team": "Ground Mobility Team", "status": "Pending", "resolution_note": "", "created_at": "2026-12-22 14:05"},
    {"id": "AST-504", "passenger_id": "PAX-1002", "passenger_name": "Priya Nair", "flight_number": "AN-204", "category": "Language support", "priority": "MEDIUM", "description": "Prefers Hindi/English itinerary guidance at Terminal 3 service kiosk (demo).", "assigned_team": "Multilingual Care Team", "status": "In Progress", "resolution_note": "Agent assigned to kiosk T3-K4.", "created_at": "2026-12-22 14:08"},
    {"id": "AST-505", "passenger_id": "PAX-1011", "passenger_name": "Chloe Martin", "flight_number": "AN-509", "category": "Family assistance", "priority": "HIGH", "description": "Traveling with family group of 3; requesting adjacent seating if rebooked (demo).", "assigned_team": "Family Lounge Crew", "status": "In Progress", "resolution_note": "Checking seat map on AN-915.", "created_at": "2026-12-22 14:10"},
    {"id": "AST-506", "passenger_id": "PAX-1006", "passenger_name": "Ananya Sharma", "flight_number": "AN-312", "category": "Family assistance", "priority": "LOW", "description": "Confirmed boarding zone guidance near T2-G08 (demo).", "assigned_team": "Family Lounge Crew", "status": "Resolved", "resolution_note": "Printed & SMS guidance acknowledged.", "created_at": "2026-12-22 13:40"},
    {"id": "AST-507", "passenger_id": "PAX-1007", "passenger_name": "Noah Williams", "flight_number": "AN-620", "category": "General assistance", "priority": "MEDIUM", "description": "Asking for walking directions to reassigned gate T2-G19 (demo).", "assigned_team": "Terminal Info Desk T2", "status": "Pending", "resolution_note": "", "created_at": "2026-12-22 14:15"},
]

NOTIFICATIONS_SEED = [
    {
        "id": "NTF-901", "passenger_id": "PAX-1001", "passenger_name": "Aarav Mehta", "flight_number": "AN-204",
        "notification_type": "Connecting-flight risk", "subject": "DEMO ALERT: Tight Connection Notice for AN-204 → CX-710",
        "message": "Dear Aarav Mehta, your flight AN-204 (DEL → DXB) is currently delayed by 85 minutes (demo data). Because your connecting flight CX-710 is scheduled for 18:05, your effective connection buffer is at risk. Please proceed to Transfer Desk Alpha or review proposed alternative options with our staff.",
        "reason": "85 min delay compresses connection buffer below minimum transfer time.",
        "next_step": "Review proposed alternative AN-802 pending operator approval.", "status": "Draft", "created_at": "2026-12-22 14:12",
    },
    {
        "id": "NTF-902", "passenger_id": "PAX-1003", "passenger_name": "Liam O'Connor", "flight_number": "AN-509",
        "notification_type": "Alternative flight recommendation", "subject": "DEMO UPDATE: Alternative Option Available for AN-509",
        "message": "Dear Liam O'Connor, due to a 130-minute maintenance inspection delay on AN-509 (HYD → LHR), you are at critical risk of missing EU-302. Our recovery desk has prepared alternative demo option AN-915 (departing 17:50, Gate T3-G09). No change has been made to any booking without your confirmation.",
        "reason": "Projected negative connection buffer on EU-302.",
        "next_step": "Visit Rebooking Desk T3 or await operator confirmation.", "status": "Draft", "created_at": "2026-12-22 14:14",
    },
    {
        "id": "NTF-903", "passenger_id": "PAX-1007", "passenger_name": "Noah Williams", "flight_number": "AN-620",
        "notification_type": "Gate change", "subject": "DEMO NOTICE: Gate Reassigned for Flight AN-620",
        "message": "Dear Noah Williams, flight AN-620 (MAA → DOH) has moved to Gate T2-G19 with a 20-minute schedule adjustment (demo data). Please follow terminal signage to T2-G19 and check airport monitors for final boarding confirmation.",
        "reason": "Terminal stand reassignment (demo).",
        "next_step": "Proceed to Gate T2-G19 40 minutes prior to revised departure.", "status": "Sent (Demo)", "created_at": "2026-12-22 14:00",
    },
]
