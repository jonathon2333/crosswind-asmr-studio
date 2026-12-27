# QA evidence and known limits

## Release 0.1.0 (2026-12-27)

- 16 original synthesized effects, eight ambient and eight one-shot.
- Generated signals at 16 kHz checked individually for exact deterministic replay, expected length, finite values, audible signal, bounded peak, and tapered endpoints. This proves signal generation, not subjective sound realism or verified hearing on a physical device.
- All previous eight sound signals remained byte-identical during the expansion. Presets reference only existing loops at safe default gain levels.
- Local desktop browser preview: Ocean Shore and Cozy Hearth toggled two loops each and replaced the previous preset; Clear Loops reset to silence. Waterfall showed peak -37.8 dBFS; keyboard E triggered the new Keyboard Taps pad and combined peak was -37.1 dBFS; Escape returned to silence. Prior preview checked Rainy Window, Mute, Unmute, and Stop All.
- Public live [ASMR Studio](https://crosswindcreative.studio/asmr/) loaded without sign-in; the browser displayed all sixteen pads and the actual output meter. Rainy Window reached -35.1 dBFS at the observed settings; Stop All returned to silence. Exact public CSS/JS files independently read back.
- This open repository is a sanitized standalone export of the tested runtime. The public header navigation uses the public Crosswind homepage; no private route, publisher identity, admin controls or credentials.

## Reproduce

Run npm test (Node 20+). Open public/index.html or serve public/ locally. Check all inputs and verify that the browser stays silent on initial load. Trigger multiple ambient pads, test a one-shot, mute, unmute, stop and keyboard. Change the master level, reload and confirm only levels persist. Use a narrow/mobile screen and check buttons, labels and horizontal overflow.

## Not claimed

Real-world physical audio or ASMR quality, long-session resource endurance, physical mobile touch, cross-browser matrix, and actual OBS/TikTok LIVE audio routing are not verified. No measurement of audience engagement or health outcomes. No automatic broadcast or music-rights assertion. Streamers must verify their own output/mixer; headphones are recommended.
