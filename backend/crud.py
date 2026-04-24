from sqlalchemy.orm import Session
import backend.models as models
import backend.schemas as schemas
import datetime
from backend.ai_engine import predict_dynamic_weights

def create_organization(db: Session, name: str):
    org = models.Organization(name=name)
    db.add(org)
    db.commit()
    db.refresh(org)
    return org

def calculate_dashboard_metrics(db: Session, organization_id: int):
    # Fetch Data
    assets = db.query(models.Asset).filter(models.Asset.organization_id == organization_id).all()
    asset_ids = [a.id for a in assets]
    vulnerabilities = db.query(models.Vulnerability).filter(models.Vulnerability.asset_id.in_(asset_ids)).all() if asset_ids else []
    compliance = db.query(models.Compliance).filter(models.Compliance.organization_id == organization_id).order_by(models.Compliance.id.desc()).first()
    threats = db.query(models.ThreatExposure).filter(models.ThreatExposure.organization_id == organization_id).order_by(models.ThreatExposure.id.desc()).first()
    incidents = db.query(models.Incident).filter(models.Incident.organization_id == organization_id).all()
    history = db.query(models.PostureHistory).filter(models.PostureHistory.organization_id == organization_id).order_by(models.PostureHistory.recorded_at.asc()).limit(90).all()

    # Asset Criticality Factor Mapping
    criticality_factor = {"Critical": 5, "High": 3, "Medium": 2, "Low": 1}

    # Department Risk Calculation
    department_risk = {}
    vuln_score = 0
    asset_map = {a.id: a for a in assets}

    for v in vulnerabilities:
        asset = asset_map.get(v.asset_id)
        if asset:
            dept = asset.department
            factor = criticality_factor.get(asset.criticality, 1)
            # Weighted Vulnerability Risk for this vulnerability
            risk = v.cvss_score * factor
            vuln_score += risk
            
            if dept not in department_risk:
                department_risk[dept] = 0
            department_risk[dept] += risk

    # Normalize vulnerability score (arbitrary scaling for MVP, Max ~100)
    vuln_score_scaled = min(100, vuln_score / 10) if vuln_score > 0 else 0

    # Compliance Gap Calculation
    compliance_gap = 0
    if compliance and compliance.total:
        compliance_score = (compliance.implemented / compliance.total) * 100
        compliance_gap = 100 - compliance_score

    # Threat Exposure
    threat_score = (threats.attack_attempts * 2) if threats else 0

    # Incident Impact
    incident_score = len(incidents) * 5

    # ✅ Invoke Genuine AI Model for Dynamic Weights
    w_vuln, w_comp, w_threat, w_inc = predict_dynamic_weights(
        vuln_score_scaled, 
        compliance_gap, 
        threat_score, 
        incident_score
    )

    total_risk = (
        w_vuln * vuln_score_scaled +
        w_comp * compliance_gap +
        w_threat * min(100, threat_score) +
        w_inc * min(100, incident_score)
    )

    final_score = round(max(0, 100 - total_risk), 1)

    # Save to history 
    new_history = models.PostureHistory(organization_id=organization_id, score=final_score)
    db.add(new_history)
    db.commit()

    # Determine Label
    label = "Critical Risk"
    if final_score >= 80: label = "Strong Security"
    elif final_score >= 60: label = "Moderate Risk"
    elif final_score >= 40: label = "High Risk"

    # Identify Top Risk Drivers & Recommendations
    top_risk_drivers = []
    recommendations = []

    if w_inc > 0.25 and incident_score > 20: 
        top_risk_drivers.append("High Incident Volume Factor")
        recommendations.append("Investigate recent security incidents; AI Model confirms this is your primary risk driver.")
    if w_threat > 0.25 and threat_score > 30:
        top_risk_drivers.append("Elevated Threat Exposure")
        recommendations.append("Update firewall rules and monitor IOCs due to repeated attack attempts.")
    if compliance_gap > 30:
        top_risk_drivers.append(f"Significant Compliance Gap ({round(compliance_gap)}%)")
        recommendations.append("Prioritize implementing remaining compliance controls.")
    if vuln_score_scaled > 30:
        top_risk_drivers.append("Unpatched High-Critical Assets")
        recommendations.append("Patch vulnerabilities on Critical & High assets immediately.")

    if not top_risk_drivers:
        top_risk_drivers.append("No immediate severe risk drivers.")
        recommendations.append("Maintain current security posture and continuous monitoring.")

    # Format Trend Graph
    trend_graph = []
    for h in history:
        trend_graph.append({
            "date": h.recorded_at.isoformat(),
            "score": h.score
        })
    trend_graph.append({
        "date": datetime.datetime.utcnow().isoformat(),
        "score": final_score
    })

    return {
        "score": final_score,
        "label": label,
        "department_risk": department_risk,
        "top_risk_drivers": top_risk_drivers,
        "recommendations": recommendations,
        "trend_graph": trend_graph[-30:] # Last 30 points
    }
