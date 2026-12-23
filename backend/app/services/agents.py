"""LangGraph-ready Multi-Agent Orchestration Framework (local demo execution).

Each agent inherits from BaseRecoveryAgent so real LLM / LangGraph nodes
can replace the local `execute()` method without changing API contracts.
"""

from abc import ABC, abstractmethod
from datetime import datetime
from typing import Any, Dict, List

from .risk_engine import assess_passenger_risk
from .rebooking import find_rebooking_options
from .notifications import generate_notification


class BaseRecoveryAgent(ABC):
    def __init__(self, agent_id: str, name: str, responsibility: str):
        self.agent_id = agent_id
        self.name = name
        self.responsibility = responsibility

    @abstractmethod
    def execute(self, state: Dict[str, Any]) -> Dict[str, Any]:
        """Run agent logic and update shared pipeline state."""


class PassengerMonitoringAgent(BaseRecoveryAgent):
    def execute(self, state: Dict[str, Any]) -> Dict[str, Any]:
        flights_map = {f["flight_number"]: f for f in state["flights"]}
        affected = [
            p for p in state["passengers"]
            if flights_map.get(p["flight_number"], {}).get("delay_minutes", 0) > 0
            or flights_map.get(p["flight_number"], {}).get("status") in ("Cancelled", "Gate Changed")
        ]
        state["affected_passengers"] = affected
        return {
            "agent_id": self.agent_id,
            "name": self.name,
            "responsibility": self.responsibility,
            "status": "Completed",
            "progress": 100,
            "latest_activity": f"Identified {len(affected)} affected passengers across {len(state['flights'])} monitored flights.",
            "output": {"affected_count": len(affected)},
        }


class FlightAnalysisAgent(BaseRecoveryAgent):
    def execute(self, state: Dict[str, Any]) -> Dict[str, Any]:
        disrupted = [f for f in state["flights"] if f.get("delay_minutes", 0) > 0 or f.get("status") in ("Cancelled", "Gate Changed")]
        max_delay = max((f.get("delay_minutes", 0) for f in disrupted), default=0)
        state["disrupted_flights"] = disrupted
        return {
            "agent_id": self.agent_id,
            "name": self.name,
            "responsibility": self.responsibility,
            "status": "Completed",
            "progress": 100,
            "latest_activity": f"Analyzed {len(disrupted)} disrupted flights; peak simulated delay is {max_delay} min.",
            "output": {"disrupted_flights": len(disrupted), "max_delay_minutes": max_delay},
        }


class RiskAssessmentAgent(BaseRecoveryAgent):
    def execute(self, state: Dict[str, Any]) -> Dict[str, Any]:
        flights_map = {f["flight_number"]: f for f in state["flights"]}
        assessments = []
        for p in state["passengers"]:
            alt_seats = sum(
                f.get("available_seats", 0) for f in state["flights"]
                if f.get("origin") == p["origin"] and f.get("destination") == p["destination"]
                and f.get("flight_number") != p["flight_number"] and f.get("status") != "Cancelled"
            )
            res = assess_passenger_risk(p, flights_map.get(p["flight_number"]), alt_seats)
            assessments.append(res.model_dump())
        state["risk_assessments"] = assessments
        critical = sum(1 for a in assessments if a["level"] == "CRITICAL")
        high = sum(1 for a in assessments if a["level"] == "HIGH")
        return {
            "agent_id": self.agent_id,
            "name": self.name,
            "responsibility": self.responsibility,
            "status": "Completed",
            "progress": 100,
            "latest_activity": f"Scored {len(assessments)} passengers: {critical} CRITICAL, {high} HIGH risk.",
            "output": {"critical": critical, "high": high},
        }


class RebookingRecommendationAgent(BaseRecoveryAgent):
    def execute(self, state: Dict[str, Any]) -> Dict[str, Any]:
        flights_map = {f["flight_number"]: f for f in state["flights"]}
        risk_map = {r["passenger_id"]: r for r in state.get("risk_assessments", [])}
        proposals = {}
        for p in state["passengers"]:
            if risk_map.get(p["id"], {}).get("level") in ("CRITICAL", "HIGH"):
                opts = find_rebooking_options(p, flights_map.get(p["flight_number"]), state["flights"])
                if opts:
                    proposals[p["id"]] = [o.model_dump() for o in opts[:3]]
        state["rebooking_proposals"] = proposals
        return {
            "agent_id": self.agent_id,
            "name": self.name,
            "responsibility": self.responsibility,
            "status": "Completed",
            "progress": 100,
            "latest_activity": f"Generated alternative schedule proposals for {len(proposals)} high/critical-risk passengers.",
            "output": {"passengers_with_options": len(proposals)},
        }


