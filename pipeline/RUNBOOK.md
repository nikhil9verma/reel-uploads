# Daily reels runbook (runs 13:47 IST, after the Gemini quota resets): 3 trending tech/business reels a day for Instagram @tech_with_pratyush ("Tech Gyan")

Everything needed is in this folder (branch `claude/project-thread-rhlvw2` of nikhil9verma/reel-uploads).
Work in a fresh dir per day: `days/YYYY-MM-DD/NN-slug/` (NN continues from the last number used in `days/`).

## Fixed voice (standing rule from nikhi, 2026-12-07)
**Quota:** nikhi's Gemini key is on the free tier: 10 TTS requests per day, resetting about 13:30 IST. gemini_tts.py therefore makes ONE request per reel by default (whole script, split at pauses), so 3 reels = 3 requests, leaving ~7 for retakes. Retake a single bad line with `PER_LINE=1` after deleting its lines/NN.wav. Never loop retries. Batch mode puts the per-line directions in a DIRECTOR'S NOTES block and reads only the TRANSCRIPT (on 7 Dec the old inline [brackets] prompt was read aloud and wasted 2 requests). After TTS, ALWAYS run asr_verify.py before rendering; if the content is right but lines are mis-split, run tools/resplit_lines.py (free, no request). If the quota is exhausted (HTTP 429), stop and report; do not post unvoiced reels.

Every reel uses the same voice style and character as the posted Starlink reel: Gemini 3.8 Flash TTS, prebuilt voice **Orus** (firm), one call per line with a short emotion/pace direction in "dir" (curious on questions, hushed on the twist, confident payoff). Do not change the voice, model or style until nikhi says so.

**If the take reads the notes aloud** (happens almost every time): `python3 tools/cut_preamble.py lines.json ~/b/<reel>`, then `SIL=.06 python3 tools/resplit_lines.py lines.json ~/b/<reel>`, then gemini_tts.py with GEMINI_API_KEY unset (rewrites words.json), then asr_verify.py. Free, no TTS request.

## 0. Preconditions (stop and report if any fails; never fall back to another voice)
- `GEMINI_API_KEY` is set. Never print it, write it to a file, or commit it.
  If it is NOT set in the cloud: record the voice on nikhi's laptop instead (it has a working key). From a project thread, call start_remote_control with folder `C:\Users\nikhi\OneDrive\Documents\reels-automation` and ask it to download tools/gemini_tts.py and each reel's lines.json from this branch, run `python gemini_tts.py lines.json out/<reel> Orus` per reel, and push `out/<reel>/lines/*.wav` to `pipeline/days/<date>/<reel>/lines/` on this branch. Then copy those WAVs into `~/b/<reel>/lines/` and run build_reel.sh as usual (cached lines need no key).
- `curl -s -o /dev/null -w "%{http_code}" https://generativelanguage.googleapis.com/v1beta/models` gives 403/200 (not a proxy refusal).
- Buffer connector works: org `6b12a072654fc6c3b16b2589`, channel `6b13fd008541f09ecb54e91d` (tech_with_pratyush). NEVER post to anime.history.reels.
- `pip install -q numpy requests pillow` if missing. ffmpeg, node and Playwright Chromium are preinstalled.

## 1. Pick 3 topics (different from each other and from used-topics.md)
- Search news from the last 48 h (Firecrawl search, sources news, tbs qdr:d / qdr:w): India tech, Indian startups, global AI/Big Tech, gadgets, telecom, fintech, cybersecurity, business rivalries.
- Mix: at least one India-specific story when a strong one exists, one rivalry/conflict story, one "how it works" explainer hook.
- Prefer stories with a clear conflict, a twist and a number. Skip politics-heavy, tragedy, rumours and anything with only one source.

## 2. Fact-check
- Every claim in the voiceover needs 2 independent reputable sources (Reuters, Bloomberg, CNBC, BBC, The Hindu, Mint, ET, Business Standard, company blog/filing). Read the pages, not just snippets.
- Unconfirmed numbers are said as "reported" and get an on-screen note (`note()`), e.g. "as reported by the WSJ; not confirmed".
- No invented quotes. Paraphrase unless the exact words are in a source.
- Dates: say the date ("On December fourth"), not "this week", so the reel ages well.

## 3. Write the reel (simple, conversational, Indian-English audience)
`lines.json` = 9-11 lines, 135-155 words total (about 45-58 s). One line = one scene. Each line: {"text", "dir"} where dir is a short acting note (emotion, pace, emphasis). Write numbers as words in text ("fifty billion").
Retention rules:
- Line 1 (first 2 s) = hook with an open loop: a shocking number, a contradiction, or "you use this every day". No intro, no "hey guys".
- Conflict by line 2-3, stakes for the viewer ("your UPI", "your phone bill").
- A pattern interrupt every 3-5 s: new scene, new number, host cut-in, question.
- "Here's the twist." at about 60-70%. Payoff last line echoes the hook.
- Never more than 2 info scenes in a row without a visual change; host appears in hook, twist and payoff.
Also write `package.md`: 3 hook options, final VO script, scene table (timestamp | VO | visual | animation | on-screen text), caption (2-3 short lines + a question to drive comments + "Follow @tech_with_pratyush for daily tech stories") with exactly 5 hashtags, sources (links), and flags for anything uncertain.

