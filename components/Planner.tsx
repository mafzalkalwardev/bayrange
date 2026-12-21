"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { RefObject } from "react";
import gsap from "gsap";
import { motion, useReducedMotion } from "framer-motion";
import {
  eastRange,
  entries,
  federationLink,
  goals,
  scenarioName,
  westRange,
} from "@/lib/sample";
import {
  criticalNodeIds,
  joinRanges,
  listPaths,
  RangeDataError,
  traineeSummary,
  type JoinedRange,
  type ScoredPath,
} from "@/lib/range";

export function Planner() {
  const reduce = useReducedMotion();
  const mapRef = useRef<SVGSVGElement>(null);
  const [patched, setPatched] = useState<string | null>(null);
  const [selected, setSelected] = useState(0);
  const loaded = useMemo(() => {
    try {
      return { joined: joinRanges(eastRange, westRange, federationLink), failure: null as string | null };
    } catch (error) {
      const failure = error instanceof RangeDataError ? `${error.status} ${error.message}` : "400 The sample range could not be joined.";
      return { joined: null, failure };
    }
  }, []);
  const joined = loaded.joined;
  const failure = loaded.failure;

  const patchedIds = useMemo(() => new Set(patched ? [patched] : []), [patched]);
  const paths = useMemo(
    () => (joined ? listPaths(joined, entries, goals, patchedIds) : []),
    [joined, patchedIds],
  );
  const names = useMemo(
    () => new Map(joined?.nodes.map((node) => [node.id, node.name]) ?? []),
    [joined],
  );
  const critical = useMemo(
    () => (joined ? criticalNodeIds(joined, paths, patchedIds) : new Set<string>()),
    [joined, paths, patchedIds],
  );
  const active = paths[Math.min(selected, Math.max(paths.length - 1, 0))];

  useEffect(() => {
    if (!mapRef.current || reduce) return;
    const context = gsap.context(() => {
      gsap.from("[data-range='east']", { x: -28, opacity: 0, duration: 0.9, stagger: 0.04, ease: "power2.out" });
      gsap.from("[data-range='west']", { x: 28, opacity: 0, duration: 0.9, stagger: 0.04, ease: "power2.out" });
    }, mapRef);
    return () => context.revert();
  }, [reduce]);

  if (!joined || failure) {
    return <p className="status">{failure ?? "400 The sample range could not be joined."}</p>;
  }

  return (
    <div className="sheet">
      <aside className="ledger">
        <h1>Bayrange</h1>
        <p className="lede">Select a row to mark that path on the sheet.</p>
        <ol className="path-list">
          {paths.map((path, index) => (
            <motion.li
              key={path.nodes.join(">")}
              layout
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.25 }}
            >
              <button
                type="button"
                className="path-button"
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
              >
                <span className="path-score">Score {path.score}</span>
                {labelPath(path, names)}
              </button>
            </motion.li>
          ))}
        </ol>
      </aside>
      <section className="stage">
        <div className="answers">
          <h2>What is Bayrange?</h2>
          <p>
            Bayrange is a planning desk for an exercise planner who already holds two cyber-range exports and a
            vulnerability list. It joins those networks onto one sheet, lists the five highest-risk paths, and shows
            how the scores change when one vulnerability is marked patched.
          </p>
        </div>
        <div className="map-head">
          <h2>{scenarioName}</h2>
        </div>
        <div className="map-frame">
          <RangeMap
            mapRef={mapRef}
            joined={joined}
            critical={critical}
            active={active}
          />
        </div>
        <div className="patches">
          {joined.vulnerabilities.map((vuln) => (
            <button
              key={vuln.id}
              type="button"
              className="patch-button"
              aria-pressed={patched === vuln.id}
              onClick={() => {
                setPatched((current) => (current === vuln.id ? null : vuln.id));
                setSelected(0);
              }}
            >
              {patched === vuln.id ? "Patched" : "Patch"} {vuln.label}
            </button>
          ))}
        </div>
        <div className="summary">
          <h2>Trainee brief</h2>
          <p>{traineeSummary(scenarioName, paths, names)}</p>
        </div>
        <div className="answers">
          <h2>What can Bayrange do?</h2>
          <p>
            It joins the sample ranges, marks the nodes that carry an open vulnerability on the five paths, and
            recalculates those scores after a patch. The trainee brief names the Ferry yard exercise.
          </p>
          <h2>Who is Bayrange for?</h2>
          <p>
            An exercise planner builds the scenario, a trainee reads the paths and the effect of a patch, and an
            operator signs in by hand in the project browser.
          </p>
        </div>
      </section>
    </div>
  );
}

function labelPath(path: ScoredPath, names: Map<string, string>) {
  return path.nodes.map((id) => names.get(id) ?? id).join(" → ");
}

function RangeMap({
  mapRef,
  joined,
  critical,
  active,
}: {
  mapRef: RefObject<SVGSVGElement | null>;
  joined: JoinedRange;
  critical: Set<string>;
  active?: ScoredPath;
}) {
  const activeEdges = new Set<string>();
  if (active) {
    for (let index = 0; index < active.nodes.length - 1; index += 1) {
      activeEdges.add(edgeKey(active.nodes[index], active.nodes[index + 1]));
    }
  }
  const byId = new Map(joined.nodes.map((node) => [node.id, node]));

  return (
    <svg ref={mapRef} viewBox="0 0 100 100" role="img" aria-label="Joined ferry yard range">
      {joined.links.map((link) => {
        const from = byId.get(link.source);
        const to = byId.get(link.target);
        if (!from || !to) return null;
        const hot = activeEdges.has(edgeKey(link.source, link.target));
        return (
          <line
            key={`${link.source}-${link.target}`}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            stroke={hot ? "#e3a008" : "#1c1915"}
            strokeWidth={hot ? 1.4 : 0.6}
          />
        );
      })}
      {joined.nodes.map((node) => (
        <g key={node.id} data-range={node.range} transform={`translate(${node.x} ${node.y})`}>
          {critical.has(node.id) ? <circle r="4.2" fill="none" stroke="#e3a008" strokeWidth="0.8" /> : null}
          <circle r="2.1" fill={critical.has(node.id) ? "#e3a008" : "#1f3d2b"} />
          <text
            y="-5.4"
            textAnchor={node.x > 86 ? "end" : node.x < 12 ? "start" : "middle"}
            fontSize="3.2"
            fill="#1c1915"
            stroke="#efe8d8"
            strokeWidth="0.45"
            paintOrder="stroke"
            fontFamily="Literata, Georgia, serif"
          >
            {node.name}
          </text>
        </g>
      ))}
    </svg>
  );
}

function edgeKey(left: string, right: string) {
  return [left, right].sort().join("|");
}
