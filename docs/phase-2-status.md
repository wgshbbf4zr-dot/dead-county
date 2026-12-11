# Phase 2 — acceptance checklist
Target: depth comparable to Project Zomboid, not just map dimensions. Current build is an exploration milestone, not complete phase acceptance.

| Area | Implemented | Remaining |
|---|---|---|
| 0.7 World | 8192 x 8192 procedural address space, 32-tile chunks, 6 districts, 8 named settlements, sparse persistence | authored landmarks, natural road topology, realistic geography, much greater authored variety |
| 0.8 Locations | 20 location types, functional entrances and room partitions | building-specific architectural layouts, curated interiors, larger complexes |
| 0.9 Verticality | 0–3 above-ground levels including accessible roofs, selected basements, stairs | complex staircases, elevation transitions, roof geometry, line-of-sight between floors |
| 0.10 Interaction | doors, windows, storage, dropping/picking up | locks, keys, breakable glass, furniture manipulation and richer contextual actions |
| 0.11 Navigation | minimap, street/region/county maps, panning, waypoints, discovery | map annotations, discovered street details, route guidance |
| 0.12 Inventory | 221 genuine item definitions, categories, 3 bag capacities, weight, transfers | thousands of meaningfully differentiated items, equipment slots, item condition, nested bags |
| 0.13 Loot | deterministic location/furniture-specific contents, capacities, persistent changes | distribution balancing, rarity, item quality, spoilage, more realistic container populations |
| iOS controls | eight directions, sprint, hold attack, shove, wind-up warning, quick heal | physical-device touch/latency test |
| Performance | limited chunk and local simulation, SVG batching, animation quality presets | device profiling, long-running memory and save-size tests, native render verification |

A large procedural coordinate space does not imply a hand-authored world of equivalent richness. Do not mark the phase finished until the remaining systems and device validation satisfy the quality target.
