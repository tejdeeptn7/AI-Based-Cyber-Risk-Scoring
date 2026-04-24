from fastapi.testclient import TestClient
from app import app
import traceback

client = TestClient(app)

try:
    response = client.post("/seed_dummy_data/1")
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
except Exception as e:
    traceback.print_exc()
