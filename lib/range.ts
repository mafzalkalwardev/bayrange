export type RangeNode = {
  id: string;
  name: string;
  range: string;
  x: number;
  y: number;
};

export type RangeLink = { source: string; target: string };

export type Vulnerability = {
  id: string;
  nodeId: string;
  label: string;
  weight: number;
};

export type RangeExport = {
  id: string;
  name: string;
  nodes: RangeNode[];
  links: RangeLink[];
  vulnerabilities: Vulnerability[];
};

export type JoinedRange = {
  nodes: RangeNode[];
  links: RangeLink[];
  vulnerabilities: Vulnerability[];
  bridge: RangeLink;
};

export class RangeDataError extends Error {
  readonly status = 400;

  constructor(message: string) {
    super(message);
    this.name = "RangeDataError";
  }
}

export type ScoredPath = {
  nodes: string[];
  score: number;
  hops: number;
};

export function joinRanges(east: RangeExport, west: RangeExport, bridge: RangeLink): JoinedRange {
  if (east.nodes.length === 0 || west.nodes.length === 0) {
    throw new RangeDataError("Each range needs at least one node.");
  }

  const ids = new Set<string>();
  for (const node of [...east.nodes, ...west.nodes]) {
    if (ids.has(node.id)) {
      throw new RangeDataError(`Duplicate node ${node.id}.`);
    }
    ids.add(node.id);
  }

  if (!ids.has(bridge.source) || !ids.has(bridge.target)) {
    throw new RangeDataError("The federation link must join nodes that exist.");
  }

  return {
    nodes: [...east.nodes, ...west.nodes],
    links: [...east.links, ...west.links, bridge],
    vulnerabilities: [...east.vulnerabilities, ...west.vulnerabilities],
    bridge,
  };
}

export function listPaths(
  joined: JoinedRange,
  entries: readonly string[],
  goals: readonly string[],
  patchedIds: ReadonlySet<string>,
  limit = 5,
): ScoredPath[] {
  const weight = new Map<string, number>();
  for (const vuln of joined.vulnerabilities) {
    if (patchedIds.has(vuln.id)) continue;
    weight.set(vuln.nodeId, (weight.get(vuln.nodeId) ?? 0) + vuln.weight);
  }

  const adjacent = new Map<string, string[]>();
  for (const node of joined.nodes) adjacent.set(node.id, []);
  for (const link of joined.links) {
    adjacent.get(link.source)?.push(link.target);
    adjacent.get(link.target)?.push(link.source);
  }
  for (const neighbors of adjacent.values()) neighbors.sort();

  const found: ScoredPath[] = [];
  const walk = (goal: string, trail: string[]) => {
    const current = trail[trail.length - 1];
    if (trail.length > 7) return;
    if (current === goal && trail.length > 1) {
      const score = trail.reduce((sum, id) => sum + (weight.get(id) ?? 0), 0);
      if (score > 0) found.push({ nodes: [...trail], score, hops: trail.length - 1 });
      return;
    }
    for (const next of adjacent.get(current) ?? []) {
      if (trail.includes(next)) continue;
      trail.push(next);
      walk(goal, trail);
      trail.pop();
    }
  };

  for (const entry of entries) {
    for (const goal of goals) {
      if (!adjacent.has(entry) || !adjacent.has(goal)) {
        throw new RangeDataError("Entry or goal is not on the range.");
      }
      walk(goal, [entry]);
    }
  }

  found.sort(
    (a, b) =>
      b.score - a.score || a.hops - b.hops || a.nodes.join(">").localeCompare(b.nodes.join(">")),
  );

  const unique: ScoredPath[] = [];
  const seen = new Set<string>();
  for (const path of found) {
    const key = path.nodes.join(">");
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(path);
    if (unique.length === limit) break;
  }
  return unique;
}

export function criticalNodeIds(
  joined: JoinedRange,
  paths: readonly ScoredPath[],
  patchedIds: ReadonlySet<string>,
): Set<string> {
  const onPath = new Set(paths.flatMap((path) => path.nodes));
  const marked = new Set<string>();
  for (const vuln of joined.vulnerabilities) {
    if (patchedIds.has(vuln.id)) continue;
    if (onPath.has(vuln.nodeId)) marked.add(vuln.nodeId);
  }
  return marked;
}

export function traineeSummary(
  scenario: string,
  paths: readonly ScoredPath[],
  names: ReadonlyMap<string, string>,
): string {
  if (paths.length === 0) {
    return `${scenario} has no scored path once that vulnerability is patched.`;
  }
  const top = paths[0].nodes.map((id) => names.get(id) ?? id).join(" to ");
  return `${scenario}. The highest-risk path runs from ${top}. A patched vulnerability drops that score.`;
}
