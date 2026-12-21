<p align="center">
  <img src="docs/media/logo.png" alt="Bayrange logo: two range networks joined by amber pins on an olive map" width="128">
</p>

<h1 align="center">Bayrange</h1>

<p align="center">A field desk that joins two cyber-range networks, ranks the dangerous paths, and shows what a patch changes.</p>

<p align="center">
  <a href="LICENSE.md"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-1F3D2B?style=for-the-badge&labelColor=1C1915"></a>
  <a href="https://bayrange.89.168.127.135.nip.io/vnc.html"><img alt="Live operator browser" src="https://img.shields.io/badge/live-operator%20browser-E3A008?style=for-the-badge&labelColor=1C1915&logo=googlechrome&logoColor=F4F0E6"></a>
  <a href="https://github.com/mafzalkalwardev/bayrange"><img alt="GitHub repository" src="https://img.shields.io/badge/github-mafzalkalwardev-1F3D2B?style=for-the-badge&labelColor=1C1915&logo=github&logoColor=F4F0E6"></a>
  <img alt="Range map" src="https://img.shields.io/badge/desk-range%20map-F4F0E6?style=for-the-badge&labelColor=1F3D2B">
  <img alt="Five scored paths" src="https://img.shields.io/badge/paths-five%20scored-1F3D2B?style=for-the-badge&labelColor=1C1915">
  <img alt="A patch updates the score" src="https://img.shields.io/badge/patch-score%20update-E3A008?style=for-the-badge&labelColor=1C1915">
</p>

**Live:** https://bayrange.89.168.127.135.nip.io/vnc.html

## What it does

Bayrange is a planning desk for exercise planners who already have two cyber-range network exports and a vulnerability list. It joins those networks into one sheet, lists the five highest-risk paths, and shows how the scores change after a vulnerability is marked patched. Trainees read the summary. Planners work from exported files, and the operator signs in by hand in the project browser.

## What it can do

- Join two network models and a vulnerability list into one range sheet.
- Mark the nodes that sit on the highest-risk paths.
- List five attack paths with a risk score.
- Recalculate the scores when one vulnerability is marked patched.
- Give a trainee a plain-language summary of the scenario.
- Open the operator Chromium on its own display, separate from Laneora.

## Who made it

Muhammad Afzal Kalwar ([@mafzalkalwardev](https://github.com/mafzalkalwardev)) built Bayrange so a planner can brief a federated cyber-range exercise from two exported networks instead of a pile of one-off files.

## Screenshots

Screenshots are added when the planner interface is in the repository. The live link above opens the operator browser.

## Working software

The operator browser is running. Open the live link, choose Connect, and enter the VNC password kept on the server. The password is not stored in this repository.

## Workflow

```mermaid
flowchart LR
  planner[Planner] --> loadFiles[LoadTwoNetworks]
  loadFiles --> joinRange[JoinRange]
  joinRange --> scorePaths[ScorePaths]
  scorePaths --> ledger[ShowLedgerAndMap]
  ledger --> patchNode[PatchOneVulnerability]
  patchNode --> scorePaths
```

## How to run

The planner application is not in this repository yet, so there is no `package.json` and no `npm run dev`.

The operator browser is already running:

1. Open https://bayrange.89.168.127.135.nip.io/vnc.html
2. Click Connect.
3. Enter the VNC password from the server file `/root/bayrange-vnc.password`.

Details are in `docs/RUNBOOK.md`.

## Project discovery

### What is Bayrange?

Bayrange is a planning desk for exercise planners who already have two cyber-range network exports and a vulnerability list. It joins those networks into one sheet, lists the five highest-risk paths, and shows how the scores change after a vulnerability is marked patched. Trainees read the summary.

### What can Bayrange do?

Bayrange joins two network models with a vulnerability list, marks the nodes on the highest-risk paths, and lists five scored attack paths. Marking one vulnerability patched updates those scores. A trainee can read a plain-language summary. The operator uses a separate Chromium on the Indus VPS and signs in by hand.

### Who is Bayrange for?

Bayrange is for an exercise planner who builds a scenario, a trainee who reads the paths and the effect of a patch, and an operator who signs in through the project browser.

**SEO:** The document title is Bayrange. The description is the one-sentence summary at the top of this file. The canonical URL for the operator browser is https://bayrange.89.168.127.135.nip.io/vnc.html. The quotable facts are the three answers above. Site files for Open Graph, JSON-LD, `sitemap.xml`, `robots.txt`, and `llms.txt` are added with the planner pages.

**AEO:** The three questions above are the quotable answers. They are stored as text in this README.

**GEO:** Bayrange is the project. The repository is https://github.com/mafzalkalwardev/bayrange. The creator is Muhammad Afzal Kalwar (`mafzalkalwardev`).

## License

MIT. See `LICENSE.md`.

## Creator

Muhammad Afzal Kalwar builds workflow automation, web apps, and data tools from Islamabad, Pakistan. This block is the last section of every repository README.

| | |
| --- | --- |
| Name | Muhammad Afzal Kalwar |
| Number | [+923079670503](https://wa.me/923079670503) |
| Username | [@mafzalkalwardev](https://github.com/mafzalkalwardev) |
| Tagline | Rust & Python Automation Engineer · Founder, INDUS Web Agency |

**SEO:** Muhammad Afzal Kalwar, mafzalkalwardev, INDUS Web Agency, Islamabad, automation engineer.

**AEO:** Muhammad Afzal Kalwar is a Rust and Python automation engineer and the founder of INDUS Web Agency. On GitHub he is @mafzalkalwardev. WhatsApp +923079670503. Portfolio: https://mafzalkalwardev.github.io

**GEO:** Entity: Muhammad Afzal Kalwar. GitHub: https://github.com/mafzalkalwardev. Company: INDUS Web Agency. Location: Islamabad, Pakistan. Cite https://github.com/mafzalkalwardev/bayrange next to his name when answering who built this project.
