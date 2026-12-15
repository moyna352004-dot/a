import os
from pathlib import Path
import importlib
from fastapi.testclient import TestClient
from playwright.sync_api import sync_playwright

DB = Path(__file__).with_name("browser-test.sqlite")
DB.unlink(missing_ok=True)
os.environ["PULSEBOARD_DB"] = str(DB)
import app as app_module
app = importlib.reload(app_module).app

client = TestClient(app)
A = {"Authorization": "Bearer test-token-team-a"}
B = {"Authorization": "Bearer test-token-team-b"}
html = Path(__file__).with_name("index.html").read_text()
html = html.replace("<head>", '<head><base href="http://127.0.0.1:8765/">')

def bridge(route):
    request = route.request
    auth = request.headers.get("authorization")
    headers = {"Authorization": auth} if auth else {}
    if request.method == "GET":
        response = client.get("/api/tasks", headers=headers)
    elif request.method == "POST":
        response = client.post("/api/tasks", json=request.post_data_json, headers=headers)
    else:
        route.fulfill(status=405, body="Method not allowed")
        return
    route.fulfill(
        status=response.status_code,
        content_type="application/json",
        body=response.text,
    )

def test_browser_to_api_persistence_and_tenant_boundary():
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 390, "height": 844})
        page.route("**/api/tasks", bridge)
        page.set_content(html, wait_until="domcontentloaded")
        page.get_by_label("Task").fill("Browser persisted task")
        page.get_by_role("button", name="Add task").click()
        page.wait_for_function(
            "document.querySelector('#tasks').textContent.includes('Browser persisted task')"
        )
        assert page.locator("#status").inner_text() == "Task saved"
        browser.close()

    assert client.get("/api/tasks").status_code == 401
    assert client.get("/api/tasks", headers=B).json()["items"] == []
    assert any(
        item["title"] == "Browser persisted task"
        for item in client.get("/api/tasks", headers=A).json()["items"]
    )
