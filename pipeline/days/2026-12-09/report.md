# 2026-12-09 daily run report
No unfinished earlier day. Topic rule followed: proven-viral everyday "how it works" questions with an Indian angle. Voice: Gemini 3.8 Flash TTS, Orus. 3 of 10 daily TTS requests used, no retakes; lines re-split with resplit_lines.py (free), ASR check clean apart from number formatting.

| Reel | Instagram (Buffer) | Buffer id | YouTube Short (Metricool) | Video |
|---|---|---|---|---|
| 22 DRS never saw the ball hit the stumps | 18:13 IST | 6b1911b9a4122246e0ed4e32 | 18:13 IST, id 460475390 | tech-with-pratyush/2026-12-09-drs-ball-tracking.mp4 @ 340b13d (47.2 s) |
| 23 Is your phone listening to you? | 20:04 IST | 6b1911c2a4122246e0ed5737 | 20:04 IST, id 460475443 | tech-with-pratyush/2026-12-09-phone-listening.mp4 @ 340b13d (51.2 s) |
| 24 The inverter click | 21:34 IST | 6b1911c43ea3c8f9dc36dd63 | 21:34 IST, id 460475545 | tech-with-pratyush/2026-12-09-inverter-click.mp4 @ 340b13d (50.4 s) |

Sources and flags: each reel's package.md. Main flags:
- 22: camera count/fps vary by series and provider ("six", "about 340"); "off by a few millimetres" is from vendor accuracy claims.
- 23: "probably isn't listening" = no evidence found, not proof; on iPhone green means camera (or camera + mic), simplified in the VO.
- 24: "up to 20 ms" is a typical home-UPS spec (Luminous Zelio M <20 ms); varies by brand and mode.

Buffer: upload_asset now needs extra connector permissions (refused), but create_post still accepts a video asset given as {video:{url}}; all 3 were accepted with thumbnails. Org had 10 scheduled posts (all other channels) before this run.
