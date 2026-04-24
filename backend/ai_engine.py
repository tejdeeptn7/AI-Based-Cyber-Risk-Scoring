import joblib
import numpy as np

# Load trained model
model = joblib.load("ai_model.pkl")
import joblib
import numpy as np



def predict_risk(data):
    features = np.array([[
        data["asset_criticality"],
        data["vulnerability_severity"],
        data["compliance_score"],
        data["incident_count"]
    ]])

    prediction = model.predict(features)[0]

    return round(min(100, max(0, prediction)), 2)

def predict_risk(data):
    """
    data = {
        "asset_criticality": int,
        "vulnerability_severity": int,
        "compliance_score": int,
        "incident_count": int
    }
    """

    features = np.array([[
        data["asset_criticality"],
        data["vulnerability_severity"],
        data["compliance_score"],
        data["incident_count"]
    ]])

    prediction = model.predict(features)[0]

    # Normalize score (0–100)
    normalized_score = min(100, max(0, prediction))

    return round(normalized_score, 2)


def predict_dynamic_weights(vuln, comp, threat, incident):
    """
    Predict dynamic weights for risk components based on their values.
    Returns weights that sum to 1, proportional to the input scores.
    """
    total = vuln + comp + threat + incident
    if total == 0:
        # Default equal weights if all scores are zero
        return 0.25, 0.25, 0.25, 0.25
    
    w_v = vuln / total
    w_c = comp / total
    w_t = threat / total
    w_i = incident / total
    
    return w_v, w_c, w_t, w_i