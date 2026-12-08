# The FASTag on your windscreen has no battery

## 3 hook options
1. The FASTag on your windscreen has no battery. So how does it pay your toll?
2. Your FASTag sticker has no battery, no SIM, no signal. It still pays your toll.
3. The toll boom opens before your bank even says yes.

## Voiceover (Gemini 3.8 Flash TTS, Orus; ElevenLabs had 178 credits)
The FASTag on your windscreen has no battery. So how does it pay your toll?
It's just a tiny chip and an antenna, printed on a sticker.
As your car rolls in, a reader above the lane fires radio waves at it.
Those waves carry just enough energy to wake the chip up.
But the chip can't really transmit. It flickers how much of the wave it bounces back, and its number rides home on that echo.
Here's the twist. The boom opens before any bank says yes.
The plaza just checks a list of blocked tags, updated every few minutes.
The money moves after you've left, through NPCI to your bank. Then the SMS arrives.
India has issued nearly twelve crore FASTags. About one crore toll payments happen every day.
Crossing a toll used to take twelve minutes. Now it's around forty seconds.
No battery, no signal. Just a bounced radio wave that pays your toll.

## Scene table
| Time | VO | Visual | Animation | On-screen text |
|-|-|-|-|-|
| 0-5s | Hook | Host points at an orange FASTag sticker; battery icon gets a red cross | pop-in, cross stamps | NO BATTERY → SO HOW DOES IT PAY? |
| 5-9s | Chip + antenna | Sticker zooms in: copper antenna loops + chip | slow zoom, labels pop | WHAT'S INSIDE / CHIP / ANTENNA |
| 9-13s | Reader fires waves | Car drives under a toll gantry, reader sends wave arcs down | car slides in, road dashes scroll | RADIO WAVES / READER |
| 13-16s | Waves wake chip | Dark bg, rings converge on the sticker, chip glows gold | rings shrink in, glow | IT WAKES UP / POWERED BY THE WAVE |
| 16-23s | Backscatter echo | Binary digits float up from the tag to the reader | digits rise | IT REFLECTS / ID RIDES ON THE ECHO |
| 23-27s | Twist | Host + toll boom lifting; bubble 'BANK: ...?' | boom swings up | THE TWIST |
| 27-31s | Block list | Clipboard of tag IDs marked BLOCKED, green scan bar | scan sweeps | THE BLOCK LIST / NOT ON LIST → BOOM OPENS |
| 31-37s | Money later | TOLL → NPCI → YOUR BANK boxes, ₹ flies, phone SMS | boxes pop in sequence | MONEY MOVES LATER |
| 37-42s | Scale | Counters 11.86 CR tags, 1.05 CR/day | count-up | INDIA SCALE |
| 42-46s | Before/now | Red stopwatch 12 MIN vs green 40 SEC | pop | BEFORE vs NOW |
| 46-52s | Payoff | Host wide gesture | zoom in | NO BATTERY. NO SIGNAL. → JUST AN ECHO THAT PAYS |

## Caption
Your FASTag has no battery and no signal. It wakes up on the toll's radio wave, answers with an echo, and the boom opens before your bank even replies. 🚗📡
Did you know this? Tag someone who always gets stuck at tolls 👇
Follow @tech_with_pratyush for daily tech stories

#FASTag #HowItWorks #RFID #IndiaTech #TechFacts

## Sources
- NETC FASTag is a passive RFID tag - NPCI product page: https://www.npci.org.in/what-we-do/netc-fastag/product-overview and NETC: https://www.netc.org.in/about-netc-fastag
- Backscatter: reader's EM wave powers the chip, tag reflects a modulated signal; UHF band - NETC Procedural Guidelines v2.1 (IHMCL): https://ihmcl.co.in/wp-content/uploads/2025/12/NETC_PG_V2.1.pdf ; explainer: https://pritas.in/interesting/other/how-it-works/fastag
- Lane controller checks the tag against an exception (blacklist / low balance) list refreshed about every 10 minutes; debit goes acquirer → NETC → issuer bank afterwards, then SMS - NETC ICD v2.5: https://ihmcl.co.in/wp-content/uploads/2021/07/ICD-2-5-Document.pdf ; NETC PG v1.7: https://ihmcl.co.in/wp-content/uploads/2020/12/NETC_PG_V1_7_August2020-1.pdf
- 11.86 crore FASTags issued till Dec 2025; ~105 lakh NH ETC transactions/day; crossing time 40 s vs 12.23 min manual - MoRTH replies in Rajya Sabha (4 Feb 2026): https://sansad.in/getFile/annex/270/AU578_wISdV3.pdf and Lok Sabha (29 Jan 2026): https://sansad.in/getFile/loksabhaquestions/annex/187/AU69_kOPuAs.pdf

## Flags
- 'About one crore payments a day' = 105 lakh NH fee-plaza ETC transactions/day (FY26 to Dec 2025); state toll plazas not included.
- 'Twelve minutes → forty seconds' is the government's impact-assessment average, not a measured time for every plaza.
- The boom normally opens after an offline list check; some plazas may also query live tag status (e.g. disputes over low balance).
