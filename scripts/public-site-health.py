#!/usr/bin/env python3
"""Health check and repair for the public profile website (phone-hosted).

Run by Hermes cron as a no-agent script every 2 minutes. Silent while healthy.
Prints a message when it detects a problem, performs a repair, recovers from
an outage, or while an outage persists (re-alert at most every 30 minutes).

Checks: local Node health endpoint, tailscaled backend state, public Funnel
443 route via the local tailscaled API, and an end-to-end fetch of the public
URL. Repairs: restart profile-site, restart tailscaled, re-apply Funnel 443.
State: ~/.local/state/hermes-public-site-health.json (+ .log for events).
"""

from __future__ import annotations

import json
import os
import subprocess
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

HOME = Path(os.path.expanduser("~"))
SITE_URL = os.environ.get(
    "PUBLIC_SITE_HEALTH_SITE_URL", "https://phone-router-phone.taila03a31.ts.net/"
)
HEALTH_URL = os.environ.get(
    "PUBLIC_SITE_HEALTH_HEALTH_URL", "http://127.0.0.1:18082/health"
)
HOST_PORT = "phone-router-phone.taila03a31.ts.net:443"
EXPECTED_PROXY = "http://127.0.0.1:18082"
EXPECTED_SITE_TEXT = "Michael Banucu"
PUBLIC_URLS = [
    SITE_URL,
    "https://michaelbanucu.pages.dev/",
    "https://michaelbanucu.is-a.dev/",
]

SOCKET = HOME / "tailscaled.sock"
CURL = "/data/data/com.termux/files/usr/bin/curl"
SV = "/data/data/com.termux/files/usr/bin/sv"
SVDIR = "/data/data/com.termux/files/usr/var/service"
SERVICE_DAEMON = "/data/data/com.termux/files/usr/bin/service-daemon"
PROOT = "/data/data/com.termux/files/usr/bin/proot"
TS_BIN = HOME / "bin" / "tailscale"
GH_BIN = "/data/data/com.termux/files/usr/bin/gh"
GH_REPO = "MBanucu/profile-site-dynamic"
GH_WORKFLOW = "uptime-check.yml"
GITHUB_FRESH_SECONDS = 12 * 3600
GITHUB_REALERT_SECONDS = 12 * 3600

STATE_DIR = HOME / ".local" / "state"
STATE_FILE = STATE_DIR / "hermes-public-site-health.json"
EVENT_LOG = STATE_DIR / "hermes-public-site-health.log"
REALERT_SECONDS = 1800
DRY_RUN = os.environ.get("PUBLIC_SITE_HEALTH_DRY_RUN") == "1"


def now_iso() -> str:
    return datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds")


def log_event(text: str) -> None:
    try:
        STATE_DIR.mkdir(parents=True, exist_ok=True)
        with EVENT_LOG.open("a", encoding="utf-8") as fh:
            fh.write(f"{now_iso()} {text}\n")
    except OSError:
        pass


def run_cmd(cmd: list[str], timeout: float, env: dict | None = None):
    try:
        proc = subprocess.run(
            cmd, capture_output=True, text=True, timeout=timeout, env=env
        )
        return proc
    except subprocess.TimeoutExpired:
        return None
    except OSError:
        return None


def sv_cmd(args: list[str], timeout: float = 15):
    env = os.environ.copy()
    env["SVDIR"] = SVDIR
    env["PATH"] = "/data/data/com.termux/files/usr/bin:" + env.get("PATH", "")
    return run_cmd([SV, *args], timeout, env=env)


def check_local_health() -> tuple[bool, str]:
    proc = run_cmd(
        [
            CURL,
            "-sS",
            "--max-time",
            "4",
            "-o",
            "-",
            "-w",
            "\n__CODE__:%{http_code}",
            HEALTH_URL,
        ],
        6,
    )
    if proc is None:
        return False, "curl failed or timed out"
    body, sep, code = proc.stdout.rpartition("\n__CODE__:")
    code = code.strip() if sep else ""
    body = body if sep else proc.stdout
    ok = False
    if proc.returncode == 0 and code == "200":
        try:
            payload = json.loads(body)
            ok = payload.get("ok") is True
        except (ValueError, TypeError):
            ok = False
    detail = f"HTTP {code or 'none'}"
    if proc.returncode != 0:
        detail += f", curl rc={proc.returncode}"
        if proc.stderr.strip():
            detail += f", {proc.stderr.strip().splitlines()[-1][:160]}"
    elif not ok:
        snip = " ".join(body.split())[:80]
        detail += f", unexpected body {snip!r}"
    return ok, detail


