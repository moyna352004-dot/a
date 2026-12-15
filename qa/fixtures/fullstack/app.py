from pathlib import Path
import os
import sqlite3
from fastapi import FastAPI, Header, HTTPException
from fastapi.responses import HTMLResponse
from pydantic import BaseModel, Field

DB_PATH = Path(os.environ.get("PULSEBOARD_DB", Path(__file__).with_name("pulseboard-test.sqlite")))
TOKENS = {
    "test-token-team-a": {"user_id": "user-a", "team_id": "team-a"},
    "test-token-team-b": {"user_id": "user-b", "team_id": "team-b"},
}
app = FastAPI(title="PulseBoard Full-Stack Fixture")

def db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

with db() as conn:
    conn.execute("""CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        team_id TEXT NOT NULL,
        created_by TEXT NOT NULL,
        title TEXT NOT NULL CHECK(length(title) BETWEEN 1 AND 80),
        idempotency_key TEXT NOT NULL,
        UNIQUE(team_id, idempotency_key)
    )""")

def current_user(authorization: str | None):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Authentication required")
    user = TOKENS.get(authorization[7:])
    if not user:
        raise HTTPException(status_code=401, detail="Invalid test token")
    return user

class TaskIn(BaseModel):
    title: str = Field(min_length=1, max_length=80)
    idempotency_key: str = Field(min_length=8, max_length=80)

@app.get("/", response_class=HTMLResponse)
def home():
    return Path(__file__).with_name("index.html").read_text()

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/api/tasks")
def list_tasks(authorization: str | None = Header(default=None)):
    user = current_user(authorization)
    with db() as conn:
        rows = conn.execute(
            "SELECT id,title,created_by FROM tasks WHERE team_id=? ORDER BY id",
            (user["team_id"],),
        ).fetchall()
    return {"items": [dict(row) for row in rows]}

@app.post("/api/tasks")
def create_task(payload: TaskIn, authorization: str | None = Header(default=None)):
    user = current_user(authorization)
    with db() as conn:
        conn.execute(
            """INSERT OR IGNORE INTO tasks(team_id,created_by,title,idempotency_key)
               VALUES(?,?,?,?)""",
            (user["team_id"], user["user_id"], payload.title, payload.idempotency_key),
        )
        row = conn.execute(
            "SELECT id,title,created_by FROM tasks WHERE team_id=? AND idempotency_key=?",
            (user["team_id"], payload.idempotency_key),
        ).fetchone()
    return {"item": dict(row)}
