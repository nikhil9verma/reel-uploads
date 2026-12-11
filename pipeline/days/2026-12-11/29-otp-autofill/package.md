# The weird code at the end of your OTP message

## 3 hook options
1. Ever noticed a weird code like this at the end of your OTP message? It's not a typo.
2. Your OTP fills itself in. But no other app can read it. Here's the trick.
3. That random gibberish after your OTP? It's a lock.

## Voiceover (Gemini 3.8 Flash TTS, Orus)
Ever noticed a weird code like this at the end of your OTP message? It's not a typo.
It's why your OTP fills itself in. And why other apps can't grab it.
When you log in, the app's server sends a random code to your number.
But on Android, most apps aren't allowed to read your messages.
So the server adds an eleven character tag, made from the app's identity.
Google Play services spots the tag, and hands that one message to the matching app. Zero typing.
Here's the twist. That tag is the app's fingerprint. Another app has a different tag, so it never sees your message.
iPhones suggest the code above your keyboard instead.
But no tag can protect you from one thing. You.
If a caller asks you to read out your OTP, that's the scam. Banks say they never ask for it.
So that weird code isn't junk. It's a lock. Don't open it for strangers.

## Scene table
| Time | VO | Visual | Animation | On-screen text |
|-|-|-|-|-|
| 0-5s | Hook | Host + SMS card with an 11-char tag | tag circled in purple | SEEN THIS CODE? / NOT A TYPO |
| 5-9s | Fills itself | Phone OTP boxes fill digit by digit; "?" app crossed | digits pop, tick | AUTO-FILL / OTHER APPS: NO |
| 9-13s | Server sends code | Server rack → dashed arrow → phone | arrow flows | YOU TAP LOG IN / RANDOM: 482913 |
| 13-17s | Android blocks SMS reading | Phone of apps getting padlocks | locks pop | BUT ON ANDROID... / NO ACCESS TO ALL YOUR SMS |
| 17-21s | 11-char tag | SMS card + tag split into 11 tiles | tiles pop one by one | THE SECRET TAG / 11 CHARACTERS / APP NAME + APP SIGNATURE |
| 21-27s | Play services routes | Sorter box, message drops into matching app | tick / crosses | TAG MATCHES APP / ZERO TYPING |
| 27-33s | Twist | Host + fingerprint | fingerprint draws | THE TWIST → APP'S FINGERPRINT |
| 33-36s | iPhone | Keyboard with "From Messages 482913" bar | bar slides in | ON IPHONE |
| 36-39s | "You." | Spotlit padlock | YOU. slams in | ONE WEAK SPOT |
| 39-44s | Scam call | Unknown caller + bubble "Sir, tell me the OTP" | shake | NEVER READ IT OUT / = SCAM / BANKS NEVER ASK FOR OTP |
| 44-49s | Payoff | Host + padlock | zoom | IT'S A LOCK. DON'T SHARE OTP |

## Caption
That gibberish at the end of some OTP SMS is an 11-character tag made from the app's identity. Android hands the message only to the app with the matching tag, so it fills in by itself and other apps never see it. 🔐📱
The one thing no tag can stop: you reading it out to a caller. Banks say they never ask for your OTP.
Have you ever got a "Sir, just tell me the OTP" call? 👇
Follow @tech_with_pratyush for daily tech stories

#OTP #CyberSafety #HowItWorks #Android #TechFacts

## Sources
- SMS Retriever API: server sends one-time code + hash identifying the app; Google Play services uses the app hash to deliver the message to that app; no extra permissions; message must include an 11-character hash string computed from package name + signing certificate: Google for Developers https://developers.google.com/identity/sms-retriever/overview and https://developers.google.com/identity/sms-retriever/verify
- Retrieves only SMS directed to the app without READ_SMS permission; Play Store policy restricts SMS access: Google Play services reference https://developers.google.com/android/reference/kotlin/com/google/android/gms/auth/api/phone/package-summary
- iOS shows security codes from Messages in the QuickType bar above the keyboard; domain-bound codes: Apple Developer https://developer.apple.com/documentation/security/about-the-password-autofill-workflow and https://developer.apple.com/documentation/security/enabling-autofill-for-domain-bound-sms-codes
- Explainer summarising both: TwoLine https://twoline.io/blog/how-sms-otp-works-2026
- Banks never ask for OTP: standard RBI / bank advisories (e.g. RBI "BE(A)WARE" booklet).

## Flags
- Not every OTP SMS has the tag: apps that don't control the message use Google's SMS User Consent API (asks you to allow one message), and some apps still use other methods. The VO says "most apps", "a weird code like this".
- The tag shown (Xk7pQ2+mR9d) and code 482913 are made up for illustration.
- "Most apps aren't allowed to read your messages" refers to Google Play's SMS permission policy; default SMS apps and some exempt apps still can.
