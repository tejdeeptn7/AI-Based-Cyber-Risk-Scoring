# System Architecture: T8 Risk Engine

The T8 Risk Engine utilizes a modern microservice-oriented full-stack architecture. The key components include a highly responsive React frontend, a FastAPI Python service, a real-time Scikit-Learn risk classification model, and a PostgreSQL persistence layer.

```mermaid
graph TD
    %% Define Styles
    classDef frontend fill:#3b82f6,stroke:#1d4ed8,stroke-width:2px,color:#fff
    classDef backend fill:#10b981,stroke:#047857,stroke-width:2px,color:#fff
    classDef ai fill:#8b5cf6,stroke:#6d28d9,stroke-width:2px,color:#fff
    classDef db fill:#f59e0b,stroke:#b45309,stroke-width:2px,color:#fff

    subgraph "Client Tier"
        UI[React.js Vite Frontend]:::frontend
        DB_Entry[Data Entry Module]:::frontend
        Dash[Executive Dashboard]:::frontend
        UI --- DB_Entry
        UI --- Dash
    end

    subgraph "Application Tier (FastAPI)"
        API[API Gateway]:::backend
        CRUD[Data Aggregation Engine]:::backend
        API -- "REST Calls" --> CRUD
    end

    subgraph "Intelligence Tier"
        ML[Random Forest Regressor]:::ai
        Model[ai_model.pkl]:::ai
        CRUD -- "Sends Security Metrics" --> ML
        ML -- "Loads Weights" --> Model
        ML -- "Returns Dynamic Multipliers" --> CRUD
    end

    subgraph "Data Storage Tier"
        PG[(PostgreSQL DB)]:::db
        CRUD -- "SQLAlchemy ORM" --> PG
    end

    %% Connections
    Dash -- "GET /dashboard/{id}" --> API
    DB_Entry -- "POST /add_asset, etc." --> API
```

## Layer Explanations
1. **Client Tier**: A Vite-powered React application using Premium Design aesthetics (glassmorphism, CSS tokens). Separates the dashboard presentation from data ingestion.
2. **Application Tier**: A FastAPI instance that receives incoming REST requests. The `crud.py` file acts as the aggregation engine, filtering raw database logs and transforming them into normalized (0-100 scale) vectors.
3. **Intelligence Tier**: When a request for the dashboard arrives, the aggregation engine fires metrics to `predict_dynamic_weights()`. A pre-trained `scikit-learn` Random Forest dynamically adjusts the severity of risk multipliers.
4. **Data Tier**: A relational database structure tracking the 7 core domains: Organizations, Assets, Vulnerabilities, Compliance, Incidents, Threat Exposures, and Posture History.
