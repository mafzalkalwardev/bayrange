# Memory

## Decisions

- 2026-11-30 — Project name bayrange — the planner for federated cyber-range scenarios.
- 2026-11-30 — Browser on the Indus VPS is a separate Linux user, profile, display :96, and network namespace. Laneora keeps :99, CDP 9334, VNC 5901, noVNC 6080, proxy 8888, and wg0. Routelix keeps :98, VNC 5902, and noVNC 6081.
- 2026-11-30 — wg2 uses Table=off, MTU 1280, and no host DNS. The tunnel address overlaps wg0, so wg2 stays inside namespace `bayrange`. The host default route stays on enp0s6.
- 2026-12-21 — The San Francisco conf file had a placeholder private key. wg2 reuses the Surfshark identity already installed for wg0. Endpoint is us-sfo.prod.surfshark.com, pinned to 89.117.45.37 and 89.117.45.69. The key is not written here.
- 2026-12-21 — Namespace egress is 89.117.45.38. The host egress stayed 89.168.127.135.

## Stack

- 2026-12-21 — Next.js static export, React, Vitest, and no database. The PRD loads sample JSON in the browser. GSAP and Framer Motion arrive with the sheet.

## Paid later

- A public DNS name and certificate for a Bayrange site — not required to use the browser.
