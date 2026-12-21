# Workflow

```mermaid
flowchart LR
  planner[Planner] --> loadFiles[LoadTwoNetworks]
  loadFiles --> joinRange[JoinRange]
  joinRange --> scorePaths[ScorePaths]
  scorePaths --> ledger[ShowLedgerAndMap]
  ledger --> patchNode[PatchOneVulnerability]
  patchNode --> scorePaths
```
