# 2026-12-24 daily run report
No unfinished earlier day. Yesterday's three Instagram reels were all sent.
Voice: Gemini 3.8 Flash TTS, Orus. 3 of 10 daily TTS requests used, no retakes. ElevenLabs had 178 credits left (resets ~3 Jan), so Orus was used.
All three takes read the director's notes aloud first; fixed for free (cut_preamble.py + resplit_lines.py, two lines of reel 67 recut by hand). Speech recognition on the final mixes matches the scripts.

| Reel | Instagram (Buffer) | Buffer id | YouTube Short | Video |
|---|---|---|---|---|
| 67 The first SMS said "Merry Christmas" and got no reply (1992) | 18:13 IST | 6b2cd8e3f4651c6202e55208 | not scheduled | tech-with-pratyush/2026-12-24-first-sms.mp4 @ 54b4d8f (49.9 s) |
| 68 Thousands of volts in a gas lighter, no battery | 20:04 IST | 6b2cd8e4cf4001168b6515e1 | not scheduled | tech-with-pratyush/2026-12-24-gas-lighter.mp4 @ 54b4d8f (60.1 s) |
| 69 Why the neighbour shouts SIX before your phone shows it | 21:34 IST | 6b2cd8e5b187c1e57cab5cba | not scheduled | tech-with-pratyush/2026-12-24-neighbour-six.mp4 @ 54b4d8f (49.7 s) |

Fixed today
- Every raw take ended in a loud 0.2 s crackle: Gemini adds a provenance chunk after the audio and the tool played it as sound. gemini_tts.py now keeps only the audio. The 21-23 Dec reels show a similar level bump at the end, so they probably carry the crackle (judged from levels, not listened to). Those posts were not touched.

Still open
- YouTube: Metricool's free 20 posts a month are used up until 1 January, and the choice on how to handle Shorts is still open.
- Instagram: reel 53 (barcode, 19 Dec) still shows "stuck processing" in Buffer. Not retried, because it could already be live.

Flags (details in each package.md)
- 67: "the same trick" is simplified; on 4G/5G an SMS takes a different route from the original side channel. 70 characters is per message part.
- 68: sources give 7 to 25 kV, so the reel says "thousands of volts".
- 69: the delay figures are American (Super Bowl 2026), and Comcast published a lower one (Peacock, 17 s). No measured Indian figure was found.
Music: Sciencenet Theme / Circuit / Funky Energy Loop.
