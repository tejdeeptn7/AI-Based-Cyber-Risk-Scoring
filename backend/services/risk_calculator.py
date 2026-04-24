from backend.models import Vulnerability, Incident, ThreatExposure, ComplianceControl


# ------------------ VULNERABILITY SCORE ------------------
def calculate_vulnerability_risk(db, asset_id):
    vulns = db.query(Vulnerability).filter_by(asset_id=asset_id).all()

    score = 0
    for v in vulns:
        if v.severity == "Critical":
            score += 5
        elif v.severity == "High":
            score += 3
        elif v.severity == "Medium":
            score += 2
        else:
            score += 1

    return score


# ------------------ COMPLIANCE SCORE ------------------
def calculate_compliance_score(db):
    controls = db.query(ComplianceControl).all()

    total_weight = sum(c.weight for c in controls) if controls else 0
    implemented_weight = sum(c.weight for c in controls if c.implemented)

    return (implemented_weight / total_weight) * 100 if total_weight else 0


# ------------------ INCIDENT SCORE ------------------
def calculate_incident_score(db, asset_id):
    incidents = db.query(Incident).filter_by(asset_id=asset_id).all()
    return sum(i.impact_score for i in incidents)


# ------------------ THREAT SCORE ------------------
def calculate_threat_score(db, asset_id):
    threats = db.query(ThreatExposure).filter_by(asset_id=asset_id).all()
    return sum(t.threat_level for t in threats)