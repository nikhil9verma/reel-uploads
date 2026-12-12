# 2026-12-12 daily run report
No unfinished earlier day. Topic rule followed: proven-viral everyday "how it works", relatable to most Indians (WhatsApp, reheating food, phone unlock). Voice: Gemini 3.8 Flash TTS, Orus. 4 of 10 daily TTS requests used (3 reels + 1 single-line retake of reel 33 line 2 to change "most" to "many" for accuracy). Reel 32 lines re-split with resplit_lines.py (free). ASR check clean.

| Reel | Instagram (Buffer) | Buffer id | YouTube Short (Metricool) | Video |
|---|---|---|---|---|
| 31 How the WhatsApp lock works + backup twist | 18:13 IST | 6b1d0689bc9ba00e32562406 | 18:13 IST, id 464963323 | tech-with-pratyush/2026-12-12-whatsapp-lock.mp4 @ 20b2f81 (53.4 s) |
| 32 Microwave: lava outside, cold middle | 20:04 IST | 6b1d0689eb81417f37fa5130 | 20:04 IST, id 464963339 | tech-with-pratyush/2026-12-12-microwave-cold-middle.mp4 @ 20b2f81 (56.0 s) |
| 33 Why fingerprint sensors fail when wet | 21:34 IST | 6b1d068a6424bceeb206e734 | 21:34 IST, id 464963355 | tech-with-pratyush/2026-12-12-fingerprint-wet.mp4 @ 20b2f81 (54.8 s) |

Sources and flags: each reel's package.md. Main flags:
- 31: the lock/key picture simplifies the Signal protocol (session keys, double ratchet). Backup E2E is opt-in per WhatsApp FAQ / Meta; menu names may differ by app version.
- 32: "about a centimetre" is typical, varies by food; "tiny magnets" is an analogy for electric dipoles; not every oven has a turntable.
- 33: "many" sensors are capacitive; lots of mid-range phones use optical in-display sensors (covered). Android "never leaves your phone" is the AOSP requirement; not verifiable per manufacturer.

Gotcha: PER_LINE=1 retake used the old inline prompt and Gemini read the whole style prompt aloud before the line. Fixed by trimming the WAV at the last pause (no extra request). gemini_tts.py's per-line prompt should be changed to the DIRECTOR'S NOTES format before the next retake.
Music: Sciencenet Theme / Energizing / Funky Energy Loop.
