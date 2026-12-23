// Fictional demo airport, flight, passenger, assistance, and alert data.
// Clearly labeled as simulated demo data throughout AeroNexus.

export const FLIGHTS_SEED = [
  {
    id: 'FLT-101', flightNumber: 'AN-204', airline: 'AeroDemo Air',
    origin: 'DEL', destination: 'DXB', originCity: 'New Delhi', destinationCity: 'Dubai',
    scheduledDeparture: '14:20', estimatedDeparture: '15:45', scheduledArrival: '17:00',
    gate: 'T3-G14', terminal: 'T3', status: 'Delayed', delayMinutes: 85,
    disruptionReason: 'Late inbound aircraft turnaround & ATC slot hold (demo)',
    availableSeats: 4, isAlternative: false,
  },
  {
    id: 'FLT-102', flightNumber: 'AN-312', airline: 'SkyPulse Demo',
    origin: 'BOM', destination: 'SIN', originCity: 'Mumbai', destinationCity: 'Singapore',
    scheduledDeparture: '15:10', estimatedDeparture: '15:55', scheduledArrival: '23:10',
    gate: 'T2-G08', terminal: 'T2', status: 'Delayed', delayMinutes: 45,
    disruptionReason: 'Weather holding pattern near departure corridor (demo)',
    availableSeats: 7, isAlternative: false,
  },
  {
    id: 'FLT-103', flightNumber: 'AN-418', airline: 'AeroDemo Air',
    origin: 'BLR', destination: 'FRA', originCity: 'Bengaluru', destinationCity: 'Frankfurt',
    scheduledDeparture: '16:00', estimatedDeparture: '16:00', scheduledArrival: '22:30',
    gate: 'T1-G22', terminal: 'T1', status: 'On Time', delayMinutes: 0,
    disruptionReason: '', availableSeats: 11, isAlternative: false,
  },
  {
    id: 'FLT-104', flightNumber: 'AN-509', airline: 'Meridian Demo',
    origin: 'HYD', destination: 'LHR', originCity: 'Hyderabad', destinationCity: 'London',
    scheduledDeparture: '13:50', estimatedDeparture: '16:00', scheduledArrival: '19:45',
    gate: 'T3-G05', terminal: 'T3', status: 'Delayed', delayMinutes: 130,
    disruptionReason: 'Scheduled maintenance inspection delay (demo)',
    availableSeats: 2, isAlternative: false,
  },
  {
    id: 'FLT-105', flightNumber: 'AN-620', airline: 'CloudJet Demo',
    origin: 'MAA', destination: 'DOH', originCity: 'Chennai', destinationCity: 'Doha',
    scheduledDeparture: '17:15', estimatedDeparture: '17:35', scheduledArrival: '20:05',
    gate: 'T2-G19', terminal: 'T2', status: 'Gate Changed', delayMinutes: 20,
    disruptionReason: 'Terminal stand reassignment (demo)',
    availableSeats: 14, isAlternative: false,
  },
  {
    id: 'FLT-106', flightNumber: 'AN-775', airline: 'AeroDemo Air',
    origin: 'CCU', destination: 'BKK', originCity: 'Kolkata', destinationCity: 'Bangkok',
    scheduledDeparture: '18:00', estimatedDeparture: '18:00', scheduledArrival: '22:15',
    gate: 'T1-G11', terminal: 'T1', status: 'On Time', delayMinutes: 0,
    disruptionReason: '', availableSeats: 19, isAlternative: false,
  },
  // Sample alternative flights used by Smart Rebooking
  {
    id: 'ALT-201', flightNumber: 'AN-802', airline: 'AeroDemo Air',
    origin: 'DEL', destination: 'DXB', originCity: 'New Delhi', destinationCity: 'Dubai',
    scheduledDeparture: '16:30', estimatedDeparture: '16:30', scheduledArrival: '19:05',
    gate: 'T3-G18', terminal: 'T3', status: 'On Time', delayMinutes: 0,
    disruptionReason: '', availableSeats: 18, isAlternative: true,
  },
  {
    id: 'ALT-202', flightNumber: 'AN-844', airline: 'SkyPulse Demo',
    origin: 'DEL', destination: 'DXB', originCity: 'New Delhi', destinationCity: 'Dubai',
    scheduledDeparture: '18:10', estimatedDeparture: '18:10', scheduledArrival: '20:50',
    gate: 'T3-G21', terminal: 'T3', status: 'On Time', delayMinutes: 0,
    disruptionReason: '', availableSeats: 26, isAlternative: true,
  },
  {
    id: 'ALT-203', flightNumber: 'AN-880', airline: 'Meridian Demo',
    origin: 'BOM', destination: 'SIN', originCity: 'Mumbai', destinationCity: 'Singapore',
    scheduledDeparture: '17:20', estimatedDeparture: '17:20', scheduledArrival: '01:15',
    gate: 'T2-G12', terminal: 'T2', status: 'On Time', delayMinutes: 0,
    disruptionReason: '', availableSeats: 15, isAlternative: true,
  },
  {
    id: 'ALT-204', flightNumber: 'AN-915', airline: 'CloudJet Demo',
    origin: 'HYD', destination: 'LHR', originCity: 'Hyderabad', destinationCity: 'London',
    scheduledDeparture: '17:50', estimatedDeparture: '17:50', scheduledArrival: '23:40',
    gate: 'T3-G09', terminal: 'T3', status: 'On Time', delayMinutes: 0,
    disruptionReason: '', availableSeats: 9, isAlternative: true,
  },
  {
    id: 'ALT-205', flightNumber: 'AN-940', airline: 'AeroDemo Air',
    origin: 'MAA', destination: 'DOH', originCity: 'Chennai', destinationCity: 'Doha',
    scheduledDeparture: '19:00', estimatedDeparture: '19:00', scheduledArrival: '21:45',
    gate: 'T2-G04', terminal: 'T2', status: 'On Time', delayMinutes: 0,
    disruptionReason: '', availableSeats: 21, isAlternative: true,
  },
  {
    id: 'ALT-206', flightNumber: 'AN-962', airline: 'SkyPulse Demo',
    origin: 'BLR', destination: 'FRA', originCity: 'Bengaluru', destinationCity: 'Frankfurt',
    scheduledDeparture: '19:45', estimatedDeparture: '19:45', scheduledArrival: '02:05',
    gate: 'T1-G16', terminal: 'T1', status: 'On Time', delayMinutes: 0,
    disruptionReason: '', availableSeats: 13, isAlternative: true,
  },
  {
    id: 'ALT-207', flightNumber: 'AN-988', airline: 'Meridian Demo',
    origin: 'CCU', destination: 'BKK', originCity: 'Kolkata', destinationCity: 'Bangkok',
    scheduledDeparture: '20:15', estimatedDeparture: '20:15', scheduledArrival: '00:25',
    gate: 'T1-G14', terminal: 'T1', status: 'On Time', delayMinutes: 0,
    disruptionReason: '', availableSeats: 17, isAlternative: true,
  },
];

