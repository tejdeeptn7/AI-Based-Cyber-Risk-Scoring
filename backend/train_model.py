import pandas as pd
import numpy as np
import joblib

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_squared_error

# -----------------------------
# STEP 1: Generate Training Data
# -----------------------------
def generate_data(n=1000):
    data = []

    for _ in range(n):
        asset_criticality = np.random.randint(1, 6)  # 1–5
        vulnerability_severity = np.random.randint(1, 11)  # 1–10
        compliance_score = np.random.randint(50, 101)  # %
        incident_count = np.random.randint(0, 20)

        # Realistic risk formula (for training target)
        risk_score = (
            asset_criticality * 2 +
            vulnerability_severity * 3 +
            (100 - compliance_score) * 0.5 +
            incident_count * 2
        )

        data.append([
            asset_criticality,
            vulnerability_severity,
            compliance_score,
            incident_count,
            risk_score
        ])

    df = pd.DataFrame(data, columns=[
        "asset_criticality",
        "vulnerability_severity",
        "compliance_score",
        "incident_count",
        "risk_score"
    ])

    return df


# -----------------------------
# STEP 2: Train Model
# -----------------------------
def train():
    df = generate_data(2000)

    X = df.drop("risk_score", axis=1)
    y = df["risk_score"]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    model = RandomForestRegressor(n_estimators=100)
    model.fit(X_train, y_train)

    # Evaluate
    predictions = model.predict(X_test)
    mse = mean_squared_error(y_test, predictions)

    print(f"Model trained successfully! MSE: {mse}")

    # Save model
    joblib.dump(model, "ai_model.pkl")
    print("Model saved as ai_model.pkl")


# -----------------------------
# RUN
# -----------------------------
if __name__ == "__main__":
    train()