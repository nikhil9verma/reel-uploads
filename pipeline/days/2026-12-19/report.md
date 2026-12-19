# 2026-12-19 daily run report
No unfinished earlier day. Topic rule followed: everyday, relatable "how it works" with a story core (the ATM PIN every Indian types; the barcode on every packet; the AQI number every North Indian checks in winter). Structure rule followed: each reel opens on its own gripping moment (wife can't remember six digits; barcode drawn in Miami sand; govt 370 vs app 955 on the same Delhi morning).
Voice: Gemini 3.8 Flash TTS, Orus. 3 of 10 daily TTS requests used, no retakes.
PROBLEM (again): all three one-request takes read the AUDIO PROFILE / DIRECTOR'S NOTES aloud before the script (52: 68 s of prompt, 53: 59 s, 54: 9 s). Fixed for free: gemini_tts.py now saves the full take as take_raw.wav; cut at the silence before the script, put it in lines_orig/00.wav with empty 01-NN placeholders, resplit_lines.py, rerun gemini_tts.py with the key unset. ASR clean (only numerals, "cache"/"cash", "bait arrays"/"beta rays").

| Reel | Instagram (Buffer) | Buffer id | YouTube Short (Metricool) | Video |
|---|---|---|---|---|
| 52 Why your ATM PIN has only 4 digits | 18:13 IST | 6b264178b69b913abbb1d29d | 18:13 IST, id 475622402 | tech-with-pratyush/2026-12-19-atm-pin.mp4 @ bca2986 (56.3 s) |
| 53 The barcode was first drawn in sand | 20:04 IST | 6b264179d0c4ec9f2a491c56 | 20:04 IST, id 475622429 | tech-with-pratyush/2026-12-19-barcode-sand.mp4 @ bca2986 (55.9 s) |
| 54 Delhi AQI 370 vs 955 | 21:34 IST | 6b26417ad0c4ec9f2a491c57 | 21:34 IST, id 475622436 | tech-with-pratyush/2026-12-19-aqi-two-numbers.mp4 @ bca2986 (60.6 s) |

Sources and flags: each reel's package.md. Main flags:
- 52: "one minute late" and the wife/4-digit story are the inventor's own retelling (BBC 2007, Barclays archive); PIN flow simplified (encrypted in the keypad, checked by the bank's security module).
- 53: beach moment dated 1948 (some sources say early 1949); "890 = GS1 India, not country of origin" is straight from GS1.
- 54: 955 was AQI.in on the US scale (787 on its Indian-standard calc); official US EPA scale also tops out at 500, the apps extrapolate.
Music: Circuit / Energizing / Elevate Inspirate.