export const PASSENGERS_SEED = [
  { id: 'PAX-1001', name: 'Aarav Mehta', bookingRef: 'NX48A1', tier: 'Priority', flightNumber: 'AN-204', origin: 'DEL', destination: 'DXB', connectingFlight: 'CX-710', connectingDestination: 'LHR', scheduledDeparture: '14:20', connectionDeparture: '18:05', connectionTimeMinutes: 65, gate: 'T3-G14', status: 'At Risk', assistanceRequired: 'Connection assistance', assistanceStatus: 'Pending', approvedRebookingFlight: null },
  { id: 'PAX-1002', name: 'Priya Nair', bookingRef: 'NX48B2', tier: 'Standard', flightNumber: 'AN-204', origin: 'DEL', destination: 'DXB', connectingFlight: 'CX-714', connectingDestination: 'JFK', scheduledDeparture: '14:20', connectionDeparture: '18:45', connectionTimeMinutes: 105, gate: 'T3-G14', status: 'Affected', assistanceRequired: 'Language support', assistanceStatus: 'In Progress', approvedRebookingFlight: null },
  { id: 'PAX-1003', name: 'Liam O\'Connor', bookingRef: 'NX48C3', tier: 'Business', flightNumber: 'AN-509', origin: 'HYD', destination: 'LHR', connectingFlight: 'EU-302', connectingDestination: 'DUB', scheduledDeparture: '13:50', connectionDeparture: '20:25', connectionTimeMinutes: 40, gate: 'T3-G05', status: 'Missed Connection', assistanceRequired: 'Connection assistance', assistanceStatus: 'Pending', approvedRebookingFlight: null },
  { id: 'PAX-1004', name: 'Sofia Alvarez', bookingRef: 'NX48D4', tier: 'Standard', flightNumber: 'AN-509', origin: 'HYD', destination: 'LHR', connectingFlight: 'EU-315', connectingDestination: 'MAD', scheduledDeparture: '13:50', connectionDeparture: '21:15', connectionTimeMinutes: 90, gate: 'T3-G05', status: 'Affected', assistanceRequired: 'Mobility assistance', assistanceStatus: 'Pending', approvedRebookingFlight: null },
  { id: 'PAX-1005', name: 'Kenji Takahashi', bookingRef: 'NX48E5', tier: 'Priority', flightNumber: 'AN-312', origin: 'BOM', destination: 'SIN', connectingFlight: 'SQ-920', connectingDestination: 'NRT', scheduledDeparture: '15:10', connectionDeparture: '00:10', connectionTimeMinutes: 60, gate: 'T2-G08', status: 'At Risk', assistanceRequired: 'None', assistanceStatus: 'None', approvedRebookingFlight: null },
  { id: 'PAX-1006', name: 'Ananya Sharma', bookingRef: 'NX48F6', tier: 'Standard', flightNumber: 'AN-312', origin: 'BOM', destination: 'SIN', connectingFlight: 'SQ-928', connectingDestination: 'SYD', scheduledDeparture: '15:10', connectionDeparture: '01:40', connectionTimeMinutes: 150, gate: 'T2-G08', status: 'Affected', assistanceRequired: 'Family assistance', assistanceStatus: 'Resolved', approvedRebookingFlight: null },
  { id: 'PAX-1007', name: 'Noah Williams', bookingRef: 'NX48G7', tier: 'Standard', flightNumber: 'AN-620', origin: 'MAA', destination: 'DOH', connectingFlight: 'QR-402', connectingDestination: 'CDG', scheduledDeparture: '17:15', connectionDeparture: '21:20', connectionTimeMinutes: 75, gate: 'T2-G19', status: 'Affected', assistanceRequired: 'General assistance', assistanceStatus: 'Pending', approvedRebookingFlight: null },
  { id: 'PAX-1008', name: 'Maya Patel', bookingRef: 'NX48H8', tier: 'Business', flightNumber: 'AN-204', origin: 'DEL', destination: 'DXB', connectingFlight: 'CX-722', connectingDestination: 'ZRH', scheduledDeparture: '14:20', connectionDeparture: '17:50', connectionTimeMinutes: 50, gate: 'T3-G14', status: 'At Risk', assistanceRequired: 'None', assistanceStatus: 'None', approvedRebookingFlight: null },
  { id: 'PAX-1009', name: 'Elena Petrova', bookingRef: 'NX48J9', tier: 'Standard', flightNumber: 'AN-418', origin: 'BLR', destination: 'FRA', connectingFlight: 'LH-118', connectingDestination: 'AMS', scheduledDeparture: '16:00', connectionDeparture: '00:35', connectionTimeMinutes: 125, gate: 'T1-G22', status: 'On Time', assistanceRequired: 'None', assistanceStatus: 'None', approvedRebookingFlight: null },
  { id: 'PAX-1010', name: 'Rohan Verma', bookingRef: 'NX48K0', tier: 'Standard', flightNumber: 'AN-775', origin: 'CCU', destination: 'BKK', connectingFlight: null, connectingDestination: null, scheduledDeparture: '18:00', connectionDeparture: null, connectionTimeMinutes: null, gate: 'T1-G11', status: 'On Time', assistanceRequired: 'None', assistanceStatus: 'None', approvedRebookingFlight: null },
  { id: 'PAX-1011', name: 'Chloe Martin', bookingRef: 'NX48L1', tier: 'Priority', flightNumber: 'AN-509', origin: 'HYD', destination: 'LHR', connectingFlight: 'EU-320', connectingDestination: 'MAN', scheduledDeparture: '13:50', connectionDeparture: '20:50', connectionTimeMinutes: 65, gate: 'T3-G05', status: 'At Risk', assistanceRequired: 'Family assistance', assistanceStatus: 'In Progress', approvedRebookingFlight: null },
  { id: 'PAX-1012', name: 'Vikram Reddy', bookingRef: 'NX48M2', tier: 'Standard', flightNumber: 'AN-312', origin: 'BOM', destination: 'SIN', connectingFlight: null, connectingDestination: null, scheduledDeparture: '15:10', connectionDeparture: null, connectionTimeMinutes: null, gate: 'T2-G08', status: 'Assisted', assistanceRequired: 'General assistance', assistanceStatus: 'Resolved', approvedRebookingFlight: null },
  { id: 'PAX-1013', name: 'Zara Hassan', bookingRef: 'NX48N3', tier: 'Standard', flightNumber: 'AN-204', origin: 'DEL', destination: 'DXB', connectingFlight: 'CX-730', connectingDestination: 'MUC', scheduledDeparture: '14:20', connectionDeparture: '19:30', connectionTimeMinutes: 150, gate: 'T3-G14', status: 'Affected', assistanceRequired: 'Language support', assistanceStatus: 'Resolved', approvedRebookingFlight: null },
  { id: 'PAX-1014', name: 'Daniel Kim', bookingRef: 'NX48P4', tier: 'Business', flightNumber: 'AN-620', origin: 'MAA', destination: 'DOH', connectingFlight: 'QR-418', connectingDestination: 'ORD', scheduledDeparture: '17:15', connectionDeparture: '21:00', connectionTimeMinutes: 55, gate: 'T2-G19', status: 'Affected', assistanceRequired: 'None', assistanceStatus: 'None', approvedRebookingFlight: null },
  { id: 'PAX-1015', name: 'Ishita Joshi', bookingRef: 'NX48Q5', tier: 'Standard', flightNumber: 'AN-418', origin: 'BLR', destination: 'FRA', connectingFlight: 'LH-122', connectingDestination: 'BRU', scheduledDeparture: '16:00', connectionDeparture: '23:55', connectionTimeMinutes: 85, gate: 'T1-G22', status: 'On Time', assistanceRequired: 'None', assistanceStatus: 'None', approvedRebookingFlight: null },
  { id: 'PAX-1016', name: 'Omar Farooq', bookingRef: 'NX48R6', tier: 'Standard', flightNumber: 'AN-775', origin: 'CCU', destination: 'BKK', connectingFlight: 'TG-408', connectingDestination: 'HKG', scheduledDeparture: '18:00', connectionDeparture: '00:30', connectionTimeMinutes: 135, gate: 'T1-G11', status: 'On Time', assistanceRequired: 'Mobility assistance', assistanceStatus: 'Resolved', approvedRebookingFlight: null },
  { id: 'PAX-1017', name: 'Lucas Fernandez', bookingRef: 'NX48S7', tier: 'Standard', flightNumber: 'AN-204', origin: 'DEL', destination: 'DXB', connectingFlight: 'CX-738', connectingDestination: 'BCN', scheduledDeparture: '14:20', connectionDeparture: '18:20', connectionTimeMinutes: 80, gate: 'T3-G14', status: 'At Risk', assistanceRequired: 'None', assistanceStatus: 'None', approvedRebookingFlight: null },
  { id: 'PAX-1018', name: 'Meera Krishnan', bookingRef: 'NX48T8', tier: 'Priority', flightNumber: 'AN-509', origin: 'HYD', destination: 'LHR', connectingFlight: 'EU-340', connectingDestination: 'EDI', scheduledDeparture: '13:50', connectionDeparture: '20:40', connectionTimeMinutes: 55, gate: 'T3-G05', status: 'Missed Connection', assistanceRequired: 'Connection assistance', assistanceStatus: 'Pending', approvedRebookingFlight: null },
];

