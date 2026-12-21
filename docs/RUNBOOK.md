# Run

## Requirements

A current desktop browser for the planner. The operator browser on the VPS is already installed.

## Setup

Clone the repo after it is published. No secrets are required for the sample planner.

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000/bayrange/

## Test

```bash
npm test
```

## Build

```bash
npm run build
```

The static export is written to `out/`.

## Deploy

Not deployed. The operator browser is the part that is already running.

Open this from any network:

https://bayrange.89.168.127.135.nip.io/vnc.html

Click Connect, then enter the VNC password. The password is on the server in `/root/bayrange-vnc.password`. It is not in git.

The browser listens on the VPS at 127.0.0.1:6083. Nginx on this hostname proxies that port over HTTPS. Routelix keeps 6081.

CDP for this browser is 127.0.0.1:9336 on the server. Laneora remains on 9334.

## Environment

The app has no environment file yet.
