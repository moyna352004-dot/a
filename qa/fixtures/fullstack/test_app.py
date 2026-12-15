import os
from pathlib import Path
DB = Path(__file__).with_name("pulseboard-test.sqlite")
DB.unlink(missing_ok=True)
os.environ["PULSEBOARD_DB"] = str(DB)
from fastapi.testclient import TestClient
from app import app

client = TestClient(app)
A = {"Authorization": "Bearer test-token-team-a"}
B = {"Authorization": "Bearer test-token-team-b"}

def test_unauthorized():
    assert client.get("/api/tasks").status_code == 401

def test_create_and_idempotency():
    payload = {"title": "Persist a task", "idempotency_key": "test-key-0001"}
    first = client.post("/api/tasks", json=payload, headers=A)
    second = client.post("/api/tasks", json=payload, headers=A)
    assert first.status_code == 200 and second.status_code == 200
    assert first.json()["item"]["id"] == second.json()["item"]["id"]

def test_tenant_isolation():
    assert any(x["title"] == "Persist a task" for x in client.get("/api/tasks", headers=A).json()["items"])
    assert client.get("/api/tasks", headers=B).json()["items"] == []

def test_validation():
    response = client.post("/api/tasks", json={"title": "", "idempotency_key": "test-key-0002"}, headers=A)
    assert response.status_code == 422