export const ASSISTANCE_SEED = [
  { id: 'AST-501', passengerId: 'PAX-1001', passengerName: 'Aarav Mehta', flightNumber: 'AN-204', category: 'Connection assistance', priority: 'CRITICAL', description: 'Explicit demo request for fast-track transfer escort at DXB if AN-204 arrives after 16:45.', assignedTeam: 'Transfer Desk Alpha', status: 'Pending', resolutionNote: '', createdAt: '2026-12-22 13:55' },
  { id: 'AST-502', passengerId: 'PAX-1003', passengerName: 'Liam O\'Connor', flightNumber: 'AN-509', category: 'Connection assistance', priority: 'CRITICAL', description: 'Needs rebooking desk coordination for connecting flight EU-302 due to 130 min delay (demo).', assignedTeam: 'Rebooking Desk T3', status: 'Pending', resolutionNote: '', createdAt: '2026-12-22 14:02' },
  { id: 'AST-503', passengerId: 'PAX-1004', passengerName: 'Sofia Alvarez', flightNumber: 'AN-509', category: 'Mobility assistance', priority: 'HIGH', description: 'Pre-booked wheelchair boarding and gate transfer explicitly recorded in demo booking.', assignedTeam: 'Ground Mobility Team', status: 'Pending', resolutionNote: '', createdAt: '2026-12-22 14:05' },
  { id: 'AST-504', passengerId: 'PAX-1002', passengerName: 'Priya Nair', flightNumber: 'AN-204', category: 'Language support', priority: 'MEDIUM', description: 'Requested Hindi/English itinerary guidance at Terminal 3 kiosk (demo).', assignedTeam: 'Multilingual Care Team', status: 'In Progress', resolutionNote: 'Agent assigned to kiosk T3-K4.', createdAt: '2026-12-22 14:08' },
  { id: 'AST-505', passengerId: 'PAX-1011', passengerName: 'Chloe Martin', flightNumber: 'AN-509', category: 'Family assistance', priority: 'HIGH', description: 'Traveling in a family group of 3; requesting adjacent seating if rebooked (demo).', assignedTeam: 'Family Lounge Crew', status: 'In Progress', resolutionNote: 'Checking seat availability on AN-915.', createdAt: '2026-12-22 14:10' },
  { id: 'AST-506', passengerId: 'PAX-1006', passengerName: 'Ananya Sharma', flightNumber: 'AN-312', category: 'Family assistance', priority: 'LOW', description: 'Requested boarding zone guidance near Gate T2-G08 (demo).', assignedTeam: 'Family Lounge Crew', status: 'Resolved', resolutionNote: 'Printed & digital guidance acknowledged.', createdAt: '2026-12-22 13:40' },
  { id: 'AST-507', passengerId: 'PAX-1007', passengerName: 'Noah Williams', flightNumber: 'AN-620', category: 'General assistance', priority: 'MEDIUM', description: 'Requested walking directions to reassigned Gate T2-G19 (demo).', assignedTeam: 'Terminal Info Desk T2', status: 'Pending', resolutionNote: '', createdAt: '2026-12-22 14:15' },
  { id: 'AST-508', passengerId: 'PAX-1018', passengerName: 'Meera Krishnan', flightNumber: 'AN-509', category: 'Connection assistance', priority: 'CRITICAL', description: 'Missed connection risk for EU-340 to EDI; requesting priority desk review (demo).', assignedTeam: 'Rebooking Desk T3', status: 'Pending', resolutionNote: '', createdAt: '2026-12-22 14:18' },
];

