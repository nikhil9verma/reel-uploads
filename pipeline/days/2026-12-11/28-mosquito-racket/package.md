# How a 3-volt mosquito bat makes a 1000-volt spark

## 3 hook options
1. That mosquito bat runs on a tiny three volt battery. So where does that killer spark come from?
2. Your mosquito bat turns three volts into over a thousand. Here's how.
3. Why doesn't the mosquito bat kill you, when it kills mosquitoes in one tak?

## Voiceover (Gemini 3.8 Flash TTS, Orus)
That mosquito bat runs on a tiny three volt battery. So where does that killer spark come from?
Three volts can't even tickle a mosquito. You need over a thousand.
So the handle hides a tiny power plant. A circuit flicks the battery on and off, thousands of times a second.
A small transformer turns that flicker into a few hundred volts.
Then a ladder of diodes and capacitors stacks it past a thousand.
That charge waits on the net. Middle layer live, outer layers the other side.
A mosquito touches both layers, and tak! The spark goes right through it.
Here's the twist. Touch that net by mistake, and you just get a sharp sting.
Because the capacitor holds only a tiny charge, and the current is limited to a few milliamps.
And on many bats, the outer net keeps your finger away from the live layer.
So that tak isn't magic. It's a three volt battery pretending to be lightning.

## Scene table
| Time | VO | Visual | Animation | On-screen text |
|-|-|-|-|-|
| 0-6s | Hook | Host + orange bat, 3V cell | bat net glows, spark | 3 VOLT BATTERY → KILLER SPARK? |
| 6-10s | 3 V can't tickle | Battery vs mosquito | pop | 3 V vs MOSQUITO / NEED 1000+ V |
| 10-16s | Power plant, oscillator | Handle cut-away: cell + chip, square wave | wave scrolls | INSIDE THE HANDLE / ON-OFF, 1000s OF TIMES A SECOND |
| 16-20s | Transformer | Square wave → transformer → sine wave | counter 3 → 300 V | STEP 1: TRANSFORMER |
| 20-24s | Multiplier ladder | Diode-capacitor ladder builds rung by rung | counter → 1000+ V | STEP 2: STACK IT |
| 24-28s | Net layers | Three wires, middle red (live) | charge dots run | THE NET WAITS / MIDDLE: LIVE |
| 28-33s | Zap | Mosquito flies into gap | spark, shake, falls | BRIDGE THE GAP / TAK! |
| 33-37s | Twist | Host + finger on bat | small spark | THE TWIST → SAME 1000+ V? / OUCH, A STING / safety note |
| 37-43s | Why safe | Capacitor + mA meter | needle | WHY YOU SURVIVE / HIGH VOLTS, LOW KICK |
| 43-48s | Outer guard | Finger too big, mosquito fits | finger drops, cross | OUTER NET = GUARD |
| 48-54s | Payoff | Host + lightning bolts | bolts pop | 3 V PRETENDING TO BE LIGHTNING |

## Caption
Your mosquito bat turns a tiny 3 V battery into a 1000+ V spark: an oscillator flicks the battery on and off, a transformer steps it up, and a diode-capacitor ladder stacks it past a thousand volts. ⚡🦟
Why does it only sting you? Tiny stored charge, current limited to a few milliamps. (Still: don't test it, keep it away from kids.)
What's your mosquito bat high score? 👇
Follow @tech_with_pratyush for daily tech stories

#MosquitoBat #HowItWorks #Electronics #TechFacts #India

## Sources
- Handle has a battery-powered high-voltage generator (self-oscillating booster); 500-3,000 V between grids; capacitor discharges through the insect; safety limits: stored charge under 45 µC, continuous current usually under 5 mA; some designs keep fingers from bridging the electrodes: Wikipedia, Fly-killing device / Electric flyswatter https://en.wikipedia.org/wiki/Electric_flyswatter
- Stages: charger, oscillator, step-up transformer (~200 V), voltage multiplier; inner mesh live between outer meshes; insect completes the circuit: Electrical Technology https://www.electricaltechnology.org/2023/03/mosquito-killer-racket-bat-fly-swatter-racket-bug-zapper.html
- ~3 V battery, ~18 kHz oscillator, transformer to ~500 V, 3-diode ladder to ~1,500 V: Homemade Circuits https://www.homemade-circuits.com/mosquito-swatter-bat-circuit ; tripler from transformer secondary, about 1,000 V design target from a 3.9 V battery: IJLEMR (2016) http://ijlemr.com/papers/volume1-issue6/4.IJLEMR-11069.pdf ; teardown, transformer ~60x turns: https://steemit.com/steemstem/@proteus-h/teardown-explanation-of-an-electric-fly-swatter

## Flags
- Voltages vary by model (roughly 500-3,000 V); "past a thousand" is typical, not universal. The 300 V counter is illustrative of "a few hundred volts".
- "You just get a sharp sting" assumes a bat built to common safety limits; cheap bats may not meet them, and people with heart conditions/pacemakers or children should never touch one. On-screen note says don't try it.
- "Many bats" guard the live layer; not all designs do.
