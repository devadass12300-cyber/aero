import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  AGENTS_BLUEPRINT,
  ALERTS_SEED,
  ASSISTANCE_SEED,
  FLIGHTS_SEED,
  NOTIFICATIONS_SEED,
  PASSENGERS_SEED,
  RECOVERY_TREND_BASE,
} from '../data/seedData';
import {
  enrichPassengersWithRisk,
  generatePersonalizedNotification,
  getRebookingOptions,
} from '../utils/aiEngines';

const STORAGE_KEY = 'aeronexus_demo_state_v1';

const AeroNexusContext = createContext(null);

function createInitialAgents() {
  return AGENTS_BLUEPRINT.map((a) => ({
    ...a,
    status: 'Idle',
    progress: 0,
    latestActivity: 'Standing by for analysis trigger.',
    durationMs: null,
    outputSummary: null,
  }));
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function getFreshBaseState() {
  return {
    flights: FLIGHTS_SEED,
    passengers: PASSENGERS_SEED,
    assistance: ASSISTANCE_SEED,
    notifications: NOTIFICATIONS_SEED,
    alerts: ALERTS_SEED,
    agents: createInitialAgents(),
    agentLogs: [
      { id: 'LOG-0', time: '14:15:00', agent: 'System', message: 'AeroNexus local multi-agent engine initialized with fictional demo dataset.' },
    ],
    coordinatorRecommendation:
      'Run AI Analysis in the AI Agent Control Room (or launch a Disruption Simulation) to produce a unified human-reviewed recovery plan.',
    lastAnalysisTime: null,
    simulationCount: 0,
    simulationHistory: [],
    chatHistory: [
      {
        id: 'MSG-0',
        sender: 'bot',
        time: 'Now',
        intent: 'Welcome',
        text: 'Welcome to **AeroNexus AI Passenger Assistant** (local demo mode). Ask about flight delays, connecting flights, missed connections, alternative flight options, gates, or assistance services.',
      },
    ],
    recoveryTrend: RECOVERY_TREND_BASE,
  };
}

export function AeroNexusProvider({ children }) {
  const saved = useMemo(() => loadSavedState(), []);
  const fresh = useMemo(() => getFreshBaseState(), []);

  const [flights, setFlights] = useState(saved?.flights || fresh.flights);
  const [rawPassengers, setRawPassengers] = useState(saved?.passengers || fresh.passengers);
  const [assistance, setAssistance] = useState(saved?.assistance || fresh.assistance);
  const [notifications, setNotifications] = useState(saved?.notifications || fresh.notifications);
  const [alerts, setAlerts] = useState(saved?.alerts || fresh.alerts);
  const [agents, setAgents] = useState(saved?.agents || fresh.agents);
  const [agentLogs, setAgentLogs] = useState(saved?.agentLogs || fresh.agentLogs);
  const [coordinatorRecommendation, setCoordinatorRecommendation] = useState(
    saved?.coordinatorRecommendation || fresh.coordinatorRecommendation
  );
  const [lastAnalysisTime, setLastAnalysisTime] = useState(saved?.lastAnalysisTime || null);
  const [simulationCount, setSimulationCount] = useState(saved?.simulationCount || 0);
  const [simulationHistory, setSimulationHistory] = useState(saved?.simulationHistory || []);
  const [chatHistory, setChatHistory] = useState(saved?.chatHistory || fresh.chatHistory);
  const [recoveryTrend, setRecoveryTrend] = useState(saved?.recoveryTrend || fresh.recoveryTrend);
  const [isAgentsRunning, setIsAgentsRunning] = useState(false);
  const [activeAgentIndex, setActiveAgentIndex] = useState(-1);
  const [toasts, setToasts] = useState([]);

  // Persist to localStorage automatically
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          flights,
          passengers: rawPassengers,
          assistance,
          notifications,
          alerts,
          agents,
          agentLogs,
          coordinatorRecommendation,
          lastAnalysisTime,
          simulationCount,
          simulationHistory,
          chatHistory,
          recoveryTrend,
        })
      );
    } catch {
      // Ignore storage quota errors in restricted modes
    }
  }, [
    flights,
    rawPassengers,
    assistance,
    notifications,
    alerts,
    agents,
    agentLogs,
    coordinatorRecommendation,
    lastAnalysisTime,
    simulationCount,
    simulationHistory,
    chatHistory,
    recoveryTrend,
  ]);

  const passengers = useMemo(
    () => enrichPassengersWithRisk(rawPassengers, flights),
    [rawPassengers, flights]
  );

  const dashboardStats = useMemo(() => {
    const riskDistribution = { CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0 };
    passengers.forEach((p) => {
      riskDistribution[p.riskLevel] = (riskDistribution[p.riskLevel] || 0) + 1;
    });
    const affectedPassengers = passengers.filter(
      (p) => ['Affected', 'At Risk', 'Missed Connection'].includes(p.status) || p.delayMinutes > 0 || p.flightStatus === 'Cancelled'
    ).length;
    const missedConnections = passengers.filter(
      (p) => p.status === 'Missed Connection' || (p.effectiveBuffer !== null && p.effectiveBuffer < 30)
    ).length;
    const assistedCount = passengers.filter((p) =>
      ['Assisted', 'Rebooked (Demo)'].includes(p.status)
    ).length;
    const pendingAssistance = assistance.filter((a) => a.status !== 'Resolved').length;

    return {
      totalPassengers: passengers.length,
      affectedPassengers,
      criticalRisk: riskDistribution.CRITICAL,
      highRisk: riskDistribution.HIGH,
      missedConnections,
      assistedCount,
      pendingAssistance,
      riskDistribution,
    };
  }, [passengers, assistance]);

  const showToast = useCallback((message, type = 'info') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const appendLog = useCallback((agent, message) => {
    const time = new Date().toLocaleTimeString([], { hour12: false });
    setAgentLogs((prev) => [{ id: `${Date.now()}-${Math.random()}`, time, agent, message }, ...prev].slice(0, 40));
  }, []);

  // Run the 7-agent sequential local orchestration pipeline
  const runMultiAgentAnalysis = useCallback(
    async (overrideFlights, overridePassengers, overrideAssistance) => {
      if (isAgentsRunning) return null;
      const curFlights = overrideFlights || flights;
      const curRawPax = overridePassengers || rawPassengers;
      const curAst = overrideAssistance || assistance;
      const enriched = enrichPassengersWithRisk(curRawPax, curFlights);

      setIsAgentsRunning(true);
      setAgents(createInitialAgents());
      appendLog('Coordinator', 'Launching 7-agent sequential recovery pipeline (local demo engine)...');

      const delay = (ms) => new Promise((r) => setTimeout(r, ms));
      const affected = enriched.filter((p) => p.delayMinutes > 0 || p.flightStatus === 'Cancelled' || p.flightStatus === 'Gate Changed');
      const disruptedFlights = curFlights.filter((f) => !f.isAlternative && (f.delayMinutes > 0 || f.status !== 'On Time'));
      const criticalCount = enriched.filter((p) => p.riskLevel === 'CRITICAL').length;
      const highCount = enriched.filter((p) => p.riskLevel === 'HIGH').length;
      const highCritPax = enriched.filter((p) => p.riskLevel === 'CRITICAL' || p.riskLevel === 'HIGH');
      const activeAst = curAst.filter((a) => a.status !== 'Resolved');

      const stepMessages = [
        {
          activity: `Identified ${affected.length} affected passengers across ${curFlights.filter((f) => !f.isAlternative).length} active flights.`,
          summary: `${affected.length} flagged`,
        },
        {
          activity: `Audited ${disruptedFlights.length} disrupted flights; peak delay ${Math.max(0, ...disruptedFlights.map((f) => f.delayMinutes))} min.`,
          summary: `${disruptedFlights.length} disrupted`,
        },
        {
          activity: `Scored ${enriched.length} itineraries: ${criticalCount} CRITICAL, ${highCount} HIGH risk.`,
          summary: `${criticalCount}C / ${highCount}H`,
        },
        {
          activity: `Prepared ranked alternative flight proposals for ${highCritPax.length} high/critical-risk passengers.`,
          summary: `${highCritPax.length} option sets`,
        },
        {
          activity: `Drafted personalized disruption alerts for priority passengers awaiting operator review.`,
          summary: `${Math.min(affected.length, 6)} ready`,
        },
        {
          activity: `Prioritized ${activeAst.length} explicit assistance requests across terminal care teams.`,
          summary: `${activeAst.length} active`,
        },
        {
          activity: `Unified plan synthesized: prioritize ${criticalCount} critical cases, review ${highCritPax.length} rebooking sets, and dispatch approved notifications.`,
          summary: 'Awaiting Approval',
        },
      ];

      for (let i = 0; i < stepMessages.length; i++) {
        setActiveAgentIndex(i);
        setAgents((prev) =>
          prev.map((a, idx) =>
            idx === i ? { ...a, status: 'Running', progress: 45, latestActivity: 'Analyzing current demo dataset...' } : a
          )
        );
        await delay(360);
        const startMs = 280 + i * 95;
        const finalStatus = i === 6 ? 'Awaiting Approval' : 'Completed';
        setAgents((prev) =>
          prev.map((a, idx) =>
            idx === i
              ? {
                  ...a,
                  status: finalStatus,
                  progress: 100,
                  latestActivity: stepMessages[i].activity,
                  outputSummary: stepMessages[i].summary,
                  durationMs: startMs,
                }
              : a
          )
        );
        appendLog(AGENTS_BLUEPRINT[i].shortName, stepMessages[i].activity);
      }

      const unifiedRec = `Unified Recovery Plan (DEMO — Human Approval Required): Prioritize ${criticalCount} CRITICAL and ${highCount} HIGH risk passengers immediately. Review alternative flight proposals for ${highCritPax.length} itineraries in Smart Rebooking, approve draft notifications for affected flights, and route ${activeAst.length} open assistance requests to assigned terminal teams.`;
      setCoordinatorRecommendation(unifiedRec);
      setLastAnalysisTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      setActiveAgentIndex(-1);
      setIsAgentsRunning(false);
      showToast('All 7 AI agents completed recovery analysis (demo mode).', 'success');
      return unifiedRec;
    },
    [isAgentsRunning, flights, rawPassengers, assistance, appendLog, showToast]
  );

  // Approve or undo a proposed demo rebooking
  const approveRebooking = useCallback(
    (passengerId, alternativeFlightNumber) => {
      const pax = passengers.find((p) => p.id === passengerId);
      if (!pax) return;
      setRawPassengers((prev) =>
        prev.map((p) =>
          p.id === passengerId
            ? { ...p, approvedRebookingFlight: alternativeFlightNumber, status: 'Rebooked (Demo)' }
            : p
        )
      );
      const flight = flights.find((f) => f.flightNumber === alternativeFlightNumber);
      const draft = {
        id: `NTF-${Math.floor(1000 + Math.random() * 8999)}`,
        passengerId: pax.id,
        passengerName: pax.name,
        flightNumber: alternativeFlightNumber,
        type: 'Alternative flight recommendation',
        subject: `DEMO APPROVED: Proposed Rebooking ${pax.flightNumber} → ${alternativeFlightNumber}`,
        message: `Dear ${pax.name}, an AeroNexus demo operator has marked alternative flight ${alternativeFlightNumber} (${flight?.scheduledDeparture || 'TBD'}, Gate ${flight?.gate || 'TBD'}) as approved for demonstration. No real airline booking was modified.`,
        reason: `Operator approved alternative recovery option from ${pax.flightNumber}.`,
        nextStep: `Present demo boarding pass confirmation at Gate ${flight?.gate || 'TBD'}.`,
        status: 'Draft',
        createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      };
      setNotifications((prev) => [draft, ...prev]);
      appendLog('Rebooking', `Human operator approved demo option ${alternativeFlightNumber} for ${pax.name}.`);
      showToast(`Approved demo option ${alternativeFlightNumber} for ${pax.name}.`, 'success');
    },
    [passengers, flights, appendLog, showToast]
  );

  const undoRebooking = useCallback(
    (passengerId) => {
      setRawPassengers((prev) =>
        prev.map((p) => (p.id === passengerId ? { ...p, approvedRebookingFlight: null, status: 'At Risk' } : p))
      );
      showToast('Rebooking approval reverted to review queue.', 'info');
    },
    [showToast]
  );

  // Notification CRUD
  const addNotification = useCallback(
    (note) => {
      setNotifications((prev) => [note, ...prev]);
      showToast('Draft notification generated.', 'success');
    },
    [showToast]
  );

  const updateNotification = useCallback((id, updates) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, ...updates } : n)));
  }, []);

  const deleteNotification = useCallback(
    (id) => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
      showToast('Notification removed from queue.', 'info');
    },
    [showToast]
  );

  // Assistance CRUD
  const addAssistanceRequest = useCallback(
    (payload) => {
      const pax = rawPassengers.find((p) => p.id === payload.passengerId);
      if (!pax) return;
      const newItem = {
        id: `AST-${500 + assistance.length + 1}`,
        passengerId: pax.id,
        passengerName: pax.name,
        flightNumber: pax.flightNumber,
        category: payload.category,
        priority: payload.priority,
        description: payload.description,
        assignedTeam: payload.assignedTeam,
        status: 'Pending',
        resolutionNote: '',
        createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      };
      setAssistance((prev) => [newItem, ...prev]);
      setRawPassengers((prev) =>
        prev.map((p) =>
          p.id === pax.id ? { ...p, assistanceRequired: payload.category, assistanceStatus: 'Pending' } : p
        )
      );
      appendLog('Assistance', `Created explicit ${payload.category} request for ${pax.name} (${payload.priority}).`);
      showToast(`Assistance request ${newItem.id} created.`, 'success');
    },
    [rawPassengers, assistance.length, appendLog, showToast]
  );

  const updateAssistanceRequest = useCallback(
    (id, updates) => {
      const target = assistance.find((a) => a.id === id);
      setAssistance((prev) => prev.map((a) => (a.id === id ? { ...a, ...updates } : a)));
      if (target && updates.status) {
        setRawPassengers((prev) =>
          prev.map((p) =>
            p.id === target.passengerId
              ? {
                  ...p,
                  assistanceStatus: updates.status,
                  status: updates.status === 'Resolved' && p.status === 'Affected' ? 'Assisted' : p.status,
                }
              : p
          )
        );
      }
      showToast(`Assistance request ${id} updated.`, 'success');
    },
    [assistance, showToast]
  );

  // Disruption Simulator
  const simulateDisruption = useCallback(
    async ({ scenario, targetFlight, delayMinutes, affectedCount, notes }) => {
      const labelMap = {
        delay: `Flight Delay (+${delayMinutes} min)`,
        cancellation: 'Flight Cancellation',
        rainfall: `Heavy Rainfall (+${Math.max(delayMinutes, 75)} min)`,
        missed_connection: 'Missed Connecting Flight Wave',
        gate_change: 'Terminal Gate Change',
      };
      const reasonText = notes?.trim() || `${labelMap[scenario] || 'Disruption'} — simulated what-if event`;

      const updatedFlights = flights.map((f) => {
        if (f.isAlternative) return f;
        if (targetFlight && targetFlight !== 'ALL' && f.flightNumber !== targetFlight) return f;
        if (scenario === 'cancellation') {
          return { ...f, status: 'Cancelled', delayMinutes: Math.max(f.delayMinutes, 180), disruptionReason: reasonText };
        }
        if (scenario === 'rainfall') {
          return { ...f, status: 'Delayed', delayMinutes: Math.max(f.delayMinutes, delayMinutes || 75), disruptionReason: reasonText };
        }
        if (scenario === 'gate_change') {
          return { ...f, status: 'Gate Changed', gate: `${f.terminal}-G28`, delayMinutes: Math.max(f.delayMinutes, 20), disruptionReason: reasonText };
        }
        if (scenario === 'missed_connection') {
          return { ...f, status: 'Delayed', delayMinutes: Math.max(f.delayMinutes, 115), disruptionReason: reasonText };
        }
        return { ...f, status: 'Delayed', delayMinutes: Math.max(f.delayMinutes, delayMinutes), disruptionReason: reasonText };
      });

      const matchingIds = rawPassengers
        .filter((p) => !targetFlight || targetFlight === 'ALL' || p.flightNumber === targetFlight)
        .slice(0, affectedCount)
        .map((p) => p.id);

      const updatedRawPassengers = rawPassengers.map((p) => {
        if (!matchingIds.includes(p.id)) return p;
        return {
          ...p,
          status: scenario === 'cancellation' || scenario === 'missed_connection' ? 'Missed Connection' : 'At Risk',
          approvedRebookingFlight: null,
        };
      });

      setFlights(updatedFlights);
      setRawPassengers(updatedRawPassengers);
      setSimulationCount((c) => c + 1);

      // Add alert
      setAlerts((prev) => [
        {
          id: `ALT-${Date.now()}`,
          severity: scenario === 'cancellation' || scenario === 'missed_connection' ? 'CRITICAL' : 'HIGH',
          flightNumber: targetFlight === 'ALL' ? 'MULTI' : targetFlight,
          title: labelMap[scenario],
          detail: `${matchingIds.length} demo passengers impacted. ${reasonText}`,
          time: 'Just now',
        },
        ...prev.slice(0, 7),
      ]);

      // Generate draft notifications for up to 3 newly affected passengers
      const enrichedAfter = enrichPassengersWithRisk(updatedRawPassengers, updatedFlights);
      const flightMap = Object.fromEntries(updatedFlights.map((f) => [f.flightNumber, f]));
      const notifType =
        scenario === 'cancellation'
          ? 'Flight cancellation'
          : scenario === 'gate_change'
          ? 'Gate change'
          : scenario === 'missed_connection'
          ? 'Connecting-flight risk'
          : 'Flight delay';

      const newDrafts = matchingIds.slice(0, 3).map((pid) => {
        const pax = enrichedAfter.find((p) => p.id === pid);
        return generatePersonalizedNotification(pax, flightMap[pax.flightNumber], notifType);
      });
      setNotifications((prev) => [...newDrafts, ...prev]);

      // Update trend point
      const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const affectedTotal = enrichedAfter.filter((p) => ['Affected', 'At Risk', 'Missed Connection'].includes(p.status)).length;
      const assistedTotal = enrichedAfter.filter((p) => ['Assisted', 'Rebooked (Demo)'].includes(p.status)).length;
      setRecoveryTrend((prev) => [
        ...prev.slice(-6),
        { time: nowTime, affected: affectedTotal, assisted: assistedTotal, pending: Math.max(0, affectedTotal - assistedTotal) },
      ]);

      const historyEntry = {
        id: `SIM-${Date.now()}`,
        scenario: labelMap[scenario],
        targetFlight: targetFlight === 'ALL' ? 'All Active Flights' : targetFlight,
        affectedCount: matchingIds.length,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      };
      setSimulationHistory((prev) => [historyEntry, ...prev.slice(0, 5)]);

      await runMultiAgentAnalysis(updatedFlights, updatedRawPassengers, assistance);
      return { affectedCount: matchingIds.length, draftsCreated: newDrafts.length };
    },
    [flights, rawPassengers, assistance, runMultiAgentAnalysis]
  );

  const resetSimulation = useCallback(() => {
    const clean = getFreshBaseState();
    setFlights(clean.flights);
    setRawPassengers(clean.passengers);
    setAssistance(clean.assistance);
    setNotifications(clean.notifications);
    setAlerts(clean.alerts);
    setAgents(clean.agents);
    setAgentLogs(clean.agentLogs);
    setCoordinatorRecommendation(clean.coordinatorRecommendation);
    setLastAnalysisTime(null);
    setSimulationCount(0);
    setSimulationHistory([]);
    setRecoveryTrend(clean.recoveryTrend);
    localStorage.removeItem(STORAGE_KEY);
    showToast('Simulation reset to baseline fictional demo dataset.', 'info');
  }, [showToast]);

  const value = {
    flights,
    passengers,
    assistance,
    notifications,
    alerts,
    agents,
    agentLogs,
    coordinatorRecommendation,
    lastAnalysisTime,
    isAgentsRunning,
    activeAgentIndex,
    simulationCount,
    simulationHistory,
    chatHistory,
    setChatHistory,
    recoveryTrend,
    dashboardStats,
    toasts,
    showToast,
    dismissToast,
    runMultiAgentAnalysis,
    approveRebooking,
    undoRebooking,
    addNotification,
    updateNotification,
    deleteNotification,
    addAssistanceRequest,
    updateAssistanceRequest,
    simulateDisruption,
    resetSimulation,
    getRebookingOptionsFor: (pax) => getRebookingOptions(pax, flights),
  };

  return <AeroNexusContext.Provider value={value}>{children}</AeroNexusContext.Provider>;
}

export function useAeroNexus() {
  const ctx = useContext(AeroNexusContext);
  if (!ctx) throw new Error('useAeroNexus must be used inside AeroNexusProvider');
  return ctx;
}
