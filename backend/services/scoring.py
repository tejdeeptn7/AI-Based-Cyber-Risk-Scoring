from backend.services.risk_calculator import (
    calculate_vulnerability_risk,
    calculate_compliance_score,
    calculate_incident_score,
    calculate_threat_score,
)

# import YOUR AI function
from backend.ai_engine import predict_dynamic_weights


def calculate_final_score(db, asset_id):
    
    vuln = calculate_vulnerability_risk(db, asset_id)
    comp = 100 - calculate_compliance_score(db)
    threat = calculate_threat_score(db, asset_id)
    incident = calculate_incident_score(db, asset_id)

    w_v, w_c, w_t, w_i = predict_dynamic_weights(vuln, comp, threat, incident)

    final_score = 100 - (
        (vuln * w_v) +
        (comp * w_c) +
        (threat * w_t) +
        (incident * w_i)
    )

    return round(final_score, 2)