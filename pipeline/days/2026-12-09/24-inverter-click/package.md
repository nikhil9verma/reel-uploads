# The inverter click: why your fan never stops in a power cut

## 3 hook options
1. The lights go out, you hear a click, and the fan never stops. What happened in that click?
2. In a power cut, your fan actually loses power. You just can't tell.
3. That box under your stairs works for 20 milliseconds you never notice.

## Voiceover (Gemini 3.8 Flash TTS, Orus)
The lights go out, you hear a click, and the fan never stops. What happened in that click?
That inverter box has waited all day for this moment.
While the power is on, it charges a twelve volt battery and watches the voltage.
The moment the voltage drops, a relay flips. That's the click you hear.
But a battery gives DC, steady, in one direction. Your fan needs AC, flipping back and forth fifty times a second.
So tiny switches flip the battery current thousands of times a second, and a transformer lifts twelve volts to two hundred and thirty.
Here's the twist. Your fan did lose power. For up to twenty milliseconds.
That's about one swing of the AC wave. The spinning blades carry on, so you never notice.
And if your fan hums on inverter? That's usually a cheap square wave inverter.
One click, twenty milliseconds, and your fan never knew the power was gone.

## Scene table
| Time | VO | Visual | Animation | On-screen text |
|-|-|-|-|-|
| 0-5s | Hook | Room dims, ceiling fan keeps spinning beside host, CLICK! | dim flash, pop | POWER CUT → BUT THE FAN NEVER STOPPED? |
| 5-8s | The box | Inverter box (READY) + 12V battery, hourglass | pop | WAITING ALL DAY |
| 8-13s | Charges + watches | MAINS socket → inverter (230V) → battery charging; eye icon | flowing dashes, battery fills | CHARGE + WATCH |
| 13-17s | Relay flips | Coil + switch arm flips MAINS → BATTERY | arm flips, shake | THE RELAY / VOLTAGE DROPS / CLICK! |
| 17-24s | DC vs AC | Flat orange DC line vs moving blue sine wave | fade in | DC vs AC / 50 TIMES A SECOND |
| 24-31s | Switches + transformer | Battery → blinking switch chips → transformer coils; 12V → 230V | blink, pop | THOUSANDS OF FLIPS A SECOND |
| 31-36s | Twist | Host surprised, red stopwatch 20 MS | pop | THE TWIST → THE FAN DID LOSE POWER |
| 36-41s | One swing | Sine wave with one cycle missing (red), spinning fan | fan spins | A BLINK? SHORTER. / ONE SWING = 20 MS / BLADES KEEP SPINNING |
| 41-45s | Hum | Smooth green sine vs red square wave | fade in | FAN HUMMING? / SQUARE WAVE = HUM |
| 45-50s | Payoff | Host wide gesture | zoom | ONE CLICK. 20 MILLISECONDS. → THE FAN NEVER KNEW |

## Caption
Power cut, a click, and the fan keeps spinning. In that click your inverter switches to battery, turns 12V DC into 230V AC, and your fan is without power for up to 20 milliseconds. You never notice. ⚡🌀
Does your inverter click or hum? Tag the friend whose fan hums 👇
Follow @tech_with_pratyush for daily tech stories

#Inverter #PowerCut #HowItWorks #Electricity #TechFacts

## Sources
- Transfer (changeover) time under 20 ms on home UPS/inverters: Luminous Zelio M 1200 product page https://www.luminousindia.com/home-inverters/zelio-m-1200 ; switching time explained (Genus) https://www.genusinnovation.com/?p=43581
- How inverters convert DC to AC by electronic switching and a transformer; square-wave output has high harmonic distortion: Wikipedia Power inverter https://en.wikipedia.org/wiki/Power_inverter
- Square wave makes ceiling fans hum, sine wave runs quietly: Luminous blog https://www.luminousindia.com/blogs/difference-between-sine-wave-and-square-wave-inverters
- India's grid frequency is 50 Hz (one cycle = 20 ms): CEA / Indian Electricity Grid Code, e.g. https://cercind.gov.in/

## Flags
- "Up to twenty milliseconds" is a typical spec (Luminous Zelio M: <20 ms); actual changeover varies by brand and mode (UPS mode is faster, ECO mode slower).
- "The click is the relay" is the usual cause in home inverters with a changeover relay; some units are relay-free or quieter.
- 12V battery is the common single-battery setup; larger systems use 24V or more.