def tailscale_api(path: str) -> tuple[dict | None, str]:
    proc = run_cmd(
        [
            CURL,
            "-sS",
            "--max-time",
            "3",
            "--unix-socket",
            str(SOCKET),
            f"http://local-tailscaled.sock{path}",
        ],
        5,
    )
    if proc is None:
        return None, "tailscaled API timed out"
    if proc.returncode != 0:
        err = proc.stderr.strip().splitlines()[-1][:160] if proc.stderr.strip() else f"curl rc={proc.returncode}"
        return None, f"tailscaled API unavailable ({err})"
    try:
        return json.loads(proc.stdout), ""
    except ValueError:
        return None, "tailscaled API returned invalid JSON"


def check_backend() -> tuple[bool, str]:
    status, err = tailscale_api("/localapi/v0/status")
    if status is None:
        return False, err
    state = status.get("BackendState")
    if state == "Running":
        return True, "Running"
    return False, f"BackendState={state}"


def check_serve_config() -> tuple[bool, str]:
    cfg, err = tailscale_api("/localapi/v0/serve-config")
    if cfg is None:
        return False, err
    web = cfg.get("Web", {}) if isinstance(cfg, dict) else {}
    entry = web.get(HOST_PORT, {}) if isinstance(web, dict) else {}
    handlers = entry.get("Handlers", {}) if isinstance(entry, dict) else {}
    root = handlers.get("/", {}) if isinstance(handlers, dict) else {}
    proxy = str(root.get("Proxy", "")).rstrip("/") if isinstance(root, dict) else ""
    allow = cfg.get("AllowFunnel", {}) if isinstance(cfg, dict) else {}
    funnel_on = isinstance(allow, dict) and allow.get(HOST_PORT) is True
    if proxy == EXPECTED_PROXY and funnel_on:
        return True, "ok"
    return False, f"Proxy={proxy or 'missing'}, AllowFunnel={funnel_on}"


def check_public(url: str) -> tuple[bool, str]:
    proc = run_cmd(
        [
            CURL,
            "-sS",
            "-L",
            "--connect-timeout",
            "5",
            "--max-time",
            "12",
            "-w",
            "\n__CODE__:%{http_code}",
            url,
        ],
        16,
    )
    if proc is None:
        return False, "curl failed or timed out"
    body, sep, code = proc.stdout.rpartition("\n__CODE__:")
    code = code.strip() if sep else ""
    body = body if sep else proc.stdout
    text_ok = EXPECTED_SITE_TEXT in body
    ok = proc.returncode == 0 and code == "200" and text_ok
    detail = f"{url}: HTTP {code or 'none'}, {len(body.encode('utf-8', 'replace'))} bytes"
    if proc.returncode != 0:
        detail += f", curl rc={proc.returncode}"
        if proc.stderr.strip():
            detail += f", {proc.stderr.strip().splitlines()[-1][:160]}"
    elif code == "200" and not text_ok:
        detail += ", expected page text missing"
    return ok, detail


def parse_ts(value: str) -> float:
    try:
        return datetime.fromisoformat(value.replace("Z", "+00:00")).timestamp()
    except (TypeError, ValueError):
        return 0.0


