import type { RangeExport, RangeLink } from "./range";

export const scenarioName = "Ferry yard exercise";

export const eastRange: RangeExport = {
  id: "east",
  name: "East yard",
  nodes: [
    { id: "gate", name: "Yard gate", range: "east", x: 12, y: 50 },
    { id: "badge", name: "Badge reader", range: "east", x: 28, y: 32 },
    { id: "camera", name: "Yard camera", range: "east", x: 28, y: 70 },
    { id: "historian", name: "Historian", range: "east", x: 44, y: 50 },
    { id: "hmi", name: "Ferry HMI", range: "east", x: 40, y: 18 },
  ],
  links: [
    { source: "gate", target: "badge" },
    { source: "gate", target: "camera" },
    { source: "badge", target: "historian" },
    { source: "camera", target: "historian" },
    { source: "badge", target: "hmi" },
    { source: "camera", target: "hmi" },
    { source: "historian", target: "hmi" },
  ],
  vulnerabilities: [
    { id: "unsigned-firmware", nodeId: "badge", label: "Unsigned firmware", weight: 3 },
    { id: "default-login", nodeId: "camera", label: "Default login", weight: 1 },
    { id: "shared-credential", nodeId: "historian", label: "Shared credential", weight: 5 },
  ],
};

export const westRange: RangeExport = {
  id: "west",
  name: "West pier",
  nodes: [
    { id: "jump", name: "Pier jump box", range: "west", x: 62, y: 50 },
    { id: "plc", name: "Winch PLC", range: "west", x: 78, y: 32 },
    { id: "relay", name: "Pier relay", range: "west", x: 78, y: 70 },
    { id: "sensor", name: "Load sensor", range: "west", x: 90, y: 50 },
  ],
  links: [
    { source: "jump", target: "plc" },
    { source: "jump", target: "relay" },
    { source: "plc", target: "sensor" },
    { source: "relay", target: "sensor" },
    { source: "plc", target: "relay" },
  ],
  vulnerabilities: [
    { id: "stale-access", nodeId: "jump", label: "Stale remote access", weight: 4 },
    { id: "engineering-port", nodeId: "plc", label: "Open engineering port", weight: 2 },
  ],
};

export const federationLink: RangeLink = { source: "historian", target: "jump" };

export const entries = ["gate"];
export const goals = ["hmi", "sensor"];
