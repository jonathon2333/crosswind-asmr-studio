# Connected components and setup

| Component | Required? | Purpose / setup | Read-only verification or fallback |
| --- | --- | --- | --- |
| Modern browser with Web Audio API | Yes | Runs local sound generation and mixer. Open public/index.html or a static host. Click a sound to unlock audio. | Start Rainy Window, observe the output peak and use Stop All. If AudioContext is unavailable or blocked, try a supported browser or play manual sounds. |
| OS audio output / speakers or headphones | Yes | Choose the appropriate local audio output and start at low volume. | Listen at low volume; if the browser meter moves but no sound is heard, inspect system/browser mute and output selection. |
| Browser localStorage | Optional | Saves gain preferences only. No running state, recordings, or credentials. | Adjust a pad level, reload, inspect saved level. If blocked, use defaults each session. |
| Static hosting | Optional | Serve public/ with any ordinary static server; no authentication or backend needed. | Public HTML and CSS/JS return HTTP 200. If unavailable, run the local file or static server. |
| Node.js 20+ | Development only | Runs npm test. No npm dependencies or vendor keys. | Run npm test. |
| Python 3 | Optional | Convenient local HTTP preview: python3 -m http.server 8000 --directory public. | Open localhost:8000. Use another static server or the direct file if unavailable. |
| TikTok LIVE Studio / OBS / other streaming software | Optional | A local browser/desktop audio capture source may be needed to transmit the sounds to a stream. Configure independently under owner control. | Review the native mixer, monitor locally with headphones and confirm your mic remains separate. If unavailable/mismatched, soundboard still plays locally. No direct integration or automatic broadcast. |

Reference: [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API), [OBS](https://obsproject.com/), [TikTok LIVE Studio](https://www.tiktok.com/studio/download). Current streaming software capabilities can vary. This app does not store/log credentials or ask for microphone, camera, account or file permissions.