def check_github_cron() -> tuple[bool, str, str]:
    """Check the latest scheduled GitHub Actions uptime-check run."""
    proc = run_cmd(
        [
            GH_BIN,
            "api",
            f"repos/{GH_REPO}/actions/workflows/{GH_WORKFLOW}",
            "--jq",
            ".state",
        ],
        20,
    )
    if proc is None or proc.returncode != 0:
        err = ""
        if proc is not None and proc.stderr.strip():
            err = proc.stderr.strip().splitlines()[-1][:160]
        return False, "api-error", f"could not query GitHub workflow ({err or 'gh api failed'})"
    state = proc.stdout.strip()
    if state != "active":
        return False, f"state:{state}", f"GitHub workflow state is {state}"

    proc = run_cmd(
        [
            GH_BIN,
            "run",
            "list",
            "--repo",
            GH_REPO,
            "--workflow",
            GH_WORKFLOW,
            "--limit",
            "30",
            "--json",
            "databaseId,event,status,conclusion,createdAt,updatedAt,url",
        ],
        25,
    )
    if proc is None or proc.returncode != 0:
        err = ""
        if proc is not None and proc.stderr.strip():
            err = proc.stderr.strip().splitlines()[-1][:160]
        return False, "runs-api-error", f"could not list GitHub workflow runs ({err or 'gh run list failed'})"
    try:
        runs = json.loads(proc.stdout or "[]")
    except ValueError:
        return False, "runs-api-error", "GitHub workflow runs returned invalid JSON"
    runs = [r for r in runs if isinstance(r, dict)]
    runs.sort(key=lambda r: parse_ts(str(r.get("createdAt") or "")), reverse=True)
    scheduled = [r for r in runs if r.get("event") == "schedule"]
    if not scheduled:
        if runs:
            r0 = runs[0]
            detail = (
                f"no scheduled runs yet; latest run is {r0.get('event')} "
                f"{r0.get('status')}/{r0.get('conclusion') or 'pending'} at {r0.get('createdAt')}"
            )
        else:
            detail = "no runs recorded yet"
        return False, "no-schedule-runs", detail

    r = scheduled[0]
    rid = r.get("databaseId")
    status = str(r.get("status") or "")
    conclusion = str(r.get("conclusion") or "none")
    created = str(r.get("createdAt") or "")
    age = max(0.0, time.time() - parse_ts(created))
    age_txt = "just now" if age < 90 else f"{round(age / 60)}m ago"
    url = str(r.get("url") or "")

    if status != "completed":
        if age <= GITHUB_FRESH_SECONDS:
            return True, f"pending:{rid}:{status}", f"latest scheduled run {rid} is {status} ({age_txt})"
        return False, f"stuck:{rid}:{status}", f"latest scheduled run {rid} has been {status} for {age_txt}"
    if conclusion != "success":
        detail = f"latest scheduled run {rid} ended {conclusion} ({age_txt})"
        if url:
            detail += f" {url}"
        return False, f"failure:{rid}:{conclusion}", detail
    if age > GITHUB_FRESH_SECONDS:
        return (
            False,
            f"stale:{rid}",
            f"latest scheduled run {rid} succeeded but was {age_txt} ago (expected every 5m; threshold 20m)",
        )
    return True, f"ok:{rid}", f"latest scheduled run {rid} succeeded ({age_txt})"


def restart_profile_site() -> str:
    if DRY_RUN:
        return "would restart profile-site (dry run)"
    proc = sv_cmd(["restart", "profile-site"])
    if proc is None or proc.returncode != 0:
        msg = "sv restart profile-site failed"
        if proc is not None:
            msg += ": " + (proc.stdout + proc.stderr).strip()[:160]
        ran = run_cmd([SERVICE_DAEMON, "start"], 15)
        time.sleep(3)
        proc = sv_cmd(["restart", "profile-site"])
        if proc is None or proc.returncode != 0:
            extra = ""
            if proc is not None:
                extra = ": " + (proc.stdout + proc.stderr).strip()[:120]
            return msg + " (service-daemon start attempted" + extra + ")"
        return "restarted profile-site via service-daemon fallback"
    return "restarted profile-site"


def wait_for_local_health(seconds: float = 10.0) -> tuple[bool, str]:
    deadline = time.time() + seconds
    ok, detail = check_local_health()
    while not ok and time.time() < deadline:
        time.sleep(0.7)
        ok, detail = check_local_health()
    return ok, detail


def restart_tailscaled(actions: list[str]) -> tuple[bool, str]:
    if DRY_RUN:
        actions.append("would restart tailscaled (dry run)")
        return False, "dry run"
    proc = sv_cmd(["restart", "tailscaled"])
    if proc is None or proc.returncode != 0:
        msg = "sv restart tailscaled failed"
        if proc is not None:
            msg += ": " + (proc.stdout + proc.stderr).strip()[:160]
        actions.append(msg)
    else:
        actions.append("restarted tailscaled")
    deadline = time.time() + 15
    ok, detail = check_backend()
    while not ok and time.time() < deadline:
        time.sleep(1.0)
        ok, detail = check_backend()
    return ok, detail


