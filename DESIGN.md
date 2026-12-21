# Design

## Visual concept

Bayrange looks like a paper range map on a planning table: olive ground, amber pins, and a ledger rail of attack paths beside the sheet. A stranger should recognize an exercise map, not a dashboard. Two networks are drawn as separate sketches that pull together into one sheet when the planner joins them.

## Type

- Display: Newsreader. A field-manual serif for titles and path names.
- Body: Literata. A reading face for the trainee summary and the ledger.
- Fallback: Palatino, "Palatino Linotype", Georgia, serif.
- Load both from Fontsource when the interface is built.

## Color

- Dominant `#1F3D2B`. The map ground, the header bar, and the primary button.
- Accent `#E3A008`. Path pins, the selected node, and the patch marker.
- Neutral `#F4F0E6` paper and `#1C1915` ink. Page background and text.
- Tokens will live as CSS variables: `--map`, `--pin`, `--paper`, `--ink`.

## Layout

The sheet is asymmetric. A ledger rail on the left lists the five paths. The map fills the remaining width. On a narrow screen the rail moves under the map, and the map keeps its full width of the viewport. The trainee summary sits under the map as a short column, not a row of cards.

## Motion

- Joining the two networks is a GSAP timeline: nodes travel from their source sketch to the joined sheet. Reason: the planner has to see that two ranges became one.
- Selecting a path highlights its edges. Reason: the ledger row and the map must point at the same route.
- `prefers-reduced-motion: reduce` skips the travel and shows the joined sheet immediately. Selection stays a color change with no slide.

## Responsive

Widths: 320, 768, 1024, 1440.
Touch targets at least 44px. Text wraps. The map scales inside the sheet. No horizontal scroll at those widths.