export const NOTIFICATIONS_SEED = [
  {
    id: 'NTF-901', passengerId: 'PAX-1001', passengerName: 'Aarav Mehta', flightNumber: 'AN-204',
    type: 'Connecting-flight risk', subject: 'DEMO ALERT: Tight Connection Notice for AN-204 → CX-710',
    message: 'Dear Aarav Mehta, your flight AN-204 (DEL → DXB) is currently delayed by 85 minutes (demo data). Because your connecting flight CX-710 departs at 18:05, your effective transfer buffer is at risk. Please visit Transfer Desk Alpha or wait for operator-reviewed alternative options.',
    reason: '85 min delay compresses connection buffer below minimum transfer time.',
    nextStep: 'Review proposed alternative AN-802 pending human operator approval.',
    status: 'Draft', createdAt: '2026-12-22 14:12',
  },
  {
    id: 'NTF-902', passengerId: 'PAX-1003', passengerName: 'Liam O\'Connor', flightNumber: 'AN-509',
    type: 'Alternative flight recommendation', subject: 'DEMO UPDATE: Alternative Option Available for AN-509',
    message: 'Dear Liam O\'Connor, due to a 130-minute maintenance inspection delay on AN-509 (HYD → LHR), you are at critical risk of missing EU-302. Our recovery desk has prepared sample option AN-915 (departs 17:50, Gate T3-G09). No booking is changed without your approval.',
    reason: 'Projected negative connection buffer on EU-302.',
    nextStep: 'Visit Rebooking Desk T3 or await operator confirmation.',
    status: 'Draft', createdAt: '2026-12-22 14:14',
  },
  {
    id: 'NTF-903', passengerId: 'PAX-1007', passengerName: 'Noah Williams', flightNumber: 'AN-620',
    type: 'Gate change', subject: 'DEMO NOTICE: Gate Reassigned for Flight AN-620',
    message: 'Dear Noah Williams, flight AN-620 (MAA → DOH) has moved to Gate T2-G19 with a 20-minute schedule adjustment (demo data). Please follow terminal signage to T2-G19 and check official airport screens for final boarding confirmation.',
    reason: 'Terminal stand reassignment (demo).',
    nextStep: 'Proceed to Gate T2-G19 40 minutes prior to revised departure.',
    status: 'Sent (Demo)', createdAt: '2026-12-22 14:00',
  },
];

