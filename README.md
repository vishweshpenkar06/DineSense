# DineSense

DineSense is a local-first restaurant operations system for The Chinese Chef — table alerts, waiter ordering, kitchen tickets, reception billing, and owner reports running on the restaurant LAN.

![DineSense chef board](docs/screenshots/chef-dark.png)

**Live link (site-local placeholder):** `http://192.168.1.43` — reserve `.43` on the restaurant router; no cloud account required.

## Results

Verified state from the repo test suites (see `README` history / CI):

| Check | Result |
|---|---:|
| Core domain tests | 140/140 |
| Database acceptance | 150/150 |
| Playwright e2e | 22/22 |
| Web unit | 6/6 |
| Vision service (pytest) | 38/38 |
| Typecheck | clean |
| Menu import | 120 items, 235 variants, 470 floor prices, 0 errors |

Detection accuracy is **not** claimed without real camera footage; printers, RTSP cameras, and physical phones are on-site handover checks.

## Architecture

```mermaid
flowchart LR
  CAM[RTSP cameras] --> VIS[Vision service<br/>YOLO / ByteTrack]
  VIS --> WEB[Next.js web + API + SSE]
  PH[Waiter phones / chef tablet] --> WEB
  WEB --> PG[(PostgreSQL)]
  WEB --> WK[Worker<br/>timers, tasks, health]
  WK --> PG
  WEB --> CADDY[Caddy 80/443]
```

## Run it

Requirements: Ubuntu 22.04/24.04 mini PC with Docker, wired LAN, and a DHCP reservation.

```bash
git clone https://github.com/vishweshpenkar06/DineSense.git /opt/dinesense
cd /opt/dinesense
sudo ./install.sh
```

Then open the printed HTTPS setup URL, complete the wizard (floors/tables, menu import from `data/menu-chinese-chief.csv` — actual file: `data/menu-chinese-chef.csv` — staff PINs, tax/timers), and run the guided test.

See [`docs/HOW_IT_WORKS.md`](docs/HOW_IT_WORKS.md) for design decisions and tradeoffs.
