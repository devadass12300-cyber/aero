// Transparent, explainable passenger connection risk scoring engine (demo logic).
// Never infers real passenger conditions or sensitive medical information.

export const MIN_SAFE_BUFFER_MINUTES = 60;

export function calculatePassengerRisk(passenger, flight, alternativeSeats = 10) {
  const delay = Number(flight?.delayMinutes ?? 0);
  const flightStatus = flight?.status ?? passenger.status ?? 'On Time';
  const connTime = passenger.connectionTimeMinutes;
  const hasConnection = Boolean(passenger.connectingFlight) && connTime !== null && connTime !== undefined;
  const assistanceReq = passenger.assistanceRequired || 'None';

  const factors = [];

  // 1. Flight delay duration (max 35)
  let delayPts = 0;
  let delayDetail = `Operating normally (${delay} min delay).`;
  if (flightStatus === 'Cancelled') {
    delayPts = 35;
    delayDetail = 'Flight marked Cancelled in simulated disruption feed.';
  } else if (delay >= 120) {
    delayPts = 35;
    delayDetail = `Severe delay of ${delay} min (≥ 120 min threshold).`;
  } else if (delay >= 75) {
    delayPts = 28;
    delayDetail = `Major delay of ${delay} min (75–119 min band).`;
  } else if (delay >= 40) {
    delayPts = 18;
    delayDetail = `Moderate delay of ${delay} min (40–74 min band).`;
  } else if (delay >= 15) {
    delayPts = 9;
    delayDetail = `Minor delay of ${delay} min (15–39 min band).`;
  }
  factors.push({ factor: 'Flight Delay Duration', points: delayPts, maxPoints: 35, detail: delayDetail });

  // 2. Effective connection buffer (max 35)
  let effectiveBuffer = null;
  let bufPts = 0;
  let bufDetail = 'Direct itinerary (no connecting flight risk).';
  if (hasConnection) {
    effectiveBuffer = connTime - delay;
    if (flightStatus === 'Cancelled' || effectiveBuffer <= 0) {
      bufPts = 35;
      bufDetail = `Missed connection projected (buffer ${effectiveBuffer} min vs ${MIN_SAFE_BUFFER_MINUTES} min MCT).`;
    } else if (effectiveBuffer < 30) {
      bufPts = 28;
      bufDetail = `Critically tight buffer (${effectiveBuffer} min remaining).`;
    } else if (effectiveBuffer < MIN_SAFE_BUFFER_MINUTES) {
      bufPts = 19;
      bufDetail = `Below safe ${MIN_SAFE_BUFFER_MINUTES} min transfer buffer (${effectiveBuffer} min).`;
    } else if (effectiveBuffer < 90) {
      bufPts = 10;
      bufDetail = `Moderate buffer (${effectiveBuffer} min); monitor arrival closely.`;
    } else {
      bufPts = 2;
      bufDetail = `Healthy transfer buffer (${effectiveBuffer} min remaining).`;
    }
  }
  factors.push({ factor: 'Available Connection Buffer', points: bufPts, maxPoints: 35, detail: bufDetail });

  // 3. Connecting-flight departure urgency (max 10)
  let urgPts = 0;
  let urgDetail = 'No onward departure window constraint.';
  if (hasConnection && effectiveBuffer !== null) {
    if (effectiveBuffer < 45) {
      urgPts = 10;
      urgDetail = 'Onward flight departs shortly; minimal recovery window.';
    } else if (effectiveBuffer < 90) {
      urgPts = 6;
      urgDetail = 'Onward flight departs within 90 min effective window.';
    } else {
      urgPts = 2;
      urgDetail = 'Adequate lead time prior to onward departure.';
    }
  }
  factors.push({ factor: 'Connecting-Flight Departure Urgency', points: urgPts, maxPoints: 10, detail: urgDetail });

  // 4. Alternative flight availability (max 10)
  let altPts = 0;
  let altDetail = `Good alternative seat capacity (${alternativeSeats} demo seats).`;
  if (alternativeSeats <= 3) {
    altPts = 10;
    altDetail = `Scarce alternative capacity (${alternativeSeats} demo seats).`;
  } else if (alternativeSeats <= 10) {
    altPts = 6;
    altDetail = `Limited alternative seats (${alternativeSeats} demo seats).`;
  } else if (delay > 0) {
    altPts = 2;
  }
  factors.push({ factor: 'Alternative Flight Availability', points: altPts, maxPoints: 10, detail: altDetail });

  // 5. Explicitly recorded assistance requirements (max 10)
  let astPts = 0;
  let astDetail = 'No explicit assistance request on file.';
  if (assistanceReq !== 'None') {
    astPts = delay >= 30 || flightStatus === 'Cancelled' ? 10 : 5;
    astDetail = `Explicit demo request: "${assistanceReq}" (never inferred).`;
  }
  factors.push({ factor: 'Explicit Assistance Requirement', points: astPts, maxPoints: 10, detail: astDetail });

  const score = Math.min(100, factors.reduce((acc, f) => acc + f.points, 0));
  let level = 'LOW';
  let summary = 'Minimal immediate disruption risk under current simulated schedule.';
  if (score >= 75) {
    level = 'CRITICAL';
    summary = 'Very high risk of missed connection or urgent assistance required.';
  } else if (score >= 50) {
    level = 'HIGH';
    summary = 'Limited connection buffer or significant disruption; prepare alternatives.';
  } else if (score >= 25) {
    level = 'MEDIUM';
    summary = 'Moderate disruption possibility; monitor flight and send advisory.';
  }

  return { score, level, effectiveBuffer, factors, summary };
}