export const ALERTS_SEED = [
  { id: 'ALT-1', severity: 'CRITICAL', flightNumber: 'AN-509', title: 'Maintenance Delay (130 min)', detail: 'HYD → LHR delayed to 16:00. 4 onward connections impacted (demo).', time: '2 min ago' },
  { id: 'ALT-2', severity: 'HIGH', flightNumber: 'AN-204', title: 'ATC Slot Hold (85 min)', detail: 'DEL → DXB experiencing late inbound turnaround; tight transfers flagged (demo).', time: '9 min ago' },
  { id: 'ALT-3', severity: 'MEDIUM', flightNumber: 'AN-312', title: 'Weather Corridor Delay (45 min)', detail: 'BOM → SIN minor holding pattern. Monitoring SQ-920 buffer (demo).', time: '16 min ago' },
  { id: 'ALT-4', severity: 'LOW', flightNumber: 'AN-620', title: 'Gate Reassignment → T2-G19', detail: 'MAA → DOH reassigned stand with +20 min adjustment (demo).', time: '24 min ago' },
];

export const AGENTS_BLUEPRINT = [
  { id: 'AGT-01', name: 'Passenger Monitoring Agent', shortName: 'Monitoring', responsibility: 'Identifies passengers affected by flight delays, cancellations, and gate changes.' },
  { id: 'AGT-02', name: 'Flight Analysis Agent', shortName: 'Flight Analysis', responsibility: 'Checks flight delays, terminal changes, and connecting-flight schedules.' },
  { id: 'AGT-03', name: 'Risk Assessment Agent', shortName: 'Risk Engine', responsibility: 'Calculates transparent, explainable connection risk scores (0–100).' },
  { id: 'AGT-04', name: 'Rebooking Recommendation Agent', shortName: 'Rebooking', responsibility: 'Finds feasible alternative flights from sample schedules for review.' },
  { id: 'AGT-05', name: 'Passenger Communication Agent', shortName: 'Comms', responsibility: 'Drafts polite, personalized passenger notifications awaiting review.' },
  { id: 'AGT-06', name: 'Assistance Coordination Agent', shortName: 'Assistance', responsibility: 'Organizes explicit passenger assistance requests and assigns support teams.' },
  { id: 'AGT-07', name: 'AI Coordinator Agent', shortName: 'Coordinator', responsibility: 'Synthesizes all agent results into a unified human-approved recovery plan.' },
];

export const SUPPORT_TEAMS = [
  'Transfer Desk Alpha',
  'Rebooking Desk T3',
  'Ground Mobility Team',
  'Multilingual Care Team',
  'Family Lounge Crew',
  'Terminal Info Desk T2',
  'Rapid Recovery Squad',
];

export const ASSISTANCE_CATEGORIES = [
  'General assistance',
  'Connection assistance',
  'Mobility assistance',
  'Family assistance',
  'Language support',
];

export const NOTIFICATION_TYPES = [
  'Flight delay',
  'Flight cancellation',
  'Gate change',
  'Connecting-flight risk',
  'Boarding update',
  'Alternative flight recommendation',
];

export const RECOVERY_TREND_BASE = [
  { time: '10:00', affected: 4, assisted: 4, pending: 0 },
  { time: '11:00', affected: 6, assisted: 5, pending: 1 },
  { time: '12:00', affected: 9, assisted: 6, pending: 3 },
  { time: '13:00', affected: 11, assisted: 6, pending: 5 },
  { time: '14:00', affected: 13, assisted: 5, pending: 8 },
];
