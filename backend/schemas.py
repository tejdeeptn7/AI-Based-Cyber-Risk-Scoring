from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class OrganizationCreate(BaseModel):
    name: str

class AssetCreate(BaseModel):
    organization_id: int
    name: str
    department: str
    criticality: str

class VulnerabilityCreate(BaseModel):
    asset_id: int
    severity: str
    cvss_score: float

class ComplianceCreate(BaseModel):
    organization_id: int
    implemented: int
    total: int

class IncidentCreate(BaseModel):
    organization_id: int
    severity: str
    recovery_time: int

class ThreatExposureCreate(BaseModel):
    organization_id: int
    attack_attempts: int

class DashboardResponse(BaseModel):
    score: float
    label: str
    department_risk: dict
    top_risk_drivers: List[str]
    recommendations: List[str]
    trend_graph: List[dict] # Contains {date: str, score: float}
