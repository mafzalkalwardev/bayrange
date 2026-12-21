# PRD — Bayrange

## Problem

A single cyber range cannot keep exercise scenarios current. Planners need to join two network models, see which nodes sit on the dangerous paths, and show a trainee what changes when a vulnerability is patched. Today that work is a pile of JSON files and a one-off page.

## Users

- Exercise planner. Builds a scenario from two range exports and a vulnerability list.
- Trainee. Reads the ranked paths and the effect of a patch. Does not edit the source files.
- Operator. Opens the planner in the project browser on the Indus VPS and signs in to whatever range console they need. The software does not log in for them.

## Stories

- As a planner, I want to load two networks and a vulnerability list, so that I can see one joined range.
- As a planner, I want the joined graph drawn with the highest-risk nodes marked, so that I can point at them in a briefing.
- As a planner, I want the five shortest high-risk paths listed, so that I can pick an exercise story.
- As a planner, I want to mark one vulnerability patched, so that the scores and paths update.
- As a trainee, I want a plain-language summary of the scenario, so that I know what I am defending.
- As an operator, I want the page to run in the project Chromium, so that sign-in stays in that browser and off Laneora.

## Non-goals

- No live scanning of customer networks.
- No exploit procedures, payloads, or proof-of-concept attack code.
- No login broker. The operator signs in by hand.
- No second browser on the Laneora display, profile, proxy, or wg0.

## Success

A planner can load the sample range, see a joined graph, read five attack paths, patch one vulnerability, and watch the risk numbers drop. The same page is usable at 320, 768, 1024, and 1440 pixels.

## Constraints

Free tools only unless a paid tool is listed under Paid later.
The Indus host default route stays on the normal interface. wg2 uses Table=off and does not install DNS on the host.

## Acceptance criteria

- [ ] Sample networks load without a server.
- [ ] The joined graph shows nodes, links, and a risk mark on the critical nodes.
- [ ] Five attack paths are listed with a risk score.
- [ ] Patching one vulnerability changes the score and the path list.
- [ ] The trainee summary names the scenario in plain language.
- [ ] Layout holds at 320 and 1440 with no horizontal scroll.
- [ ] API or core errors return a clear status once a server exists. The first slice is in-browser and has no server.
