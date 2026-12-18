# 2026-12-18 daily run report
No unfinished earlier day. Topic rule followed: everyday, relatable "how it works" with a story core (Shazam on every phone; the steel chai flask in every Indian home; phones dying on winter hill trips, timely for December). Structure rule followed: each reel opens on its own gripping moment (dialling 2580 in 2002 to name a song; the flask inventor who never earned from it; the phone dying at 30% in Manali snow).
Voice: Gemini 3.8 Flash TTS, Orus. 4 of 10 daily TTS requests used (3 takes + 1 single-line retake of 49/08, rephrased because "Apple bought Shazam" came out garbled).
PROBLEM: two of three one-request takes (49, 51) read the style prompt and DIRECTOR'S NOTES aloud before the script (the 7 Dec bug came back in batch mode). Fixed for free: cut the prompt part, merged the script audio into lines_orig/00.wav with empty 01-09.wav placeholders (resplit_lines.py otherwise falls back to lines/NN.wav), then resplit_lines.py. The PER_LINE retake also read the prompt; trimmed at the last pause. ASR check clean after the fix (only numerals and "Doer" for Dewar).

| Reel | Instagram (Buffer) | Buffer id | YouTube Short (Metricool) | Video |
|---|---|---|---|---|
| 49 How Shazam names a song | 18:13 IST | 6b24f02d4242b7afb63b15c4 | 18:13 IST, id 474101916 | tech-with-pratyush/2026-12-18-shazam-stars.mp4 @ ba81de0 (50.5 s) |
| 50 The chai flask inventor never earned from it | 20:04 IST | 6b24f03753ff05cb29120664 | 20:04 IST, id 474101970 | tech-with-pratyush/2026-12-18-chai-flask.mp4 @ ba81de0 (57.9 s) |
| 51 Why your phone dies at 30% in the cold | 21:34 IST | 6b24f03887fe2d6a447a7c78 | 21:34 IST, id 474102016 | tech-with-pratyush/2026-12-18-cold-phone.mp4 @ ba81de0 (48.5 s) |

Sources and flags: each reel's package.md. Main flags:
- 49: Apple's price for Shazam (~$400M) is media-reported, never disclosed (said "reportedly" + on-screen note); fingerprinting described from the 2003 Wang paper, modern Shazam has evolved.
- 50: "never made a single penny" = never patented/profited from the flask (sources: did not reap the financial benefits); most Indian flasks are steel, same vacuum idea.
- 51: "about half at −18 °C" is Battery University's typical figure, varies by battery (on-screen note).
Music: Funky Energy Loop / Elevate Inspirate / Sciencenet Theme.
