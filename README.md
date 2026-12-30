# Rain Room

A walkable glass house overlooking a mountain stream. Watch a storm roll in, follow drops across a pane, or listen to rain beside the fire. Runs in Chrome with WebGL 2 and Web Audio. All runtime assets are served from this project.

![A fork of lightning seen from the couch](docs/views/interior.jpg)

**Flashing lights.** Lightning starts in Reduced mode. Choose **Lightning → Light flashes → Off** to keep the thunder and disable flashes. Full mode includes bright, rapidly repeated strokes. A system preference for reduced motion starts the scene with flashes off.

[View all 22 browser captures](docs/GALLERY.md) · [Testing and limitations](docs/TESTING.md) · [Asset credits](CREDITS.md)

## First visit

Select **Enable sound** to start the local sound mix. Drag the scene to look around. Select the weather name at lower left or press **O** for settings. Move the mouse to bring idle controls back. Press **H** or tap the view after hiding the interface manually.

- **Watch a storm arrive.** In Weather, choose a 5 minute storm cycle. The storm builds from light wind to heavy rain and recedes. Set a longer duration for slower changes.
- **Inspect the droplets.** Press **P** and select Macro droplets. Select Glass for a spray bottle, wiping, fingerprints, cleaning and focus effects. To squeegee the outside, go to Deck and turn toward the house.
- **Hear the delay.** Open Lightning and set both distance limits to 1,000 m. At 20°C, the first sound is scheduled roughly 2.91 seconds after a strike. Press **L** to strike ahead. The Thunder panel reports the most recent delay.
- **Open the house.** The door is just right of the middle of the mountain-facing wall. Stand close and press **E**. You can also open the sliding door and window in Environment. Listen for the change in the mix at the threshold.
- **Try a flood.** Water controls the outdoor level. Choose the Underwater view to raise the water outside. The reinforced house stays dry while closed. Open a submerged door or window to admit water. Drain now clears both levels.
- **Try storm damage.** Enable it in Environment and use a strong gust or hail. The left window cracks, a branch lands on the deck and the chime falls. Repair house resets those effects. Damage starts off.
- **Settle in.** Weather → Relax selects a softer, distant storm and hides controls. Audio includes a sleep timer, local music playback, audio-only mode and a screen wake lock where available. Browser power management may still suspend the tab.

![Macro droplets in the window](docs/views/macro.jpg)

## Controls

| Action | Input |
| --- | --- |
| Walk or move faster | WASD or Shift + WASD |
| Look around | Drag, arrow keys or double-click for pointer lock |
| Use a nearby object or sit | E |
| Stand, rise in free camera, descend in free camera | Space, Space, Q |
| Open controls or cameras, cycle views | O, P, C |
| Rain, gust, lightning, immediate thunder preview | R, G, L, T |
| Fireplace, interior lights, mute | B, I, M |
| Fullscreen, hide or show interface, release pointer or close menu | F, H, Escape |

On touchscreens, use the left stick, drag the view and tap E to interact. Saved weather, favorite presets, camera positions and preferences stay in IndexedDB for this browser and origin. Music stays on the device. The stereo does not retain the file after reload.

## Graphics

Start with Balanced and adaptive resolution on an 8 GB Chromebook. Use Performance with a 0.75× render scale if panning stutters. Turn on Graphics → Diagnostics to check the current device. High and Ultra add a local HDR lighting probe, denser rain and more detailed reflection and drop buffers. Low power limits redraw frequency. Audio only suspends 3D rendering.

## Hosting and development

The root index and prebuilt client are ready for static HTTPS hosting, including a GitHub Pages project subdirectory. Use the self-contained offline export for opening directly as a local file. The hosted client loads its images and recordings with relative paths. No runtime installation, credentials, analytics or external API is required.

For source changes only, install the pinned development packages with `npm install`, run `node test.mjs`, then `npm run build`. The optional command `node build.mjs --offline` generates a self-contained HTML edition. Keep the assets and license files together with the source.

The WebGL scene, quality management and compositing live in `src/render.js`. The local pane solver, mask tools and optics live in `src/glass.js`. Terrain and surface water live in `src/landscape.js`. The weather state, lightning, precipitation and acoustics are separate modules so timing can be tested independently.