class PassengerCommunicationAgent(BaseRecoveryAgent):
    def execute(self, state: Dict[str, Any]) -> Dict[str, Any]:
        flights_map = {f["flight_number"]: f for f in state["flights"]}
        risk_map = {r["passenger_id"]: r for r in state.get("risk_assessments", [])}
        drafts = []
        for p in state.get("affected_passengers", [])[:6]:
            lvl = risk_map.get(p["id"], {}).get("level", "LOW")
            ntype = "Connecting-flight risk" if lvl in ("CRITICAL", "HIGH") else "Flight delay"
            drafts.append(generate_notification(p, flights_map.get(p["flight_number"]), ntype))
        state["generated_notifications"] = drafts
        return {
            "agent_id": self.agent_id,
            "name": self.name,
            "responsibility": self.responsibility,
            "status": "Completed",
            "progress": 100,
            "latest_activity": f"Drafted {len(drafts)} personalized notification messages awaiting operator review.",
            "output": {"drafts_created": len(drafts)},
        }


class AssistanceCoordinationAgent(BaseRecoveryAgent):
    def execute(self, state: Dict[str, Any]) -> Dict[str, Any]:
        pending = [a for a in state.get("assistance", []) if a.get("status") != "Resolved"]
        urgent = sum(1 for a in pending if a.get("priority") in ("CRITICAL", "HIGH"))
        return {
            "agent_id": self.agent_id,
            "name": self.name,
            "responsibility": self.responsibility,
            "status": "Completed",
            "progress": 100,
            "latest_activity": f"Organized {len(pending)} active assistance requests ({urgent} high/critical priority).",
            "output": {"active_requests": len(pending), "urgent_requests": urgent},
        }


class AICoordinatorAgent(BaseRecoveryAgent):
    def execute(self, state: Dict[str, Any]) -> Dict[str, Any]:
        assessments = state.get("risk_assessments", [])
        critical = sum(1 for a in assessments if a["level"] == "CRITICAL")
        proposals = len(state.get("rebooking_proposals", {}))
        drafts = len(state.get("generated_notifications", []))
        rec = (
            f"Unified Recovery Plan (DEMO — Human Approval Required): Prioritize {critical} critical-risk passengers, "
            f"review {proposals} alternative flight recommendation sets, dispatch {drafts} draft passenger alerts after "
            "verification, and assign ground teams to pending explicit assistance requests."
        )
        state["coordinator_recommendation"] = rec
        return {
            "agent_id": self.agent_id,
            "name": self.name,
            "responsibility": self.responsibility,
            "status": "Awaiting Approval",
            "progress": 100,
            "latest_activity": rec,
            "output": {"recommendation": rec},
        }


def run_multi_agent_pipeline(flights: List[Dict], passengers: List[Dict], assistance: List[Dict]) -> Dict[str, Any]:
    """Execute the 7-agent AeroNexus pipeline sequentially (LangGraph-compatible state dict)."""
    agents: List[BaseRecoveryAgent] = [
        PassengerMonitoringAgent("AGT-01", "Passenger Monitoring Agent", "Identifies passengers affected by flight disruptions."),
        FlightAnalysisAgent("AGT-02", "Flight Analysis Agent", "Checks flight delays and connecting-flight schedules."),
        RiskAssessmentAgent("AGT-03", "Risk Assessment Agent", "Calculates explainable passenger connection risk scores."),
        RebookingRecommendationAgent("AGT-04", "Rebooking Recommendation Agent", "Finds suitable alternative flights from sample schedules."),
        PassengerCommunicationAgent("AGT-05", "Passenger Communication Agent", "Generates personalized passenger notification drafts."),
        AssistanceCoordinationAgent("AGT-06", "Assistance Coordination Agent", "Organizes explicit passenger assistance requests."),
        AICoordinatorAgent("AGT-07", "AI Coordinator Agent", "Synthesizes all outputs into one unified recovery recommendation."),
    ]
    state: Dict[str, Any] = {
        "flights": flights,
        "passengers": passengers,
        "assistance": assistance,
    }
    agent_results = [agent.execute(state) for agent in agents]
    return {
        "mode": "local_simulation",
        "langgraph_ready": True,
        "executed_at": datetime.now().isoformat(),
        "agents": agent_results,
        "coordinator_recommendation": state.get("coordinator_recommendation"),
        "risk_assessments": state.get("risk_assessments", []),
        "rebooking_proposals": state.get("rebooking_proposals", {}),
        "generated_notifications": state.get("generated_notifications", []),
    }
