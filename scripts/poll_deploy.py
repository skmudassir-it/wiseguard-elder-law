#!/usr/bin/env python3
"""Poll the deployed site until HTTP 200 (max ~13 min), tailing Dokploy build logs."""
import glob
import os
import subprocess
import sys
import time

URL = "https://wiseguard-elder-law.amsitservices.com"


def curl_code():
    try:
        out = subprocess.run(
            ["curl", "-sS", "-o", "/dev/null", "-w", "%{http_code}", "-L", "--max-time", "25", URL],
            capture_output=True, text=True, timeout=40,
        )
        return out.stdout.strip() or "ERR"
    except Exception:
        return "ERR"


def log_files():
    return sorted(
        glob.glob("/etc/dokploy/logs/wiseguard-elder-law*/*.log")
        + glob.glob("/etc/dokploy/logs/wiseguard-elder-law*.log")
    )


start = time.time()
last_size = {}
while time.time() - start < 780:
    code = curl_code()
    print(f"[{time.strftime('%H:%M:%S')}] HTTP {code}", flush=True)
    if code == "200":
        print("SUCCESS_200", flush=True)
        sys.exit(0)
    files = log_files()
    if files:
        newest = max(files, key=os.path.getmtime)
        size = os.path.getsize(newest)
        if last_size.get(newest, -1) != size and size > 0:
            with open(newest, "r", errors="replace") as f:
                f.seek(max(0, size - 1400))
                tail = f.read()
            last_size[newest] = size
            print(f"--- log {os.path.basename(newest)} tail ---", flush=True)
            print(tail[-1300:], flush=True)
    time.sleep(20)
print("TIMEOUT_NO_200", flush=True)
sys.exit(2)
