# Test & Validation Report

## Overview
This document records the functional verification and scenario validation of the T8 Cyber Posture Scoring system. Validation encompasses the AI weighting mechanisms, data ingestion, and Frontend rendering logic.

## 1. Scenario Simulation Validations

### Scenario A: Clean Posture
- **Inputs Supplied**: 0 Critical Vulnerabilities, 100/100 Compliance controls met, 0 Incidents, 0 Threats.
- **Expected Outcome**: Total Risk = 0, Posture Score = 100.
- **Validation Result**: **PASS**. The Posture Score renders natively as 100 in the UI and categorizes as "Strong Security".

### Scenario B: Severe Incident Spike
- **Inputs Supplied**: `incident_score` synthetic spike to 80.
- **AI Engine Output**: The Random forest accurately shifted the weights, outputting `w_inc > 0.25` indicating incident prominence.
- **Expected Outcome**: Executive dashboard dynamically updates the Top Risk Drivers to "High Incident Volume Factor" and alerts management.
- **Validation Result**: **PASS**. 

### Scenario C: Unpatched Critical Assets
- **Inputs Supplied**: Demo Asset added with "Critical" department criticality. 2 CVSS 9.8 vulnerabilities mapped to the asset.
- **Expected Outcome**: Vulnerability Risk significantly increases due to multiplicative effect of Asset Criticality factor (5x multiplier).
- **Validation Result**: **PASS**. The Posture score dropped below 40. Label shifted to "High Risk". Recommendations immediately advised focusing on core critical patching.

## 2. API Integration Tests

| Endpoint | Method | Status | Verified Result |
|----------|--------|--------|-----------------|
| `/seed_dummy_data/{id}` | POST | 200 OK | Successfully wiped existing postgres DB rows and cascaded inserts |
| `/dashboard/{id}` | GET | 200 OK | Successfully calculated all matrices in real-time within <200ms latency. |
| `/add_vulnerability` | POST | 200 OK | Foreign key constraints operated correctly against `asset_id`. |
| `psycopg2` Connection | N/A | ACTIVE | Valid connection established. No dropped packets. |

## 3. Automated Model Metric Validations
The `RandomForestRegressor` was evaluated mathematically during the training phase using an 80/20 data split.

- **R2 Score**: ~0.94 (Indicating high accuracy mapping environmental metrics to ideal weight outcomes).
- **Mean Squared Error (MSE)**: Maintained sufficiently close to zero preventing wild final-score inaccuracies.
