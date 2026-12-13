# Alpha 0.15.0 — gameplay overhaul (development)
- Fictional ranged weapons, ammunition, reload, durability, target cycling and visible-range selection. Two extra melee weapons. Rare combat loot with existing base loot rolls retained. New combat state is additive to v2 saves.
- Walker/runner/brute behavior, wall-aware sight, sound alerts and last-known-position pursuit, bounded shared navigation cache, stealth and stamina-cost dodge. Existing melee, health, crafting, vehicles and inventory remain integrated.
- Target rings, weapon silhouettes, shot effect, variant motion, interpolated actor turning and capped detailed actor meshes. Bounded static tile geometry cache reuses overlapping terrain; contextual enter-car and trade shortcuts plus reload in gear/inventory. Inherits improved lighting, menu and inventory. Adaptive actor detail during sustained slow frames, touch selection of visible combat targets, localized warm campfire lighting. Still requires native performance/visual acceptance and full roadmap completion.

# Alpha 0.14.8 — unified menu, inventory and performance (unreleased)
- Main menu pauses game and houses survivor, map, inventory and settings; HUD retains direct bag and minimap shortcuts, settings contain graphics quality, zoom and brightness. Back navigation preserves pause until resume.
- Two-pane inventory on wide landscape, compact tabs on narrow screens, search/category/weight sorting, selected-container transfer, capacity-aware take stack/all, equip/use/store/drop actions. Existing saves unchanged.
- Bounded local pose mesh cache avoids rebuilding repeated actor geometry; cached candidate queries and movement-distance animation phase. Native device frame rate, interaction and shader validation pending. Includes 0.14.7 lighting fixes; no new Expo preview approval.

# Alpha 0.14.7 — lighting visibility hotfix (unreleased)
- Higher minimum ambient lighting, reduced storm/night darkening and gamma lift. Fog begins at least ten tiles from the player, rather than the camera. Near-player fill preserves silhouettes. Four persisted brightness presets. Bounded procedural grain arithmetic avoids large intermediate values on mobile GPUs. Native shader and device visibility still require verification. No new Expo preview approval.

# Alpha 0.14.6 — worn survival visual overhaul
- Original Project Zomboid-inspired muted colors, world-space material grain, weather-dependent fog and wet-weather darkening, warm indoor color grading, contact-shadow geometry, road cracks, floor seams, grass and small debris.
- Asymmetric zombie gait, muted clothing and vehicle wear. Existing true 3D camera, compact HUD and improved minimap retained. FAST skips detailed grain and nearby decorative geometry.
- Explicitly approved iPhone alpha preview. No copied assets, no native device visual or shader execution verification yet. Final release gate remains unchanged.

# Alpha 0.14.5 — unreleased refined 3D models
- Original rounded low-poly human meshes, articulated elbow/knee segments, shaped heads, clothing, footwear and facial details; equipped clothing and carried bags visible, generic held weapon representation; zombie variants.
- Three differentiated vehicle silhouettes with polygonal tires, rims, angled glazing, bumpers, lamps and details. More recognizable furniture and organic tree crowns, door panels, wall trim.
- Distance-based geometry detail for characters, terrain props and stationary objects; FAST retains simplified character meshes. Shared triangle colors calculated once per triangle. No external assets or dependencies.
- Procedural assets, not photorealistic; no native iPhone FPS or visual validation yet. No new Expo preview approval.

# Alpha 0.14.4 — unreleased compact HUD and improved minimap
- Circular clipped minimap with clearer roads, walls, player heading arrow, north marker, offscreen waypoint arrow, distance, current floor and nearby vehicle/survivor markers. Three zoom ranges and north-up/camera-up saved preferences. Terrain paths batched and cached around four-tile anchors.
- Smaller HUD and visual icons, transparent game overlays, retained 44pt minimum interactive icon area and full-screen world. No new preview approval. Device visual and touch validation pending.

# Alpha 0.14.3 — unreleased fullscreen gameplay
- Edge-to-edge landscape 3D viewport; removed surrounding padding, frame and separate header/HUD rows. Header, status indicators, minimap, settings, zoom, messages and actions now overlay the world.
- Safe-area aware interactive controls and menus, compact layout on smaller displays, status bar hidden; left/right touch surfaces and projected target coordinates span the entire viewport.
- Five layout tests added. Native iPhone safe-area and Expo host behavior still require device verification. No new preview approval.

# Alpha 0.14.2 — approved iOS touch preview
- Floating left-side movement area; direct right-side swipe camera, tap nearby projected objects to select, independent touch IDs.
- Camera sensitivity/invert Y/hints settings persisted; hidden unavailable search and vehicle combat buttons; 44pt main controls; gray empty-container highlight.
- Based on Apple Game controls HIG and WWDC26 Make your game great with touch. Native multitouch, occlusion-aware picking and full accessibility audit remain unverified. Explicitly approved for iphone-test; final release gate unchanged.

# Alpha 0.14.1 — unreleased touch and interaction update
- Dedicated right-thumb camera drag pad, simultaneous left-thumb movement remapped to the rendered camera angle, no movement reset during orbit; camera preferences saved on release.
- 60 Hz target cadence in HD/ULTRA, 30 Hz FAST; independent frame pacing and actor interpolation, less frequent static terrain rebuilds and cached GPU geometry for stationary props.
- Gold 3D search highlight and cyan opening highlight; action labels identify exact target; search inventory opens selected container and open/close executes directly. Disabled search if nothing reachable.
- Eight new automated tests. Actual iPhone frame rate and multitouch behavior require physical-device validation. Preview approval remains version 0.14.0 until explicitly authorized.

