import { describe, expect, it } from "vitest";
import { eastRange, entries, federationLink, goals, westRange } from "./sample";
import { joinRanges, listPaths, RangeDataError } from "./range";

describe("range join and paths", () => {
  const joined = joinRanges(eastRange, westRange, federationLink);

  it("keeps every node and adds the federation link", () => {
    expect(joined.nodes).toHaveLength(eastRange.nodes.length + westRange.nodes.length);
    expect(joined.links).toContainEqual(federationLink);
    expect(joined.nodes.map((node) => node.id)).toEqual(
      expect.arrayContaining(["gate", "historian", "jump", "sensor"]),
    );
  });

  it("lists five scored paths", () => {
    const paths = listPaths(joined, entries, goals, new Set());
    expect(paths).toHaveLength(5);
    expect(paths[0]).toMatchObject({
      nodes: ["gate", "badge", "historian", "jump", "plc", "sensor"],
      score: 14,
      hops: 5,
    });
    expect(paths.every((path) => path.score > 0)).toBe(true);
  });

  it("drops the score when the shared credential is patched", () => {
    const before = listPaths(joined, entries, goals, new Set())[0].score;
    const after = listPaths(joined, entries, goals, new Set(["shared-credential"]))[0].score;
    expect(before).toBe(14);
    expect(after).toBe(9);
    expect(after).toBeLessThan(before);
  });

  it("returns a clear status for a broken export", () => {
    const broken = { ...eastRange, nodes: [...eastRange.nodes, eastRange.nodes[0]] };
    expect(() => joinRanges(broken, westRange, federationLink)).toThrow(RangeDataError);
    try {
      joinRanges(broken, westRange, federationLink);
    } catch (error) {
      expect(error).toMatchObject({ status: 400, message: "Duplicate node gate." });
    }
  });
});
