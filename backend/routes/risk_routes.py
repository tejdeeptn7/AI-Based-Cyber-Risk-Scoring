from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend.database import SessionLocal
from backend.models import (
    Asset,
    Vulnerability,
    Compliance,
    Incident,
    ThreatExposure
)
from backend.ai_engine import predict_risk

router = APIRouter()

# -----------------------------
# DB Dependency
# -----------------------------
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# -----------------------------
# ADD ASSET
# -----------------------------
@router.post("/add-asset")
def add_asset(
    asset_criticality: int,
    vulnerability_severity: int,
    compliance_score: int,
    incident_count: int,
    db: Session = Depends(get_db)
):
    asset = Asset(
        asset_criticality=asset_criticality,
        vulnerability_severity=vulnerability_severity,
        compliance_score=compliance_score,
        incident_count=incident_count
    )

    db.add(asset)
    db.commit()
    db.refresh(asset)

    return {"message": "Asset added successfully"}

# -----------------------------
# ADD VULNERABILITY
# -----------------------------
@router.post("/add-vulnerability")
def add_vulnerability(
    asset_id: int,
    severity: int,
    cvss_score: float,
    description: str,
    db: Session = Depends(get_db)
):
    vuln = Vulnerability(
        asset_id=asset_id,
        severity=severity,
        cvss_score=cvss_score,
        description=description
    )

    db.add(vuln)
    db.commit()

    return {"message": "Vulnerability added"}

# -----------------------------
# ADD COMPLIANCE
# -----------------------------
@router.post("/add-compliance")
def add_compliance(
    organization_id: int,
    implemented: int,
    total: int,
    db: Session = Depends(get_db)
):
    comp = Compliance(
        organization_id=organization_id,
        implemented=implemented,
        total=total
    )

    db.add(comp)
    db.commit()

    return {"message": "Compliance added"}

# -----------------------------
# ADD INCIDENT
# -----------------------------
@router.post("/add-incident")
def add_incident(
    organization_id: int,
    asset_id: int,
    severity: int,
    impact_score: float,
    recovery_time: int,
    db: Session = Depends(get_db)
):
    incident = Incident(
        organization_id=organization_id,
        asset_id=asset_id,
        severity=severity,
        impact_score=impact_score,
        recovery_time=recovery_time
    )

    db.add(incident)
    db.commit()

    return {"message": "Incident added"}

# -----------------------------
# ADD THREAT EXPOSURE
# -----------------------------
@router.post("/add-threat")
def add_threat(
    organization_id: int,
    asset_id: int,
    threat_level: float,
    attack_attempts: int,
    db: Session = Depends(get_db)
):
    threat = ThreatExposure(
        organization_id=organization_id,
        asset_id=asset_id,
        threat_level=threat_level,
        attack_attempts=attack_attempts
    )

    db.add(threat)
    db.commit()

    return {"message": "Threat added"}

# -----------------------------
# DASHBOARD (FINAL AI + LOGIC)
# -----------------------------
@router.get("/dashboard")
def get_dashboard(db: Session = Depends(get_db)):

    assets = db.query(Asset).all()
    vulnerabilities = db.query(Vulnerability).all()
    compliance = db.query(Compliance).first()
    incidents = db.query(Incident).all()
    threats = db.query(ThreatExposure).all()

    if not assets:
        return {"message": "No data found"}

    # -----------------------------
    # 1. ASSET CRITICALITY
    # -----------------------------
    avg_criticality = sum(a.asset_criticality for a in assets) / len(assets)

    # -----------------------------
    # 2. VULNERABILITY SCORE
    # -----------------------------
    avg_vuln = (
        sum(v.cvss_score for v in vulnerabilities) / len(vulnerabilities)
        if vulnerabilities else 5   # default medium risk
    )

    # -----------------------------
    # 3. COMPLIANCE SCORE
    # -----------------------------
    if compliance and compliance.total > 0:
        compliance_score = (compliance.implemented / compliance.total) * 100
    else:
        compliance_score = 70  # default moderate

    # -----------------------------
    # 4. INCIDENT IMPACT
    # -----------------------------
    incident_score = (
        sum(i.impact_score for i in incidents)
        if incidents else 5
    )

    # -----------------------------
    # 5. THREAT EXPOSURE
    # -----------------------------
    threat_score = (
        sum(t.threat_level for t in threats)
        if threats else 5
    )

    # -----------------------------
    # 6. WEIGHTED RISK
    # -----------------------------
    risk_value = (
        (avg_vuln * 0.3) +
        ((100 - compliance_score) * 0.2) +
        (incident_score * 0.25) +
        (threat_score * 0.25)
    )

    # -----------------------------
    # 7. AI INPUT
    # -----------------------------
    ai_input = {
        "asset_criticality": int(avg_criticality),
        "vulnerability_severity": int(avg_vuln),
        "compliance_score": int(compliance_score),
        "incident_count": len(incidents)
    }

    ai_score = predict_risk(ai_input)

    # -----------------------------
    # 8. FINAL SCORE
    # -----------------------------
    final_score = max(0, min(100, ai_score - risk_value))

    # -----------------------------
    # 9. RISK LEVEL
    # -----------------------------
    if final_score >= 80:
        level = "Strong"
    elif final_score >= 60:
        level = "Moderate"
    elif final_score >= 40:
        level = "High"
    else:
        level = "Critical"

    return {
        "cyber_risk_score": round(final_score, 2),
        "risk_level": level,
        "assets_count": len(assets),
        "breakdown": {
            "asset_criticality": avg_criticality,
            "vulnerability_score": avg_vuln,
            "compliance_score": compliance_score,
            "incident_score": incident_score,
            "threat_score": threat_score
        }
    }