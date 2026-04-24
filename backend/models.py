from sqlalchemy import Column, Integer, String, Float, Boolean, ForeignKey, TIMESTAMP
from backend.database import Base
import datetime

# ------------------ ORGANIZATION ------------------
class Organization(Base):
    __tablename__ = "organizations"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True)
    created_at = Column(TIMESTAMP, default=datetime.datetime.utcnow)


# ------------------ ASSETS ------------------
class Asset(Base):
    __tablename__ = "assets"

    id = Column(Integer, primary_key=True, index=True)
    organization_id = Column(Integer, ForeignKey("organizations.id"))

    # Basic info
    name = Column(String)
    type = Column(String)
    department = Column(String)

    # 🔥 AI REQUIRED FIELDS
    asset_criticality = Column(Integer)
    vulnerability_severity = Column(Integer)
    compliance_score = Column(Integer)
    incident_count = Column(Integer)

    created_at = Column(TIMESTAMP, default=datetime.datetime.utcnow)


# ------------------ VULNERABILITIES ------------------
class Vulnerability(Base):
    __tablename__ = "vulnerabilities"

    id = Column(Integer, primary_key=True, index=True)
    asset_id = Column(Integer, ForeignKey("assets.id"))
    severity = Column(Integer)   # 🔥 changed to Integer for AI
    cvss_score = Column(Float)
    description = Column(String)


# ------------------ COMPLIANCE ------------------
class Compliance(Base):
    __tablename__ = "compliance_metrics"

    id = Column(Integer, primary_key=True, index=True)
    organization_id = Column(Integer, ForeignKey("organizations.id"))
    implemented = Column(Integer)
    total = Column(Integer)


class ComplianceControl(Base):
    __tablename__ = "compliance_controls"

    id = Column(Integer, primary_key=True, index=True)
    control_name = Column(String)
    implemented = Column(Boolean)
    weight = Column(Float)


# ------------------ INCIDENTS ------------------
class Incident(Base):
    __tablename__ = "incidents"

    id = Column(Integer, primary_key=True, index=True)
    organization_id = Column(Integer, ForeignKey("organizations.id"))
    asset_id = Column(Integer, ForeignKey("assets.id"))
    severity = Column(Integer)   # 🔥 changed to Integer
    impact_score = Column(Float)
    recovery_time = Column(Integer)


# ------------------ THREAT EXPOSURE ------------------
class ThreatExposure(Base):
    __tablename__ = "threat_exposure"

    id = Column(Integer, primary_key=True, index=True)
    organization_id = Column(Integer, ForeignKey("organizations.id"))
    asset_id = Column(Integer, ForeignKey("assets.id"))
    threat_level = Column(Float)
    attack_attempts = Column(Integer, default=0)


# ------------------ POSTURE HISTORY ------------------
class PostureHistory(Base):
    __tablename__ = "posture_history"

    id = Column(Integer, primary_key=True, index=True)
    organization_id = Column(Integer, ForeignKey("organizations.id"))
    score = Column(Float)
    recorded_at = Column(TIMESTAMP, default=datetime.datetime.utcnow)


# ------------------ FINAL RISK SCORE ------------------
class RiskScore(Base):
    __tablename__ = "risk_scores"

    id = Column(Integer, primary_key=True, index=True)
    asset_id = Column(Integer, ForeignKey("assets.id"))
    posture_score = Column(Float)