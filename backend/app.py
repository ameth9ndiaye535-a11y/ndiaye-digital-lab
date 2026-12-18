import os
import hmac
import json
import urllib.request
import urllib.error
from datetime import datetime, timezone
from flask import Flask, request, jsonify, make_response

app = Flask(__name__)
ORIGIN = os.getenv("CORS_ORIGIN", "https://ameth9ndiaye535-a11y.github.io")
SUPABASE_URL = os.getenv("SUPABASE_URL", "").rstrip("/")
SUPABASE_SERVICE_ROLE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "")
N8N_AGENT_URL = os.getenv("N8N_AGENT_URL", "").rstrip("/")
N8N_AUTH_HEADER_NAME = os.getenv("N8N_AUTH_HEADER_NAME", "X-NDIAYE-N8N-TOKEN")
N8N_AUTH_HEADER_VALUE = os.getenv("N8N_AUTH_HEADER_VALUE", "")
DASHBOARD_PASSWORD = os.getenv("DASHBOARD_PASSWORD", "")

def cors(response):
    response.headers["Access-Control-Allow-Origin"] = ORIGIN
    response.headers["Access-Control-Allow-Headers"] = "Content-Type, X-DLAB-ADMIN"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    response.headers["Vary"] = "Origin"
    return response

@app.after_request
def add_cors(response):
    return cors(response)

def admin_ok():
    supplied = request.headers.get("X-DLAB-ADMIN", "")
    return bool(DASHBOARD_PASSWORD and supplied and hmac.compare_digest(supplied, DASHBOARD_PASSWORD))

def supabase_request(method, path, payload=None):
    url = f"{SUPABASE_URL}/rest/v1/{path}"
    data = None if payload is None else json.dumps(payload).encode()
    req = urllib.request.Request(url, data=data, method=method)
    req.add_header("apikey", SUPABASE_SERVICE_ROLE_KEY)
    req.add_header("Authorization", f"Bearer {SUPABASE_SERVICE_ROLE_KEY}")
    req.add_header("Content-Type", "application/json")
    req.add_header("Prefer", "return=representation")
    with urllib.request.urlopen(req, timeout=25) as response:
        raw = response.read().decode()
        return json.loads(raw) if raw else []

def extract_text(data):
    if isinstance(data, dict):
        if isinstance(data.get("output_text"), str):
            return data["output_text"]
        if isinstance(data.get("output"), list):
            parts = []
            for item in data["output"]:
                if isinstance(item, dict):
                    for content in item.get("content", []):
                        if isinstance(content, dict) and isinstance(content.get("text"), str):
                            parts.append(content["text"])
            if parts:
                return "\n".join(parts)
        if isinstance(data.get("message"), str):
            return data["message"]
    return json.dumps(data, ensure_ascii=False)

@app.route("/health", methods=["GET", "OPTIONS"])
def health():
    if request.method == "OPTIONS":
        return ("", 204)
    required = {
        "SUPABASE_URL": bool(SUPABASE_URL),
        "SUPABASE_SERVICE_ROLE_KEY": bool(SUPABASE_SERVICE_ROLE_KEY),
        "N8N_AGENT_URL": bool(N8N_AGENT_URL),
        "N8N_AUTH_HEADER_VALUE": bool(N8N_AUTH_HEADER_VALUE),
        "DASHBOARD_PASSWORD": bool(DASHBOARD_PASSWORD),
    }
    return jsonify({"ok": all(required.values()), "service": "NDIAYE DIGITAL LAB API", "configured": required})

@app.route("/api/missions", methods=["GET", "POST", "OPTIONS"])
def missions():
    if request.method == "OPTIONS":
        return ("", 204)
    if not admin_ok():
        return jsonify({"error": "Accès administrateur refusé."}), 401
    if not all([SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY]):
        return jsonify({"error": "Stockage Supabase non configuré sur le serveur."}), 503
    if request.method == "GET":
        try:
            rows = supabase_request("GET", "mission_runs?select=*&order=created_at.desc&limit=50")
            return jsonify({"missions": rows})
        except Exception:
            return jsonify({"error": "Lecture de l'historique impossible."}), 502

    body = request.get_json(silent=True) or {}
    title = str(body.get("title", "")).strip()
    if len(title) < 3 or len(title) > 500:
        return jsonify({"error": "La mission doit contenir entre 3 et 500 caractères."}), 400
    if not N8N_AGENT_URL or not N8N_AUTH_HEADER_VALUE:
        return jsonify({"error": "Connexion sécurisée à MBAYE non configurée sur le serveur."}), 503

    try:
        saved = supabase_request("POST", "mission_runs", {
            "title": title, "status": "running", "agent_name": "MBAYE"
        })
        mission_id = saved[0]["id"]
    except Exception:
        return jsonify({"error": "Impossible d'enregistrer la mission dans Supabase."}), 502

    try:
        payload = json.dumps({"input": title}).encode()
        req = urllib.request.Request(N8N_AGENT_URL, data=payload, method="POST")
        req.add_header("Content-Type", "application/json")
        req.add_header(N8N_AUTH_HEADER_NAME, N8N_AUTH_HEADER_VALUE)
        with urllib.request.urlopen(req, timeout=180) as response:
            raw = response.read().decode()
            result = json.loads(raw) if raw else {}
        text = extract_text(result)
        conversation_id = result.get("conversation_id") or result.get("conversationId")
        supabase_request("PATCH", f"mission_runs?id=eq.{mission_id}", {
            "status": "completed", "response_text": text,
            "response_json": result, "conversation_id": conversation_id,
            "updated_at": datetime.now(timezone.utc).isoformat()
        })
        return jsonify({"ok": True, "id": mission_id, "status": "completed", "response": text}), 200
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode(errors="replace")[:1200]
        message = f"n8n a répondu HTTP {exc.code}: {detail}"
    except Exception as exc:
        message = f"Exécution n8n impossible: {type(exc).__name__}"
    try:
        supabase_request("PATCH", f"mission_runs?id=eq.{mission_id}", {
            "status": "failed", "error_message": message[:1500],
            "updated_at": datetime.now(timezone.utc).isoformat()
        })
    except Exception:
        pass
    return jsonify({"ok": False, "id": mission_id, "status": "failed", "error": message}), 502

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", "10000")))
