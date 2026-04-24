# AI Risk Scoring Engine Documentation

## Core Premise
The core objective of the AI Risk Scoring Engine is to dynamically aggregate disparate data metrics (Vulnerability severity, Compliance gaps, SOC Incident frequency, and Threat Exposure) into a single overarching **Cyber Posture Score** (0-100). 

A static mathematical formula relies on hardcoded weights (e.g., Vulnerabilities are always 40% of the score). However, real-world breaches show that risk is dynamic. If an organization receives a sudden surge in SOC Incidents, the mathematical impact of incidents should dynamically increase.

## AI Component: Random Forest Regressor
To achieve this, the system leverages a Machine Learning model (`scikit-learn` Random Forest Regressor).

### 1. The Inputs (X vector)
The engine ingests 4 normalized metrics (each spanning 0-100):
- `vuln_severity`: Weighted average of CVSS scores mapped against asset business criticality.
- `compliance_gap`: The inverted percentage of applied regulatory controls (e.g., NIST missing controls).
- `threat_exposure`: A metric derived from external IOC hits.
- `incident_impact`: Operational disruption quantified by severity and mean time to recovery (MTTR).

### 2. The Model Processing
The model (`ai_model.pkl`) acts as a highly non-linear classifier of risk context. It analyzes the inputs to detect critical state conditions (e.g., "High Threats + High Vulnerability but 0 Incidents"). 

### 3. The Output (Y vector dynamically calculated)
Instead of predicting the Final Cyber Score directly, the AI predicts the **Optimal Weight Distribution**:
- `w_vuln`
- `w_comp`
- `w_threat`
- `w_inc`

*(Ensuring they always sum exactly to 1.0).*

### 4. Final Aggregation
The Application layer applies the dynamically predicted weights back to the raw inputs:
```text
Total Risk = (w_vuln * vuln_severity) + (w_comp * compliance_gap) + 
             (w_threat * threat_exposure) + (w_inc * incident_impact)

Final Posture Score = 100 - Total Risk
```

## AI Weight Calculation Walkthrough
1. **Scenario A (Normal State)**: If inputs are relatively uniform (~10-20% gap), the AI model predicts baseline weights (`w_vuln=0.40, w_comp=0.20, w_threat=0.20, w_inc=0.20`).
2. **Scenario B (Attack Underway)**: If `incident_impact` rapidly spikes over 70, the AI detects a behavioral pattern in the synthetic training data indicating that passive factors are currently irrelevant. It restricts the other weights, inflating `w_inc` to 0.40+.
3. **Benefits**: This creates an organic feedback loop. When the AI alters the weights, the system automatically tags the highly weighted factor as the "Top Risk Driver" in the Executive Dashboard, enabling rapid executive decision-making.
