"""SQLAlchemy ORM models for AeroNexus (PostgreSQL & SQLite compatible)."""

from datetime import datetime, timezone
from sqlalchemy import Boolean, Column, DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship

from .database import Base


def utc_now() -> datetime:
    return datetime.now(timezone.utc)


class Flight(Base):
    __tablename__ = "flights"

    id = Column(String(32), primary_key=True, index=True)
    flight_number = Column(String(16), unique=True, nullable=False, index=True)
    airline = Column(String(64), nullable=False)
    origin = Column(String(8), nullable=False)
    destination = Column(String(8), nullable=False)
    origin_city = Column(String(64), nullable=False)
    destination_city = Column(String(64), nullable=False)
    scheduled_departure = Column(String(16), nullable=False)
    estimated_departure = Column(String(16), nullable=False)
    scheduled_arrival = Column(String(16), nullable=False)
    gate = Column(String(12), nullable=False)
    terminal = Column(String(12), nullable=False)
    status = Column(String(32), nullable=False, default="On Time")
    delay_minutes = Column(Integer, nullable=False, default=0)
    disruption_reason = Column(String(160), nullable=True)
    available_seats = Column(Integer, nullable=False, default=12)
    is_alternative = Column(Boolean, nullable=False, default=False)


class Passenger(Base):
    __tablename__ = "passengers"

    id = Column(String(24), primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    booking_ref = Column(String(16), nullable=False, index=True)
    tier = Column(String(32), nullable=False, default="Standard")
    flight_number = Column(String(16), ForeignKey("flights.flight_number"), nullable=False)
    origin = Column(String(8), nullable=False)
    destination = Column(String(8), nullable=False)
    connecting_flight = Column(String(16), nullable=True)
    connecting_destination = Column(String(8), nullable=True)
    scheduled_departure = Column(String(16), nullable=False)
    connection_departure = Column(String(16), nullable=True)
    connection_time_minutes = Column(Integer, nullable=True)
    gate = Column(String(12), nullable=False)
    status = Column(String(32), nullable=False, default="Scheduled")
    risk_score = Column(Integer, nullable=False, default=10)
    risk_level = Column(String(16), nullable=False, default="LOW")
    risk_reasons = Column(Text, nullable=False, default="[]")  # JSON list
    assistance_required = Column(String(64), nullable=False, default="None")
    assistance_status = Column(String(32), nullable=False, default="None")
    approved_rebooking_flight = Column(String(16), nullable=True)
    updated_at = Column(DateTime, default=utc_now, onupdate=utc_now)

    assistance_requests = relationship("AssistanceRequest", back_populates="passenger")


class AssistanceRequest(Base):
    __tablename__ = "assistance_requests"

    id = Column(String(24), primary_key=True, index=True)
    passenger_id = Column(String(24), ForeignKey("passengers.id"), nullable=False)
    passenger_name = Column(String(100), nullable=False)
    flight_number = Column(String(16), nullable=False)
    category = Column(String(48), nullable=False)
    priority = Column(String(16), nullable=False)
    description = Column(Text, nullable=False)
    assigned_team = Column(String(64), nullable=False)
    status = Column(String(24), nullable=False, default="Pending")
    resolution_note = Column(Text, nullable=True)
    created_at = Column(String(32), nullable=False)

    passenger = relationship("Passenger", back_populates="assistance_requests")


class NotificationLog(Base):
    __tablename__ = "notifications"

    id = Column(String(24), primary_key=True, index=True)
    passenger_id = Column(String(24), nullable=False)
    passenger_name = Column(String(100), nullable=False)
    flight_number = Column(String(16), nullable=False)
    notification_type = Column(String(48), nullable=False)
    subject = Column(String(160), nullable=False)
    message = Column(Text, nullable=False)
    reason = Column(String(160), nullable=False)
    next_step = Column(String(240), nullable=False)
    status = Column(String(24), nullable=False, default="Draft")
    created_at = Column(String(32), nullable=False)
