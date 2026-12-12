# DEAD COUNTY — 3D development and release policy

Target: full original 3D survival game with gameplay depth at least comparable to Project Zomboid. Preserve save v2, mobile touch controls and the existing county where possible. Free Expo Go is the initial target; device validation may reveal limits.

## Implementation order
1. Real GPU 3D geometry, perspective, depth buffer, free drag rotation/pitch/zoom, camera-relative input, local streaming, stable animated characters. This branch is an initial implementation, not device verified.
2. Finish technical foundation (0.3–0.6): continuous collision, spatial indexing, resource budgets, world state and save durability, lighting, animation asset pipeline.
3. Finish world and interaction (0.7–0.13): authored geography, varied interiors, complex floors/roof visibility, locks/windows/furniture, maps, equipment, nested storage, thousands of meaningful items, believable loot.
4. Survival and combat (0.14–0.21): weapons, melee/ranged, detection, hordes, injuries, illness, medical treatments, nutrition, fatigue, sleep, temperature and clothing.
5. Character (0.22–0.26): creation, professions, traits, experience, skills, recipes, books.
6. Long-term survival (0.27–0.35): crafting, building, barricades, utilities, cooking, spoilage, crops, animals, hunting, fishing, metal/wood work, supply chains.
7. Vehicles and living world (0.36–0.45): driving, keys, parts, repairs, fuel, weather/seasons, fire, decay, AI populations, NPCs, groups, trade, dynamic events.
8. Finishing (0.46–0.50): sandbox, audio, music, multiplayer feasibility, mods.
9. Integrate and test (0.60–0.99): content, full survival playthroughs, regression, CPU/GPU/memory/battery profiling on iPhone, release candidate.
10. 1.0 only after evidence in release-gate.json. No automatic EAS Update on this branch. Existing public 0.13.0 remains untouched.

## Graphics implementation notes
Native Expo GLView uses triangle meshes, perspective matrices, a depth buffer, batched static geometry and dynamic character meshes. Current models are low-poly procedural geometry, not finished assets; upper levels are displayed as a selected cutaway layer. Full building exteriors, shadow maps, textures, rigged models, continuous movement and collision physics remain outstanding. Shader and native GL behavior must be verified on device. No 2.5D fallback in the new gameplay view; SVG remains only for maps.

## Current survival implementation
First integrated versions of professions, traits, XP, body wounds, equipment, tool combat, sleep, weather, recipes, campfires, construction and farming are implemented in systems.js and LifePanel. These are partial milestones, not verified roadmap acceptance. Outstanding: advanced medical simulation, NPCs, vehicles, livestock, utilities, audio, multiplayer, large content expansion, advanced 3D assets, physical iOS testing and long-run balancing.

## Living world prototype
worldlife.js adds persistent vehicle/cargo, local survivor barter, utility outages and generator fuel, sandbox options and periodic events. Models and UI are integrated, but vehicle physics, NPC autonomy, faction behavior, utility networks, multiplayer and advanced content are still incomplete.
