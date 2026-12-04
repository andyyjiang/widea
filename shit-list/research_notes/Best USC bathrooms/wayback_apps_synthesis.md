# Synthesis: Wayback recovery, Fizz and Yik Yak/Sidechat passes

Written 2026-12-04. Inputs: `wayback_thread_1.md` to `wayback_thread_8.md`, `fizz.md`, `yikyak.md`, and the report `shit-list/reports/Best USC bathrooms.md`. USC here means the University of Southern California (Los Angeles). Nothing below quotes a Reddit comment from an archive, because no archive content was read.

## 1. Did Wayback confirm or contradict the report's Reddit claims?

**Neither. No claim is confirmed and none is contradicted.** All eight recovery attempts failed to read any snapshot content. From this server, WebFetch refuses web.archive.org and archive.ph, and curl to both hosts was reset by the network proxy (all attempts 2026-12-04). So every Reddit quote and vote score in the report stays **single-retrieval and unverified**, and no evidence rating can be upgraded on archive grounds.

What the passes did establish is which threads have readable snapshots for someone with a normal browser (Wayback availability API, queried 2026-12-04):

| Thread (report use) | Snapshot(s) found | Note | Source note |
|---|---|---|---|
| 2019 "Best/worst places to poop on campus" (bi37ca) | www 20230611152330; old.reddit 20230611152333 | old.reddit capture is the best target | wayback_thread_1.md |
| 2022 "Best restroom to do number 2 on campus" (yioe58) | www 20251111025908; old.reddit 20221031210657 | old.reddit capture is from posting day, so it may lack the +77 Bovard comment | wayback_thread_2.md |
| 2024 "Best shitter on campus" (1fjyp5m) | www 20241205122228 and 20250407221744; no old.reddit | | wayback_thread_3.md |
| 2025 "best place to poop?" (1kagym3) | www 20250430064825 only | Taken about a day after posting, so it cannot cover later comments such as the 2025-05-02 SCI comment | wayback_thread_4.md |
| 2024 "Law school restroom" (1bnpcpy) | **None** (all URL variants empty) | RRI "always spotless", "Just go to Marshall" and Gould Law "always broken" cannot be archive-checked | wayback_thread_5.md |
| 2025 1juw19q (DMC "worst thing to happen to this planet") | **None** (availability API empty; CDX unreachable) | The DMC 2025 quote cannot be archive-checked | wayback_thread_6.md |
| 2022 "Best UPC spots to shit in private" (x7q622) | old.reddit 20220907014358; www 20221013083930 | Not cited in the report | wayback_thread_7.md |
| 2019 "Literal shit on the bathroom floor" (cv8g2h) | www 20230612060138 | Not cited in the report; incident location unknown | wayback_thread_8.md |

Snapshot URLs are in each `wayback_thread_*.md` file.

Implications for the report:
- The report's sentence that the four threads "were retrieved once through an archive and could not be re-read" stays true. It should now add that a second, Wayback-based attempt also failed, and that two cited threads (1bnpcpy, 1juw19q) have **no** Wayback snapshot at all.
- The 2025 thread's only snapshot predates some cited comments, so even a successful read could not confirm all 2025 quotes.
- Two r/USC threads not used in the report exist in the archive (x7q622, cv8g2h) and are the cheapest source of new picks once someone can open them.

## 2. New bathroom picks or warnings

**None from these passes.** No Wayback, Fizz or Yik Yak/Sidechat content named a USC bathroom. The only bathroom-relevant item is one the report already uses:

- Daily Trojan, January 29, 2024, "We need bathrooms in our dining halls" (Yeji Jong): "Students shouldn't have to leave the dining hall to be able to use the restroom." https://dailytrojan.com/?p=199035 (accessed 2026-12-04, per yikyak.md). This confirms the date and author of the dining-hall complaint already in the report's worst-list section. It does not mention Sidechat or Yik Yak.

## 3. Fizz and Yik Yak/Sidechat findings and limits

- **Fizz:** no public, indexed Fizz post about a USC bathroom, and **no public source confirms Fizz is active at USC** (fizz.md, searches 2026-12-04). Fizz says "Every account is .edu-verified" and "Fizz is available at 800+ colleges", while cautioning "Availability is not active-user reach" (https://fizz.social/, 2026-12-04). The brief's premise that Fizz is "very popular at USC" is unsupported.
- **Yik Yak / Sidechat:** no USC bathroom yak or Sidechat post found in indexed sources (yikyak.md). At USC the active anonymous app is **Sidechat**. Daily Trojan, March 6, 2023: "Nearly a year after its launch, Sidechat remains a hub for USC gossip and happenings around campus" (https://dailytrojan.com/?p=175796). Daily Trojan, October 20, 2025: "Sidechat — the digital tool that facilitates USC's never-ending gossip stream — is an anonymous online forum that restricts itself to university students." (https://dailytrojan.com/2025/10/20/uscs-gossip-machine-has-teeth/). Both accessed 2026-12-04; neither mentions bathrooms. Yik Yak and Sidechat share an owner (Northeastern Global News, 2026-05-26, https://news.northeastern.edu/2026/05/26/ceo-yik-yak-social-media/).
- **Limits:** all three apps are login-gated and not indexed, and TikTok/Instagram screenshots are not text-searchable from the web. Absence of evidence is not evidence of absence. The practical route is in-app: a @usc.edu Sidechat account searching "bathroom", "restroom", "poop", plus building names, or a "best bathroom on campus?" poll.

## Report changes this supports

1. Keep every evidence rating as is (no upgrades, no downgrades).
2. Reword the evidence-section caveat to record the failed Wayback re-check, the snapshot availability, and the two threads with no snapshot.
3. Add a short "Wayback, Fizz and Yik Yak" sources paragraph.
4. Add a date and author to the dining-hall citation.
5. No change to the SPOTS block or the ranked, hidden or worst lists: nothing new was found.
