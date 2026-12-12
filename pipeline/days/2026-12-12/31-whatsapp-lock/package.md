# How the WhatsApp lock works (and the backup twist)

## 3 hook options
1. That little lock in your WhatsApp chat says even WhatsApp can't read your messages. So how?
2. Your WhatsApp message goes through WhatsApp's servers. They still can't read it. Here's why.
3. Your chats are locked. Your backup might not be.

## Voiceover (Gemini 3.8 Flash TTS, Orus)
That little lock in your WhatsApp chat says even WhatsApp can't read your messages. So how?
Your message still passes through WhatsApp's servers. So what stops them from peeking?
When you install WhatsApp, your phone makes two keys. A public lock, and a private key.
The lock gets shared, so anyone can use it. The key never leaves your phone.
When your friend texts you, their phone snaps your lock onto the message.
Now the server only carries scrambled gibberish. Without your key, it's useless.
Here's the twist. Your chats can still leak, from your own backup.
Chat backups on Google Drive or iCloud are not end-to-end encrypted, unless you switch it on.
Go to Settings, Chats, Chat backup, and turn on end-to-end encrypted backup.
And the lock guards the journey, not your phone. Anyone holding your unlocked phone sees everything.
So the lock is real. Just make sure you lock the backup too.

## Scene table
| Time | VO | Visual | Animation | On-screen text |
|-|-|-|-|-|
| 0-5s | Hook | Host + generic yellow "Messages are end-to-end encrypted" card with padlock | zoom out, label pops | THIS LITTLE LOCK / NOT EVEN WHATSAPP? |
| 5-10s | Through the servers | Phone → server rack → phone, "Hi!" bubble travels | bubble slides | WHAT STOPS THEM? / WHATSAPP'S SERVERS / PEEKING? |
| 10-15s | Two keys | Phone installing, blue open padlock + gold key | items pop | YOUR PHONE MAKES / 2 KEYS / PUBLIC LOCK / PRIVATE KEY |
| 15-20s | Lock shared, key stays | Three padlocks fly out, key stays in phone, tick | fly-out | LOCK: SHARED / KEY NEVER LEAVES YOUR PHONE |
| 20-24s | Friend texts | Friend's phone, padlock snaps onto "Party at 8?" | snap + shake | YOUR FRIEND TEXTS / LOCKED WITH YOUR LOCK |
| 24-29s | Gibberish | Server + scrolling scrambled text | text scrambles | SERVER SEES THIS / SCRAMBLED / USELESS |
| 29-33s | Twist | Host + cloud with cracking padlock | crack | THE TWIST / YOUR BACKUP |
| 33-38s | Backups not E2E | Cloud "CHAT BACKUP", open red padlock | cross pops | BACKUPS / GOOGLE DRIVE / iCLOUD / NOT E2E UNLESS YOU TURN IT ON |
| 38-43s | Settings path | Phone settings rows light up one by one, toggle flips on | rows highlight | SWITCH IT ON |
| 43-48s | Unlocked phone | Locked bubble vs unlocked phone | pop | NOT YOUR PHONE / GUARDS THE JOURNEY / SEES EVERYTHING |
| 48-53s | Payoff | Host + green padlock + locked cloud | zoom | THE LOCK IS REAL → LOCK THE BACKUP TOO |

## Caption
That 🔒 in your WhatsApp chats is real: your phone keeps a private key that never leaves it, so the servers only ever carry scrambled gibberish. Not even WhatsApp can read it.
The catch: your chat backup on Google Drive or iCloud is only end-to-end encrypted if you switch it on (Settings > Chats > Chat backup).
Have you turned on encrypted backup yet? 👇
Follow @tech_with_pratyush for daily tech stories

#WhatsApp #Encryption #CyberSafety #HowItWorks #TechFacts

## Sources
- WhatsApp Help Center, "About end-to-end encryption": messages secured with the Signal protocol before they leave your device; not even WhatsApp can read them: https://faq.whatsapp.com/820124435853543
- Signal Protocol (Wikipedia, citing Open Whisper Systems / WhatsApp 2016 announcement): WhatsApp finished end-to-end encryption for all communication on 5 Apr 2016; key pairs and prekeys uploaded to the server: https://en.wikipedia.org/wiki/Signal_Protocol
- WhatsApp Help Center, "About end-to-end encrypted backup": you turn it on in Settings > Chats > Chat backup > End-to-end encrypted backup; protected by passkey, password or 64-digit key: https://faq.whatsapp.com/490592613091019
- Meta newsroom, Oct 2021, "End-to-End Encrypted Backups on WhatsApp" (optional feature): https://about.fb.com/news/2021/10/end-to-end-encrypted-backups-on-whatsapp/
- Wire blog, Jun 2025: chat backups in iCloud / Google Drive are end-to-end encrypted "only if you turn it on": https://wire.com/en/blog/whatsapp-end-to-end-encryption-risks

## Flags
- Simplified: the Signal protocol uses public-key key agreement to create per-message session keys (double ratchet), not a single "lock" snapped on each message. The lock/key picture is an analogy.
- Backups: Google Drive / iCloud backups are encrypted by those providers, but not end-to-end (WhatsApp/Google/Apple key-holding) unless E2E backup is on. The WhatsApp FAQ also mentions a newer "WhatsApp cloud storage" option; settings names can differ slightly by app version.
- End-to-end encryption does not hide metadata (who you talk to, when); not mentioned in the VO.
- Settings screen is a generic mock-up, not WhatsApp's real UI; no logos used.
