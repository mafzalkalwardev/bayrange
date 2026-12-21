# Architecture

The planner runs in the browser. `lib/sample.ts` holds the east yard and west pier exports. `lib/range.ts` joins them, scores five paths, and drops a vulnerability weight when it is patched. `components/Planner.tsx` draws the sheet. There is no database.

Tests for the join, the path score, and the patch live in `lib/range.test.ts`.

The operator's Chromium is a separate process on the Indus VPS. It runs as `bayrange-chrome` with profile `/opt/bayrange-chrome/profile`, on X display `:96`, inside network namespace `bayrange`. That namespace owns WireGuard `wg2`. The host default route is not the tunnel.

Laneora's Chromium, proxy, and `wg0` are a different user and a different namespace. CyberUnity keeps display `:97`, namespace `cyberunity`, and `wg1`. They are not part of this process.