def restore_funnel() -> str:
    if DRY_RUN:
        return "would re-apply funnel 443 (dry run)"
    proc = run_cmd(
        [
            PROOT,
            "-0",
            str(TS_BIN),
            f"--socket={SOCKET}",
            "funnel",
            "--bg",
            "--https=443",
            EXPECTED_PROXY,
        ],
        25,
    )
    if proc is None:
        return "funnel re-apply timed out"
    if proc.returncode != 0:
        err = (proc.stdout + proc.stderr).strip().splitlines()
        return "funnel re-apply failed: " + (err[-1][:180] if err else f"rc={proc.returncode}")
    deadline = time.time() + 6
    ok, detail = check_serve_config()
    while not ok and time.time() < deadline:
        time.sleep(0.8)
        ok, detail = check_serve_config()
    if ok:
        return "re-applied Funnel 443 -> http://127.0.0.1:18082"
    return f"funnel re-apply ran but config still wrong ({detail})"


def load_state() -> dict:
    try:
        data = json.loads(STATE_FILE.read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else {}
    except (OSError, ValueError):
        return {}


def save_state(state: dict) -> None:
    try:
        STATE_DIR.mkdir(parents=True, exist_ok=True)
        tmp = STATE_FILE.with_suffix(".tmp")
        tmp.write_text(json.dumps(state, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        os.chmod(tmp, 0o600)
        os.replace(tmp, STATE_FILE)
    except OSError:
        pass


def main() -> int:
    started = time.time()
    prev = load_state()
    previous_status = prev.get("status")

    health_ok, health_detail = check_local_health()
    backend_ok, backend_detail = check_backend()
    if backend_ok:
        serve_ok, serve_detail = check_serve_config()
    else:
        serve_ok, serve_detail = False, "not checked (tailscaled not running)"

    problems: list[str] = []
    actions: list[str] = []
    tailscaled_restarted = False

    if not health_ok:
        problems.append(f"local site health failed ({health_detail})")
        actions.append(restart_profile_site())
        health_ok, health_detail = wait_for_local_health(10.0)

    if not backend_ok:
        problems.append(f"tailscaled not running ({backend_detail})")
        backend_ok, backend_detail = restart_tailscaled(actions)
        tailscaled_restarted = True
        if backend_ok:
            serve_ok, serve_detail = check_serve_config()

    if backend_ok and not serve_ok:
        problems.append(f"Funnel 443 config wrong ({serve_detail})")
        actions.append(restore_funnel())
        serve_ok, serve_detail = check_serve_config()

    public_results: dict[str, tuple[bool, str]] = {}
    public_ok = False
    public_detail = "not checked (local stack unhealthy)"
    if health_ok and backend_ok and serve_ok:
        for url in PUBLIC_URLS:
            ok, detail = check_public(url)
            public_results[url] = (ok, detail)
            if not ok:
                time.sleep(2.0)
                ok2, detail2 = check_public(url)
                public_results[url] = (ok2, detail2)
        all_ok = all(v[0] for v in public_results.values())
        if public_results:
            public_ok = all_ok
            failing = [f"{u}: {d}" for u, (ok, d) in public_results.items() if not ok]
            public_detail = "; ".join(failing) if failing else "all public URLs ok"
            if not all_ok and not failing:
                public_detail = "no public URLs checked"

    # If everything local is healthy but the public URL still fails, try one
    # tailscaled reconnect (rate-limited to avoid reconnect loops).
    if (
        not public_ok
        and health_ok
        and backend_ok
        and serve_ok
        and not tailscaled_restarted
        and started - float(prev.get("last_tailscaled_restart_ts") or 0) >= 300
    ):
        problems.append(f"public URL unreachable ({public_detail})")
        backend_ok, backend_detail = restart_tailscaled(actions)
        tailscaled_restarted = True
        if backend_ok:
            serve_ok, serve_detail = check_serve_config()
            if not serve_ok:
                problems.append(f"Funnel 443 config wrong after restart ({serve_detail})")
                actions.append(restore_funnel())
                serve_ok, serve_detail = check_serve_config()
            if serve_ok:
                for url in PUBLIC_URLS:
                    ok, detail = check_public(url)
                    public_results[url] = (ok, detail)
                all_ok = all(v[0] for v in public_results.values())
                public_ok = all_ok
                failing = [f"{u}: {d}" for u, (ok, d) in public_results.items() if not ok]
                public_detail = "; ".join(failing) if failing else "all public URLs ok"
        prev["last_tailscaled_restart_ts"] = started

    final_ok = bool(health_ok and backend_ok and serve_ok and public_ok)
    github_ok, github_key, github_detail = check_github_cron()
    if not final_ok and not public_ok and public_detail.startswith("not checked"):
        problems.append("public URL not checked because local stack unhealthy")

    if public_results:
        pub_parts = ", ".join(
            f"{u}={'ok' if v[0] else 'FAIL (' + v[1] + ')'}"
            for u, v in public_results.items()
        )
        public_summary = f"public=[{pub_parts}]"
    elif public_detail.startswith("not checked"):
        public_summary = "public=skipped"
    else:
        public_summary = f"public=FAIL ({public_detail})"

    summary = (
        f"local health={'ok' if health_ok else 'FAIL (' + health_detail + ')'}; "
        f"tailscaled={'Running' if backend_ok else 'FAIL (' + backend_detail + ')'}; "
        f"funnel={'ok' if serve_ok else 'FAIL (' + serve_detail + ')'}; "
        f"{public_summary}; "
        f"github_cron={'ok' if github_ok else 'PROBLEM'} ({github_detail})"
    )

    now = time.time()
    last_alert = float(prev.get("last_alert_ts") or 0)
    alerted = False
    message = ""

    if final_ok:
        if actions:
            message = (
                "Profile website health check repaired and verified: "
                + "; ".join(actions)
                + f". {summary}."
            )
        elif previous_status == "unhealthy":
            message = "Profile website recovered and is publicly reachable. " + summary + "."
    else:
        if previous_status != "unhealthy" or now - last_alert >= REALERT_SECONDS:
            if actions:
                action_text = " Actions attempted: " + "; ".join(actions) + "."
            else:
                action_text = ""
            if previous_status != "unhealthy" or not problems:
                problem_text = "; ".join(problems) if problems else "unhealthy state persisted"
            else:
                problem_text = "outage persists" + (" (" + "; ".join(problems) + ")" if problems else "")
            message = (
                "Profile website is NOT publicly reachable: "
                + problem_text
                + "."
                + action_text
                + " "
                + summary
                + "."
            )
            alerted = True
            last_alert = now

    github_message = ""
    github_prev_status = prev.get("github_status")
    github_last_alert = float(prev.get("last_github_alert_ts") or 0)
    github_alerted = False
    if github_ok:
        if github_prev_status == "problem":
            github_message = "GitHub Actions cron check recovered: " + github_detail + "."
    else:
        if (
            github_prev_status != "problem"
            or prev.get("github_key") != github_key
            or now - github_last_alert >= GITHUB_REALERT_SECONDS
        ):
            github_message = "GitHub Actions cron check problem: " + github_detail + "."
            github_alerted = True
            github_last_alert = now

    messages = [m for m in (message, github_message) if m]

    new_state = {
        "status": "healthy" if final_ok else "unhealthy",
        "since_ts": now if previous_status != ("healthy" if final_ok else "unhealthy") else prev.get("since_ts", now),
        "since": now_iso() if previous_status != ("healthy" if final_ok else "unhealthy") else prev.get("since", now_iso()),
        "last_check_ts": now,
        "last_check": now_iso(),
        "last_healthy_ts": now if final_ok else prev.get("last_healthy_ts"),
        "last_healthy": now_iso() if final_ok else prev.get("last_healthy"),
        "last_alert_ts": last_alert if alerted or not final_ok else prev.get("last_alert_ts"),
        "last_actions": actions,
        "last_detail": summary,
        "github_status": "ok" if github_ok else "problem",
        "github_key": github_key,
        "github_detail": github_detail,
        "last_github_alert_ts": github_last_alert,
        "consecutive_failures": 0 if final_ok else int(prev.get("consecutive_failures") or 0) + 1,
        "last_tailscaled_restart_ts": prev.get("last_tailscaled_restart_ts"),
        "duration_seconds": round(time.time() - started, 2),
    }
    save_state(new_state)

    if messages:
        text = "\n".join(messages)
        log_event(text.replace("\n", " | "))
        print(text)

    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception as exc:  # keep silent healthy path intact; report unexpected script errors
        text = f"Profile website health check script error: {type(exc).__name__}: {exc}"
        log_event(text)
        print(text)
        sys.exit(0)
