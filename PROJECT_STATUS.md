# Project status

type: web
repo: https://github.com/mafzalkalwardev/bayrange
live: https://mafzalkalwardev.github.io/bayrange/

- [x] 0 intake done
- [x] 1 docs done
- [x] 2 github done
- [x] 3 issues done — #1 core paths, #2 map and patch (blocked by #1)
- [x] 4 backend done
- [x] 5 frontend done
- [x] 6 review done
- [x] 7 media done
- [x] 8 readme done
- [ ] 9 ship
- [ ] 10 closeout

## Notes

- 2026-12-21 — Name bayrange. One-line idea: a field desk that merges two cyber-range networks, ranks attack paths, and shows what a patch changes.
- The Indus VPS browser for this project is separate from Laneora and from CyberUnity. Display :98, VNC 5902, and noVNC 6081 belong to Routelix. CyberUnity keeps display :97, CDP 9335, VNC 5903, noVNC 6082, and wg1. This project uses display :96, CDP 127.0.0.1:9336, VNC 127.0.0.1:5904, and noVNC 127.0.0.1:6083. Nginx on the Bayrange hostname proxies 6083.
- WireGuard wg2 is inside network namespace `bayrange` with Table=off. The host default route stays on enp0s6. Laneora stays on wg0.
- The VNC password is not stored in this repository.
- 2026-11-30 — README.md added before phase 8's screenshots. Image lines are omitted until those files exist. Site metadata waits for the planner pages.
- 2026-11-30 — Logo is `docs/media/logo.png`, `docs/media/logo.svg`, and `docs/media/og.png`. App icon is `app/icon.png`. Phone, desktop, GIF, and demo video are still absent because the planner UI is not built.
