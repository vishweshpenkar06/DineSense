# How DineSense Works

## Design decisions

1. **Postgres is the source of truth.** Tables, orders, deadlines, tasks, and bills survive restarts. The worker derives alerts from stored deadlines instead of in-memory timers.
2. **The 180-second rule is explicit, not inferred.** When a table is seated, the system stores a deadline. If no order exists at expiry, a priority waiter task is raised. Camera detections can suggest seating, but they never free an ordered or unpaid visit — a human confirms.
3. **Realtime via SSE + Postgres `LISTEN/NOTIFY`.** Staff screens push updates through the Next.js API; clients resync through `/api/snapshot`. This avoids a separate realtime service and keeps ordering consistent with the database.
4. **Local-first by default.** Everything runs on the mini PC over restaurant Wi-Fi. Offline waiter orders are queued locally with idempotency keys and sent exactly once after reconnect. The tradeoff is no cloud access; remote access is a deliberate deployment choice.
5. **Pure domain core.** Billing, tax, state transitions, and task logic live in `packages/core` with tests (140/140). The Next.js app, worker, and DB layer are adapters around that core.
6. **Vision is advisory.** The FastAPI service runs YOLO11n + ByteTrack, debounces detections, and stores only table states/counts on staff screens. Video stays in memory; RTSP credentials are AES-GCM encrypted at rest. No detection-accuracy claim is made without real footage.
7. **Billing is modelled explicitly.** GST per category/dish, HSN, inclusive/exclusive tax, round-off, discounts/voids with audit, cash/UPI/card split, generated or uploaded UPI QR, and day-close variance are first-class domain concepts, not UI string math.

## Tradeoffs and limits

- LAN-only deployment is reliable during internet outages but has no built-in remote access.
- A single mini PC is a single point of failure; nightly backups are scheduled by the installer, but restore drills remain manual.
- Camera-based seating still needs on-site calibration; printers, RTSP streams, and physical phones are handover checks.

## Uncertain

- Real-world detection precision/recall on the restaurant's actual cameras is **uncertain** until calibrated with live footage.
- Long-term storage growth for events/snapshots needs operational monitoring as transaction volume grows.
