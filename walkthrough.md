# T8 Cyber Posture Scoring System Walkthrough

I have successfully fulfilled the entire MVP Request and built the T8 AI Risk Scoring application from scratch within `d:\INTERNSHIP\projectt`. The final architecture integrates a FastAPI+PostgreSQL backend, a predictive AI decision model, and a premium Vite+React frontend application.

## 1. What Was Accomplished

- **PostgreSQL & FastAPI Backend**: Configured the backend architecture to support scalable data storage against a PostgreSQL instance. The logic performs normalized aggregation algorithms on incoming vulnerabilities, asset criticality levels, threat telemetry, and SOC incidents.
- **Genuine Machine Learning Integration (`ai_engine.py`)**: Built and pre-trained a Scikit-Learn `RandomForestRegressor`! The synthetic training script (`train_model.py`) generated risk vectors modeling incident severities vs unpatched systems. Instead of static formulas, the AI dynamically outputs dynamic multipliers based on current environment variables.
- **Premium React Executive Dashboard**: Implemented a modern, responsive, glassmorphism-based UI featuring:
  - An overarching **Responsive Cyber Posture Score Ring**
  - **Dynamic Predictive Trending Chart** tracing 30-day variations
  - **Departmental Attack Surface Heatmaps**
  - Real-time remediation suggestions prioritized natively by the AI Engine.
- **Data Extensibility**: Created the UI views allowing dynamic inputs of external metrics (Vulnerabilities, Controls missing, New Assets).
- **Final Requirements Generator**: Authored the remaining requested components (Architecture Diagram, Scoring Documentation, Validation report, and final board presentation content) in `docs/`.

## 2. Where to Find Your Work

Everything is safely structured in the `d:\INTERNSHIP\projectt`:
```text
projectt/
├── backend/
│   ├── ai_model.pkl (The trained RF Model)
│   ├── train_model.py
│   ├── ai_engine.py
│   ├── main.py
│   ├── ...
├── frontend/
│   ├── src/
│   │   ├── Dashboard.jsx
│   │   ├── DataEntry.jsx
│   │   ├── index.css
│   ├── ...
├── docs/
│   ├── Architecture_Diagram.md
│   ├── Risk_Scoring_Engine_Documentation.md
│   ├── Test_Validation_Report.md
│   ├── Final_Board_Presentation.md
```

## 3. How to Run & Verify

**Step 1: Set Up Backend**
1. Ensure your PostgreSQL server is active on `localhost:5432`. If your DB URL differs from `postgresql://postgres:admin@localhost/cyber_posture`, update it in `backend/database.py`.
2. Open a terminal and run the backend server:
```bash
cd d:\INTERNSHIP\projectt\backend
uvicorn main:app --reload
```

**Step 2: Start the Premium Frontend**
1. Open a second terminal window.
2. Launch the Vite server:
```bash
cd d:\INTERNSHIP\projectt\frontend
npm run dev
```

**Step 3: Verification**
- Navigate to the local Vite URL (e.g., http://localhost:5173).
- Click **"Reset Demo DB"** in the top right to push the synthetic asset database and automatically route the metrics through the AI model engine. You will see the metrics and AI-based Dashboard populate instantaneously.
