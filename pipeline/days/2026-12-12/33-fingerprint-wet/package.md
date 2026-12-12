# Why your fingerprint sensor fails when your finger is wet

## 3 hook options
1. Your phone unlocks with one touch, but fails the moment your finger is wet. Why?
2. Your fingerprint sensor is not a camera. It's measuring electricity.
3. Your phone has never seen a photo of your fingerprint.

## Voiceover (Gemini 3.8 Flash TTS, Orus)
Your phone unlocks with one touch, but fails the moment your finger is wet. Why?
Because many fingerprint sensors aren't cameras at all. They measure tiny electric charges.
Your fingertip is covered in tiny ridges and valleys.
The sensor is a grid of thousands of tiny metal plates. Ridges touch them. Valleys leave a small air gap.
Each touch changes the charge a little, so the chip draws a map of your ridges.
Now add water. It fills the valleys, so ridges and valleys look the same. Map gone.
In-display sensors instead light up your finger and photograph it, or bounce sound off it.
Here's the twist. Your phone doesn't keep a picture of your fingerprint at all.
It saves only the key points, as math, locked in a secure chip that apps can't open.
Apple and Google both say this data never leaves your phone.
So dry your finger, and relax. Your phone remembers the pattern, not the picture.

## Scene table
| Time | VO | Visual | Animation | On-screen text |
|-|-|-|-|-|
| 0-5s | Hook | Host + phone: green "Unlocked" → water drops → red "Try again" | cross pops | WET FINGER = FAIL? |
| 5-10s | Not a camera | Camera icon crossed, electric bolt | pop | NOT A CAMERA / TINY ELECTRIC CHARGES |
| 10-13s | Ridges/valleys | Big fingertip with ridges drawing in | lines draw | ZOOM IN / RIDGES / VALLEYS |
| 13-19s | Grid of plates | Cross-section: skin ridges on a row of metal plates, air gaps | charge dots appear | INSIDE THE SENSOR / RIDGE = TOUCH / VALLEY = AIR GAP / METAL PLATES / THOUSANDS OF THEM |
| 19-24s | Map | Pixel grid fills in a fingerprint pattern | cells fill | CHARGE → MAP / A MAP OF YOUR RIDGES |
| 24-30s | Water | Blue water fills the valleys, map turns into blue noise | water rises | NOW ADD WATER / MAP GONE |
| 30-35s | In-display | Phone with glowing sensor spot, light then sound arcs | glow, ripples | IN-DISPLAY SENSORS / LIGHT + CAMERA / OR SOUND |
| 35-39s | Twist | Host + framed fingerprint photo crossed out | cross | THE TWIST / NO PHOTO STORED |
| 39-45s | Math | Key points on print → hex numbers → secure chip with lock | dots pop | SAVED AS MATH / KEY POINTS / SECURE CHIP / APPS CAN'T OPEN IT |
| 45-49s | Never leaves | Phone with chip, cloud crossed | pop | STAYS ON THE PHONE / APPLE • GOOGLE / NEVER LEAVES YOUR PHONE |
| 49-54s | Payoff | Host + fingerprint badge | zoom | DRY IT. RELAX. → PATTERN, NOT PICTURE |

## Caption
Most side and back fingerprint sensors aren't cameras: a grid of tiny plates measures where your ridges touch and where the valleys leave air gaps. Water fills the gaps, the map blurs, and your phone says "try again". 💧☝️
Twist: your phone doesn't store a photo of your fingerprint, only a math template locked in a secure chip.
Wet finger, dry finger, or face unlock: which do you use? 👇
Follow @tech_with_pratyush for daily tech stories

#Fingerprint #Smartphone #HowItWorks #PhoneTips #TechFacts

## Sources
- Review of fingerprint sensors (Micromachines 2023, PMC10305017): capacitive sensors read capacitance differences between ridges and valleys; optical under-display sensors use reflected light; ultrasonic sensors; ridge/valley dimensions: https://pmc.ncbi.nlm.nih.gov/articles/PMC10305017/
- PanicVault, "How fingerprint sensors work": capacitive sensors struggle with very wet or very dry fingers because moisture changes capacitance: https://www.panicvault.org/biometrics/fingerprint-sensors/
- Apple, "Touch ID & Privacy": Touch ID stores no images of your fingerprint, only a mathematical representation; data does not leave the device: https://www.apple.com/legal/privacy/data/en/touch-id/
- Apple Platform Security, "Biometric security": data never leaves the device, not sent to Apple or included in backups; Secure Enclave: https://support.apple.com/guide/security/sec067eb0c9e/web
- Android Open Source Project, "Biometrics": biometric data must be stored encrypted with a key known only to the Trusted Execution Environment and must not leave the secure hardware: https://source.android.com/docs/security/features/biometric

## Flags
- "Many fingerprint sensors aren't cameras": true of capacitive sensors (side, back, home-button). Many in-display sensors on mid-range phones ARE optical (a tiny camera), covered in the in-display scene.
- "Thousands of tiny plates": typical capacitive arrays are around 100x100 to 200x200 pixels; exact counts vary by sensor.
- Optical sensors also struggle with wet fingers, for different reasons (water changes how light reflects).
- "Apps can't open it" means apps only get a yes/no from the OS, never the template. Google's requirement is for Android devices that follow AOSP / CDD rules; we can't verify every manufacturer.
- Not about Aadhaar or bank biometric scanners, which work differently and are not covered.