# Alpha 0.14.0 — 3D iPhone preview
Explicitly approved alpha preview of the 3D development build. Includes real 3D rendering, survival, crafting, character, vehicles and living-world prototypes. Not a complete game; 1.0 acceptance gate remains in force. Physical iPhone validation pending.

# Unreleased integration fixes
- Generators now consume the actual inventory object when placed, can be refuelled in place and retrieved after expiry; no duplication.
- Sandbox population remains disabled across chunk travel. Vehicle/survivor corner collisions prevented.
- Added multi-day integrated survival and save/load regression test.

# Unreleased 3D living world
- Persistent procedural vehicles with driving, fuel, repair and weight-limited cargo; vehicle meshes.
- Nearby survivor traders with limited stock and trust; local character meshes.
- Power and water outages, generators, bottle filling, sandbox difficulty and population settings, periodic world events.
- First functional versions only; no full vehicle physics, autonomous NPCs, final balance or native device test.

# Unreleased 3D survival systems
- Character professions, balanced traits, skill XP and progression; body-part wounds, bleeding, bandaging, infection and temperature; sleep and stress.
- Seven usable melee tools, equipment slots, wear and repair; 12 recipes, barricades, campfires, cooking, foraging, four crop types, weather and seasons.
- LIFE panel exposes actions, 3D meshes for built barricades and planted crops, animated campfire geometry. Existing saves upgraded additively.
- Prototype systems, not final balance or Project Zomboid parity. No new Expo publication.

# 3D development branch (unreleased)
- Actual perspective-projected 3D meshes, GL depth test, camera orbit/pitch/zoom, camera-relative input, procedural characters and streamed static mesh buffers.
- Expo GL SDK-compatible native dependency, no gameplay SVG fallback.
- Release checklist and manual publication gate. Full roadmap not completed; native rendering and device performance unverified.

# Alpha 0.13.0 — Phase 2 exploration milestone
- Streamed deterministic 8192 x 8192 ground grid (67,108,864 possible tiles), 32-tile chunks, bounded cache, six district types, eight named settlements and twenty building types. Procedural, not a handcrafted Zomboid-scale map.
- Ground floors, upper floors, selected basements, accessible roofs, stairs, doors and windows. Partitioned rooms, furniture and location-specific containers.
- 221 explicit catalog entries, three bag capacities, weight-limited container storage, partial looting, use consumables, persistent dropped items; tools and clothing do not yet have full gameplay effects.
- Street/region/county map, named settlements, map panning, local minimap, waypoint bearing and distance, discovered districts.
- Persistent sparse world changes and resident zombie populations. Migration from legacy v1 save.
- Eight-direction touch movement with collision-safe corner sliding, faster repeat, sprint, attack buffer, shove and 500ms zombie wind-up, larger thumb controls.
- Original isometric rendering adapted to streamed map; HD/FAST/ULTRA retained.
- Phase 2 remains incomplete against the Project Zomboid depth benchmark. No device performance or native touch tests yet.

# Alpha 0.2.4
- Correct isometric road lane markings and edge lines, additional material wear and window highlights.
- Merge sorted scenery with the small sorted actor list; stop scheduling animation frames if nothing moves or attacks, preserve idle poses.
- Cache 16 recently visited route fields and reuse one occupied-tile set per zombie update.
- Persist graphics quality and zoom independently of the save.
- Five new regression tests, for 32 total. Device frame rate remains unmeasured.

# Alpha 0.2.3
- Three graphics modes FAST, HD, ULTRA with distinct animation cadence; HD default. No device FPS claim.
- Viewport matches actual screen aspect, camera-region cache and precomputed scenery coordinates, memoized actors.
- More decorative interior objects, shelf details, rugs, tableware, directional gait and punch extension; nearby trees fade when occluding player.
- Reuse unchanged zombie/loot arrays, avoid mutating previous snapshots, pick alternate shortest path around occupied tiles.
- Save validation, serialized coalesced writes, save on app background; v1 format retained.
- Ten additional regression tests. Expo workflow tests and exports before publishing.

# Alpha 0.2.2
- Clear all four house exits, including the spawn house; preserve version-1 saves.
- Batch static terrain into colored paths in 5x5 chunks; cull chunks and scenery outside camera.
- Shared cached reverse BFS for pursuing zombies.
- Interpolate player and zombie movement, 30 Hz scheduler during motion only, successful attack poses.
- Improved walls, window frames, door thresholds, foliage, varied zombie clothing, warm dusk and gradual darkness.
- HD/FAST graphics toggle; retain joystick, zoom and backpack.
- Five new tests for exits, connectivity, paths, lighting/interpolation and attack state.
- Real device FPS not measured.

# Alpha 0.2.0
- Layered original isometric graphics: textured surfaces, walls, windows, trees, crate details, decorative furniture, detailed people.
- Directional character graphics, walk cycle and interpolated camera.
- Drag joystick, zoom, collapsible backpack, overlaid controls.
- Nearby foreground walls fade indoors.
- Cached terrain and scenery components. Device performance unverified.
- Existing save schema and 20x20 map retained. Furniture is decorative.
- Four extra regression tests.