## 4. Visuals: `scenes.js`
- Copy the structure of `days/2026-12-07/*/scenes.js`: `buildScenes()` fills `A` with word anchors via `at('word', n, afterIndex)` and calls `buildFromLines([fn...],[hostFlags])` (one function per line).
- Helpers: studio, photoHost(poses idle/explain/explainWide/point/shock/shrug/fist; exprs happy/serious/surprised/smirk/excited/suspicious), headline, label, bigText, note, bubble, padlock, lineChart, counter, glassPanel, phone, chip, paper, server-like custom drawings, tick, cross, stopwatch, bgStudio, bgDark, dust, shake, inAt, scaled, pop. Draw any prop yourself on canvas; no brand logos, real people or copied characters (write the brand name as text instead).
- Layout: headline at top (y 260-300); props between y 450 and 1420; captions are drawn automatically around y 1450-1650, keep that band clear; footnotes at y ~440.
- Run `tools/preview.sh days/<date>/<reel>` and LOOK at the contact sheet. Fix overlaps, empty scenes, text off-screen.

## 5. Build
`tools/build_reel.sh days/<date>/<reel> <reel>.mp4 music/<track>.mp3 key1,key2,key3` (keys = A anchors that get a bass thump: hook word, twist, payoff). Rotate music tracks (Circuit, Energizing, Funky Energy Loop, Sciencenet Theme, Elevate Inspirate).
Then `python3 tools/asr_verify.py days/<date>/<reel>/lines.json ~/b/<reel>`; for a flagged line delete `~/b/<reel>/lines/NN.wav` and rerun build_reel.sh (cached lines are kept). A safety-block error: reword that line.
Check the MP4: 1080x1920, 40-62 s, extract 3 frames with ffmpeg and look at them.
Render takes ~4 min per reel; build reels in parallel in the background if time is short.

## 6. Host and post
- Copy MP4s to `tech-with-pratyush/YYYY-MM-DD-<slug>.mp4` in the repo root, commit, push to this session's branch, then use the commit-SHA raw URL: `https://raw.githubusercontent.com/nikhil9verma/reel-uploads/<sha>/tech-with-pratyush/<file>` (branch URLs 404 for a while). `curl -sI` it: expect 200 and video/mp4 or octet-stream (if the proxy blocks raw.githubusercontent.com in this environment, skip the check; Buffer fetches the URL itself).
- Buffer: `list_posts` for the channel first; scheduled posts must stay at most 10 (free plan). Then `create_post` per reel: channelId above, schedulingType automatic, mode customScheduled, dueAt today in IST (+05:30) at about 18:13, 20:04 and 21:34 IST (if a time has passed, use the next free slot that day or next morning), assets video url, text = caption + hashtags, metadata.instagram: type reel, shouldShareToFeed true, isAiGenerated true.

- YouTube Shorts (same time as Instagram), via the Metricool connector: createScheduledPost with blogId 8642870 (timezone Asia/Calcutta), providers [{"network":"youtube"}], media = the same commit-SHA raw URL, text = the Instagram caption with "Follow @tech_with_pratyush for" changed to "Subscribe for" and #shorts added, youtubeData {"title": "<under 100 chars> #shorts", "type": "short", "privacy": "public", "tags": [5-8 topic tags], "category": "SCIENCE_TECHNOLOGY", "madeForKids": false, "isAiGeneratedContent": true}. Check Metricool's scheduled posts first so nothing is doubled. If Metricool is unavailable, post Instagram anyway and note it in report.md.

- YouTube limit (found 22 Dec): Metricool's free plan PUBLISHES only 20 posts per calendar month (resets on the 1st). A scheduled post past that fails with "You have reached your Metricool account limit". Before scheduling, call getScheduledPosts for this month and count PUBLISHED; if 20 are used, skip YouTube and say so. Always check yesterday's posts for ERROR in Metricool and in Buffer (list_posts status error) and report them.

## 7. Record
- Append the 3 topics to `used-topics.md`; write `days/<date>/report.md` (topics, Buffer post ids and times, sources, flags, any problem). Commit and push.

## Fixed 24 Dec: crackle at the end of the voice
Gemini now returns a full WAV with a provenance (C2PA) chunk after the audio. The old gemini_tts.py played that metadata as a loud 0.2 s crackle on the last line. pcm_bytes() now keeps only the audio, so always use this branch's gemini_tts.py. Quick check: no samples above 32000 in voice_raw.wav.

## Helpers added 29 Dec
- `tools/preview3.sh DAY/REEL`: every scene at 25%, 55% and 90% in one sheet (needs real words.json in the reel folder). Catches off-screen labels and empty openings.
- `MAXP=.28 python3 tools/squeeze_pauses.py ~/b/<reel>`: shortens long pauses inside lines (saves 2-5 s); rerun gemini_tts.py with the key unset afterwards.
- `tools/verify_mp4.sh FILE.mp4`: size, length, loudness, speech text and 10 frames of the finished video.
- If resplit_lines.py ends in a segmentation fault, it repeats on every run: cut the merged lines by hand at the pauses in `lines/`.

## Helper added 1 Jan 2027
- `python3 tools/seg_asr.py ~/b/<reel>/lines/NN.wav`: prints what is said between each pause with times, so a mis-split or segfaulted take can be recut by hand in one go. Check both sides of a cut: text can hide after a short pause at the end of a line.
- Too long (over 62 s)? Run `ffmpeg -af atempo=1.03` to `1.055` on the lines/*.wav files, rerun gemini_tts.py with the key unset, then build.
