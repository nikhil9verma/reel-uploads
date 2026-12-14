# 2026-12-14 daily run report
No unfinished earlier day. Topic rule followed: proven-viral everyday "how it works", relatable to most Indians (earbuds on a bus, the kitchen induction, traffic challans). Structure rule followed: each reel opens on its own gripping moment. Voice: Gemini 3.8 Flash TTS, Orus. 3 of 10 daily TTS requests used, no retakes. Reels 38 and 39 re-split with resplit_lines.py (free); in reel 38 lines 6+7 were merged into one scene because the take had no pause between them. ASR check clean (only kadhai/challan spelling differences and a truncated ASR read of "website").

| Reel | Instagram (Buffer) | Buffer id | YouTube Short (Metricool) | Video |
|---|---|---|---|---|
| 37 How noise-cancelling earbuds make the bus engine vanish | 18:13 IST | 6b1faa095f81751efe5b7824 | 18:13 IST, id 467278113 | tech-with-pratyush/2026-12-14-noise-cancelling.mp4 @ 0b2faf5 (55.1 s) |
| 38 Why induction heats a steel pan but beeps at an aluminium kadhai | 20:04 IST | 6b1faa0a5f81751efe5b7825 | 20:04 IST, id 467278135 | tech-with-pratyush/2026-12-14-induction-stove.mp4 @ 0b2faf5 (52.8 s) |
| 39 How a camera sends your e-challan (ANPR + VAHAN) | 21:34 IST | 6b1faa0bbee0e9daae317b81 | 21:34 IST, id 467278233 | tech-with-pratyush/2026-12-14-e-challan-camera.mp4 @ 0b2faf5 (49.4 s) |

Sources and flags: each reel's package.md. Main flags:
- 37: ANC reduces, never fully removes, noise; not every earbud has both outer and inner mics.
- 38: "tens of thousands of times a second" = typical 25-50 kHz; glass gets hot from the pan (on-screen safety note); aluminium pans with a bonded steel base do work.
- 39: "two days later" is illustrative; the human check is reported by CarInfo, not required by Rule 167A, and varies by city; plate/timestamp on screen are made up (noted on screen).
Music: Funky Energy Loop / Sciencenet Theme / Circuit.
Kit gotcha: resplit_lines.py only reads len(lines) files from lines_orig, so after merging lines put the whole take in lines_orig/00.wav (others empty) before re-splitting.