export function getAlternativeSeatsForRoute(flights, passenger) {
  return flights
    .filter(
      (f) =>
        f.origin === passenger.origin &&
        f.destination === passenger.destination &&
        f.flightNumber !== passenger.flightNumber &&
        f.status !== 'Cancelled'
    )
    .reduce((sum, f) => sum + (f.availableSeats || 0), 0);
}

export function enrichPassengersWithRisk(passengers, flights) {
  const flightMap = Object.fromEntries(flights.map((f) => [f.flightNumber, f]));
  return passengers.map((p) => {
    const flight = flightMap[p.flightNumber];
    const altSeats = getAlternativeSeatsForRoute(flights, p);
    const risk = calculatePassengerRisk(p, flight, altSeats);
    return {
      ...p,
      flightStatus: flight?.status || 'Unknown',
      delayMinutes: flight?.delayMinutes ?? 0,
      disruptionReason: flight?.disruptionReason || '',
      gate: flight?.gate || p.gate,
      riskScore: risk.score,
      riskLevel: risk.level,
      riskFactors: risk.factors,
      riskSummary: risk.summary,
      effectiveBuffer: risk.effectiveBuffer,
    };
  });
}

export function parseHHMM(value) {
  if (!value || !value.includes(':')) return 840;
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
}

export function getRebookingOptions(passenger, flights) {
  const currentFlight = flights.find((f) => f.flightNumber === passenger.flightNumber);
  const origMin = parseHHMM(currentFlight?.scheduledDeparture || passenger.scheduledDeparture);

  return flights
    .filter(
      (f) =>
        f.origin === passenger.origin &&
        f.destination === passenger.destination &&
        f.flightNumber !== passenger.flightNumber &&
        f.status !== 'Cancelled' &&
        f.availableSeats > 0
    )
    .map((f, idx) => {
      const altMin = parseHHMM(f.scheduledDeparture);
      const waitTimeMinutes = altMin >= origMin ? Math.max(15, altMin - origMin) : 1440 - origMin + altMin;
      const sameTerminal = currentFlight && f.terminal === currentFlight.terminal;
      const matchScore = Math.max(
        48,
        Math.min(98, 94 - Math.floor(waitTimeMinutes / 18) + (sameTerminal ? 6 : 0) + (f.availableSeats >= 12 ? 4 : 0))
      );
      const feasibility =
        waitTimeMinutes <= 150 && f.availableSeats >= 10
          ? 'Recommended'
          : waitTimeMinutes <= 260
          ? 'Feasible'
          : 'Backup';

      const reasons = [
        `Matches route ${f.origin} → ${f.destination}`,
        `Estimated wait of ${waitTimeMinutes} min vs original departure`,
        `${f.availableSeats} demo seats open`,
      ];
      if (sameTerminal) reasons.push(`same terminal (${f.terminal}) reduces walking time`);
      if (passenger.connectingFlight) reasons.push('protects onward itinerary pending transfer desk confirmation');

      return {
        optionId: `OPT-${passenger.id}-${idx + 1}`,
        ...f,
        waitTimeMinutes,
        feasibility,
        matchScore,
        rationale: `${reasons.join('. ')}. Operator approval required.`,
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore || a.waitTimeMinutes - b.waitTimeMinutes);
}

export function generatePersonalizedNotification(passenger, flight, type, tone = 'Empathetic') {
  const gate = flight?.gate || passenger.gate || 'TBD';
  const delay = flight?.delayMinutes ?? 0;
  const reason = flight?.disruptionReason || 'Operational schedule adjustment (demo)';
  const route = `${passenger.origin} → ${passenger.destination}`;
  const salutation = tone === 'Concise' ? `Hello ${passenger.name},` : `Dear ${passenger.name},`;
  const closing =
    tone === 'Empathetic'
      ? 'We appreciate your patience. Our airport care team is ready to support you.'
      : tone === 'Formal'
      ? 'Please consult official airport monitors for confirmed flight information.'
      : '— AeroNexus Demo Ops';

  const templates = {
    'Flight delay': {
      subject: `DEMO: Flight ${passenger.flightNumber} Delay Update (+${delay}m)`,
      message: `${salutation} demo flight ${passenger.flightNumber} (${route}) is currently delayed by ${delay} minutes due to ${reason}. Please stay near Gate ${gate} and listen for official airline announcements. ${closing}`,
      nextStep: 'Monitor gate screens and verify connection buffer if transferring.',
    },
    'Flight cancellation': {
      subject: `DEMO: Flight ${passenger.flightNumber} Cancellation Notice`,
      message: `${salutation} we regret to inform you that simulated flight ${passenger.flightNumber} (${route}) has been marked cancelled (${reason}). No reservation has been changed automatically. Our recovery desk has prepared alternative schedule proposals for your review. ${closing}`,
      nextStep: 'Visit the AeroNexus Rebooking Desk to review and approve an alternative option.',
    },
    'Gate change': {
      subject: `DEMO: Gate Change Notice for ${passenger.flightNumber}`,
      message: `${salutation} the departure gate for demo flight ${passenger.flightNumber} (${route}) has been reassigned to Gate ${gate}. Please allow extra time to walk to the new gate. ${closing}`,
      nextStep: `Proceed to Gate ${gate} at least 40 minutes before revised departure.`,
    },
    'Connecting-flight risk': {
      subject: `DEMO: Connection Risk Alert (${passenger.flightNumber} → ${passenger.connectingFlight || 'Onward'})`,
      message: `${salutation} because demo flight ${passenger.flightNumber} is delayed by ${delay} minutes, your connecting flight ${passenger.connectingFlight || '(onward leg)'} may be at risk. Our team is evaluating backup options awaiting operator approval. ${closing}`,
      nextStep: 'Check Transfer Desk Alpha or await recovery desk confirmation.',
    },
    'Boarding update': {
      subject: `DEMO: Boarding Update for Flight ${passenger.flightNumber}`,
      message: `${salutation} demo flight ${passenger.flightNumber} (${route}) is preparing for updated boarding at Gate ${gate}. Please have your boarding pass ready and follow zone announcements. ${closing}`,
      nextStep: `Assemble near Gate ${gate} for crew boarding instructions.`,
    },
    'Alternative flight recommendation': {
      subject: `DEMO: Alternative Schedule Option Ready for ${passenger.flightNumber}`,
      message: `${salutation} to help protect your journey on ${route}, AeroNexus has identified an alternative sample flight proposal for human review. Your original booking remains untouched unless approved by both you and an operator. ${closing}`,
      nextStep: 'Speak with the recovery desk to approve or decline the proposed option.',
    },
  };

  const tpl = templates[type] || templates['Flight delay'];
  return {
    id: `NTF-${Math.floor(1000 + Math.random() * 8999)}`,
    passengerId: passenger.id,
    passengerName: passenger.name,
    flightNumber: passenger.flightNumber,
    type,
    subject: tpl.subject,
    message: tpl.message,
    reason,
    nextStep: tpl.nextStep,
    status: 'Draft',
    createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
  };
}

export function generateChatbotReply(query, passenger, flight, alternatives = []) {
  const q = query.toLowerCase();
  const paxName = passenger ? passenger.name : 'traveler';
  const fltNo = flight?.flightNumber || passenger?.flightNumber || 'your flight';
  const delay = flight?.delayMinutes ?? 0;
  const gate = flight?.gate || passenger?.gate || 'terminal monitors';
  const reason = flight?.disruptionReason || 'simulated operational hold';

  if (q.includes('delay') || q.includes('why') || q.includes('cancel') || q.includes('late')) {
    if (flight?.status === 'Cancelled') {
      return {
        intent: 'Disruption Reason',
        reply: `Hi ${paxName}. In the **simulated demo dataset**, flight **${fltNo}** is marked **Cancelled** (${reason}). Please verify confirmed flight status with official airline displays or gate staff.`,
      };
    }
    if (delay > 0) {
      return {
        intent: 'Flight Delay Inquiry',
        reply: `Hi ${paxName}. According to **simulated demo data**, flight **${fltNo}** is delayed by **${delay} minutes**. Reason logged: *${reason}*. Remember, this is demo information and not confirmed live airline data.`,
      };
    }
    return {
      intent: 'Flight Status Inquiry',
      reply: `Hi ${paxName}. In our **simulated demo dataset**, flight **${fltNo}** currently shows **On Time** (0 min delay). Always cross-check with official airline announcements.`,
    };
  }

  if (q.includes('miss')) {
    return {
      intent: 'Missed Connection Guidance',
      reply: `If your onward flight **${passenger?.connectingFlight || '(connection)'}** is missed, AeroNexus raises your priority to **HIGH/CRITICAL**, drafts a proactive alert, and queues feasible alternative schedules for **human operator approval**. No booking is ever modified automatically.`,
    };
  }

  if (q.includes('connect') || q.includes('transfer') || q.includes('buffer')) {
    if (passenger?.connectingFlight && passenger.connectionTimeMinutes !== null) {
      const eff = passenger.connectionTimeMinutes - delay;
      const riskNote = eff < 30 ? 'CRITICAL risk' : eff < 60 ? 'tight buffer warning' : 'feasible buffer';
      return {
        intent: 'Connection Check',
        reply: `For **${paxName}** (demo record **${passenger.id}**), onward flight **${passenger.connectingFlight}** (${passenger.connectingDestination}) has a scheduled buffer of **${passenger.connectionTimeMinutes} min**. After the **${delay} min** simulated delay, the effective buffer is **${eff} min** — classified as **${riskNote}** (vs 60 min MCT).`,
      };
    }
    return {
      intent: 'Connection Check',
      reply: 'Open **Passenger Management** or select a passenger with an onward flight above to inspect their exact simulated connection buffer.',
    };
  }

  if (q.includes('alternative') || q.includes('rebook') || q.includes('switch') || q.includes('another')) {
    if (alternatives.length > 0) {
      const top = alternatives[0];
      return {
        intent: 'Alternative Flight Options',
        reply: `In our **sample schedule**, the highest-ranked proposal for **${fltNo}** is **${top.flightNumber}** (${top.airline}), departing **${top.scheduledDeparture}** from Gate **${top.gate}** (${top.availableSeats} demo seats, ~${top.waitTimeMinutes} min wait). This requires **human operator approval** in the Smart Rebooking module.`,
      };
    }
    return {
      intent: 'Alternative Flight Options',
      reply: 'You can browse alternative sample flights inside the **Smart Rebooking** page. All recommendations are proposals awaiting human confirmation.',
    };
  }

  if (q.includes('gate') || q.includes('terminal') || q.includes('where') || q.includes('board')) {
    return {
      intent: 'Gate Location',
      reply: `In the **simulated demo feed**, flight **${fltNo}** is assigned to **Gate ${gate}** (${flight?.terminal || 'Terminal'}). Gate changes happen frequently during disruptions—please verify on physical airport displays.`,
    };
  }

  if (q.includes('assist') || q.includes('help') || q.includes('mobility') || q.includes('family') || q.includes('language') || q.includes('wheelchair')) {
    return {
      intent: 'Passenger Assistance',
      reply: 'AeroNexus provides five demo assistance categories: **General assistance**, **Connection assistance**, **Mobility assistance**, **Family assistance**, and **Language support**. All requests must be submitted explicitly in the **Passenger Assistance Center** (we never infer sensitive passenger needs).',
    };
  }

  return {
    intent: 'General Demo Assistant',
    reply: `I'm the **AeroNexus AI Passenger Assistant** running in **local demo mode**. I can answer questions about simulated delays on **${fltNo}**, connecting-flight buffers, missed connections, alternative sample flights, gate assignments, and explicit assistance options.`,
  };
}
