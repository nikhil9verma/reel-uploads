# 2026-12-07 daily run report
Reel 10 (AI cracked encryption) was voiced, built and scheduled by another thread (Instagram 21:34 IST, Buffer 6b1679d65e929e2132550099; YouTube via Metricool). This run did reels 11 and 12.

| Reel | Instagram (Buffer) | Post id | Video |
|---|---|---|---|
| 11 YouTube stops subscription payouts for fully AI songs | 18:13 IST | 6b167c64a91e37290dd4d30f | tech-with-pratyush/2026-12-07-youtube-ai-music.mp4 @ dd0720c (52.3 s) |
| 12 WSJ OpenAI revenue report knocks Kospi 5% | 20:04 IST | 6b167c6de5ee3b2311924d32 | tech-with-pratyush/2026-12-07-openai-kospi.mp4 @ dd0720c (56.1 s) |

YouTube Shorts: NOT scheduled. The Metricool connector is connected on the account but was not enabled in this run's session, so createScheduledPost was unavailable. Reels 11 and 12 still need YouTube scheduling.

Voice: Gemini 3.8 Flash TTS, Orus. 4 of 10 daily requests used. The first one-request takes read the style prompt and the bracketed directions aloud (caught by asr_verify); fixed the batch prompt in gemini_tts.py (directions in a notes block, transcript only), re-voiced once per reel, and re-split lines with tools/resplit_lines.py. ASR check clean apart from number formatting and "Kospi" misheard.

Sources and flags: see each reel's package.md. Flags: OpenAI has not confirmed the ~$50B figure (said in VO and on screen); the $750B compute figure is Bloomberg's via Startup Fortune; YouTube's voice-detection tool is still being built.

Buffer note: org scheduled-post count is at/above the free plan's 10 (several anime/YouTube posts queued, one Komagata Maru YouTube post stuck past due).
