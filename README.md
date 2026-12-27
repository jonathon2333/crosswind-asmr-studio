# Crosswind ASMR Studio

**A free, browser-local soundboard for quiet live streams, creative sessions and ambient audio.** Make a little calm in a noisy world.

[Try the live app without signing in](https://crosswindcreative.studio/asmr/).

## What it does

ASMR Studio combines eight looping ambient effects with eight one-shot textures. A creator can build a soft background while speaking, trigger short accents at the right moment, see the output level, and silence the soundboard immediately. Nothing starts until the operator clicks or presses a pad.

| Ambient loops | One-shot textures |
| --- | --- |
| Soft rain | Wood taps |
| Quiet creek | Page turn |
| Night breeze | Soft brush |
| Warm room tone | Fabric rustle |
| Ocean waves | Keyboard taps |
| Fireplace | Glass taps |
| Waterfall | Pencil scratch |
| Brown noise | Paper crinkle |

- Five scene presets: Rainy Window, Quiet Creek, Evening Breeze, Ocean Shore, Cozy Hearth. A preset replaces the previous ambient loops without stopping a separate one-shot.
- Separate master and per-sound volume controls, a Web Audio dynamics compressor, peak meter, master mute and emergency Stop All.
- Keyboard shortcuts are shown on each pad (1–9, 0, Q–Y). Escape stops the soundboard.
- Responsive interface, labeled controls, keyboard focus and reduced-motion support.
- Level preferences are saved in local browser storage; playing state is not.
- Every sound is **original procedural sound synthesis**, not a sample of an existing work or a real-life recording. No musical tracks. No external audio downloads.
- No extensions, cloud accounts, API keys, recording permission, microphone access or backend.

## Start in two minutes

1. Open the public demo above, or download/clone this repo.
2. Open `public/index.html` in a compatible browser. A local static server is another option:
   ```sh
   python3 -m http.server 8000 --directory public
   ```
   Then visit `http://localhost:8000`.
3. Start with your media and headphone volume low. Click **Rainy Window** and check that the meter moves.
4. Change the master and individual levels. Trigger a texture, then use **Stop All**. Confirm it returns to silent.
5. For a live stream, confirm your own streaming software receives the browser/desktop audio on a separate mixer channel. Keep your mic independent and monitor through headphones.

No install or build is necessary for the app. The browser may require a user gesture to enable sound; click a pad after opening the page. Browser/OS settings can affect audio routing. This project doesn't integrate with, authorize, or start TikTok LIVE Studio, OBS, or other broadcasting applications.

## Technical overview

`public/index.html` defines the mixer and sections. `base.css` and `asmr.css` provide responsive presentation. `sounds.js` exposes the sound definitions, seeded random noise, filtering, envelopes and presets. `panel.js` constructs the controls, instantiates browser AudioContext on demand, handles playback, individual gains, attenuation, mute, stop, keyboard, persistence and the output meter. There are no network requests for sound assets.

The signal is synthesized at the browser's own sample rate, scaled to conservative levels, and passed through the master compressor. Endpoints are tapered. Synthesized audio is not guaranteed to be comfortable or realistic to every listener; test on the actual speakers/headphones you'll use.

## Test and contribute

Node.js 20+ is sufficient for the dependency-free test suite:
```sh
npm test
```

Do a manual browser rehearsal after every change: initial silence, each pad, presets, local volumes, mute/resume, Stop All, keyboard, reload silence, narrow/mobile view and actual physical audio. See [QA and limitations](docs/QA.md) and [Connected components](CONNECTED_COMPONENTS.md).

Before sharing a new version, preserve the last verified source, run the tests, confirm the browser experience from a clean checkout, and document results and any unverified items. Contributions should add useful sound qualities or control improvements, avoid external sample libraries unless rights and requirements are clearly established, and keep the app usable without an account.

## License and credit

Original code, styles, synthesis and documentation are released under the [MIT License](LICENSE). This is an independent Crosswind Creative Studio project, not a TikTok or OBS product. No proprietary live studio tools, accounts, or project records are part of this repository.
