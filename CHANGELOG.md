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
