# Final Board Presentation: T8 AI Risk Scoring System

## Slide 1: The Problem
Organizations presently lack a unified risk metric for Executive Reporting, Board-Level Security Visibility, and Insurance Validation. 
Current reports from SIEMs and VAPTs are overly technical, presenting thousands of vulnerabilities without translating them into genuine business risk.

## Slide 2: The Solution
The **T8 Risk Intelligence System**.
A predictive, ML-powered system that aggregates 4 primary signals:
1. Vulnerabilities mapped against Asset Criticality
2. Regulatory Compliance Implementation (ISO 27001/NIST)
3. Threat Exposure (IOC hits)
4. Active Incident Operations

It processes these signals into a single, comprehensive **Cyber Posture Score (0-100)**.

## Slide 3: The Secret Sauce (AI Component)
Generic static formulas fail to capture the reality of a cyberattack. We integrated a Random Forest Regression model trained on thousands of cyber risk scenarios. 

The AI dynamically adjusts how heavily different metrics impact the final score. If an organization is experiencing a massive spike in active incidents, the model automatically reduces the weight of passive compliance gaps and emphasizes the active incident, immediately alerting leadership to the shift in priorities.

## Slide 4: Real-Time Executive Dashboard
We built a premium, secure Executive Dashboard.
- **Glassmorphic UI** providing immediate visibility to non-technical users.
- **Predictive 30-Day Trending** allowing leadership to track the exact ROI of security investments (e.g., "If we hire more SOC analysts, we see the posture score rise").
- **Departmental Heatmaps** highlighting precise business units (e.g. HR vs Finance vs IT) introducing the most risk into the organization.

## Slide 5: Development & SDLC Review
- Delivered within the 2-Month project cycle.
- **Database Architecture**: PostgreSQL housing fully normalized assets, metrics, and incident tables.
- **Tech Stack**: Fast, concurrent Python FastAPI integrated tightly with React.js using Vite.
- Fully simulated and tested against extreme security conditions.
