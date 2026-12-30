# Verification and tradeoffs

## Browser checks

The browser runs used Chromium with WebGL 2 through SwiftShader. The site was served under a local /Rain-Room/ URL. The standalone HTML was opened using a file URL in an offline browser context. No GitHub Pages setting was changed.

- Captured and reviewed [22 frames](GALLERY.md) from the real canvas, including each location, the overhead glass, the deck, droplets, storms and the floodwater line. Some shots use direct camera placement and controlled weather for reproducibility. Captures were taken during visual refinement, so random conditions and small details can differ.
- Exercised 97 numerical controls through their browser events. Checked the values stored by the controls, all 28 preset transitions and environment changes. This tests the bindings. It does not measure every combination visually.
- Saved and retrieved a named preset with IndexedDB and stored a camera bookmark. Confirmed the normal walking camera stopped at a closed door and crossed onto the deck after the door opened. Verified object pickup and placement in the house harness.
- Tested damage and repair, the Performance renderer, a condensation wipe, returning from audio-only mode and downloading a PNG. Checked the offline export at High quality with all nine recordings decoded and the 1024-pixel HDR environment loaded.
- Tested a pair of overlapping 3 mm droplets merging into a drop of approximately 3.78 mm radius, as expected from adding their volumes. A larger moving drop left a trail. The pane solver also passed spray, print and squeegee checks.
- The terrain solver ran for 35 simulated seconds with 91% rain on saturated ground. Of 11,025 grid cells, 4,516 had over 12 mm of water. With the rain and global wetness set to zero, none exceeded that depth after 90 more simulated seconds.
- Six thunder events were scheduled together in Web Audio. The table shows the delays recorded by the scheduler at 20°C. Actual playback depends on the device's output latency. Speaker and headphone fidelity were not measured.

| Distance | Scheduled delay |
| --- | --- |
| 100 m | 0.291 s |
| 500 m | 1.456 s |
| 1 km | 2.912 s |
| 2 km | 5.824 s |
| 5 km | 14.559 s |
| 10 km | 29.119 s |

## Repeatable logic checks

Run `node test.mjs` after installing the development dependencies. It verifies temperature-dependent propagation, preset completion, sealed and open flooding, drainage, damage, repair, storm progression and 864,000 weather updates. These updates simulate eight hours at a 30 Hz model step. This exercises the state equations only. It does not establish the stability of eight hours of live GPU rendering and audio.

## Implementation limits

- The client uses WebGL 2, instancing, mipmapped offscreen targets, adaptive resolution, an edge-aware post filter and a bounded particle pool. It does not have a WebGPU renderer, temporal antialiasing or motion blur. Graphics diagnostics use CPU submission times for the sky and mirrors. Those numbers are not GPU timings.
- The primary view-facing glass wall uses a reflected camera. Secondary panes approximate environmental reflection. The largest beads use local simulation. Pinned fine drops use shader detail. Inactive surfaces may reseed after 13 seconds away. Light scattering, cloud depth, bloom and focus are approximations.
- Local puddles exchange water on a terrain grid. Extreme flooding uses an adjustable common exterior level and a separate interior level. Wind and rain use approximate shelter and impact masks. Water does not solve full 3D fluid dynamics. Patio seating shares a buoyancy response. Window damage is a reversible local effect.
- The same house appears in eight landscape variations. Trees and distant foliage use textured geometry. Secondary settings such as city traffic and ocean waves are simpler than the Colorado scene. Hail, sleet, snow accumulation, wildlife, overhangs and material wetness use simplified effects.
- Lightning channel geometry is scaled to the rendered valley. Thunder uses the sampled physical range plus estimated additional channel travel and valley echoes. The audio engine caps concurrent voices, so exceptionally rapid manual strikes may shed layers.
- Browser permission prompts, file storage, wake locks and background playback depend on Chrome and user settings. No physical Chromebook, prolonged full-system soak, 30 or 60 FPS rating, or live Pages deployment was verified.
