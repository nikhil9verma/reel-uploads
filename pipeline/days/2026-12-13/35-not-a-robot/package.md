# How the "I'm not a robot" checkbox knows you're human

## 3 hook options
1. You tick one box and Google decides you're human. But it was watching before you clicked.
2. A bot can click a box. So why does this one work?
3. Why do YOU get the 'click every bus' puzzle, and your friend doesn't?

## Voiceover (Gemini 3.8 Flash TTS, Orus)
You tick one little box, and Google decides you're human. But it was watching you before you even clicked.
The box says I'm not a robot. But any bot can click a box.
When the page loads, hidden code quietly checks your browser and how it behaves.
Google calls it risk analysis. It watches before, during and after your click.
Your Google cookie counts too. A browser Google already knows looks more human.
Score high, and one tick is enough. Green check, you're in.
Score low, and you get the puzzle. Click every bus. Every traffic light.
Here's the twist. In a twenty sixteen study, a brand new cookie got the one-click pass after just nine days, with zero browsing.
Google has changed it since. Newer versions often skip the box entirely and just score you silently.
So the box was never the test. You were, from the moment the page opened.

## Scene table
| Time | VO | Visual | Animation | On-screen text |
|-|-|-|-|-|
| 0-6s | You tick one little box, and Google decides you're human. But it was watching you before you even clicked. | Host + checkbox, eye appears | tick, eye pops | ARE YOU HUMAN? / IT WATCHED FIRST |
| 7-10s | The box says I'm not a robot. But any bot can click a box. | Big checkbox, cursor, robot | cursor glides, robot pops | A TICK PROVES NOTHING / ANY BOT CAN CLICK |
| 11-14s | When the page loads, hidden code quietly checks your browser and how it behaves. | Browser with scrolling check code, magnifier | code scroll, magnifier scans | HIDDEN CHECKS / YOUR BROWSER / HOW IT BEHAVES |
| 15-20s | Google calls it risk analysis. It watches before, during and after your click. | Cursor path toward checkbox, spinner | path draws | RISK ANALYSIS / BEFORE · DURING · AFTER |
| 21-24s | Your Google cookie counts too. A browser Google already knows looks more human. | Cookie, 'looks human' meter | meter fills | YOUR COOKIE COUNTS / KNOWN BROWSER = MORE HUMAN |
| 25-28s | Score high, and one tick is enough. Green check, you're in. | Score bar full, green tick | spinner → tick | HIGH SCORE / YOU'RE IN |
| 29-33s | Score low, and you get the puzzle. Click every bus. Every traffic light. | Score bar low, 3×3 image puzzle | tiles get selected | LOW SCORE = PUZZLE / CLICK EVERY BUS |
| 34-41s | Here's the twist. In a twenty sixteen study, a brand new cookie got the one-click pass after just nine days, with zero browsing. | Host + new cookie + 9-day calendar | pop | THE TWIST / 9 DAYS / ZERO BROWSING |
| 41-46s | Google has changed it since. Newer versions often skip the box entirely and just score you silently. | Login page, box crossed out, 0.9 score | cross, score pops | SILENT SCORING / NO BOX. JUST A SCORE. |
| 47-51s | So the box was never the test. You were, from the moment the page opened. | Host + box + eye | zoom | NOT THE BOX... / YOU ARE THE TEST |

## Caption
That "I'm not a robot" tick isn't the test. Google's reCAPTCHA checks your browser, your Google cookie and what you do before, during and after the click. Low score? You get the bus puzzle. 🤖✅
Newer versions skip the box and just score you quietly.
How many buses have you clicked this week? 👇
Follow @tech_with_pratyush for daily tech stories

#reCAPTCHA #HowItWorks #CyberSecurity #InternetFacts #TechGyan

## Sources
- Google Online Security Blog, "Are you a robot? Introducing No CAPTCHA reCAPTCHA" (3 Dec 2014): Advanced Risk Analysis considers a user's entire engagement before, during and after; CAPTCHA shown when unsure: https://security.googleblog.com/2014/12/are-you-robot-introducing-no-captcha.html
- Sivakorn, Polakis, Keromytis (Columbia University), "I'm not a human: Breaking the Google reCAPTCHA", Black Hat Asia 2016: widget collects browser info; request includes the google.com cookie; checkbox captcha after the 9th day from cookie creation without browsing: https://blackhat.com/docs/asia-16/materials/asia-16-Sivakorn-Im-Not-a-Human-Breaking-the-Google-reCAPTCHA-wp.pdf
- Google for Developers, reCAPTCHA v3: returns a score (1.0 likely good, 0.0 likely bot) for each request without user friction: https://developers.google.com/recaptcha/docs/v3

## Flags
- Google does not publish the full list of signals; "how it behaves" (mouse movement, timing) is described only broadly by Google. The code words on screen are illustrative.
- The 9-day finding is from a 2016 study; Google has changed reCAPTCHA since, as the reel says.
- Not every site uses Google reCAPTCHA (others use hCaptcha, Cloudflare Turnstile or their own captcha). IRCTC-style text captchas are different.
