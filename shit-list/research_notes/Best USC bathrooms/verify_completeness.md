# Completeness critique and gap-fill: "Best USC bathrooms"

Research date: 2026-12-04. Scope: USC Los Angeles only (University Park Campus (UPC), Health Sciences Campus (HSC), and USC-owned venues next to UPC). This file reviews the four existing notes (`student_opinion.md`, `official_facilities.md`, `site_audit.md`, `niche_hidden.md`) and also reads the two later verify files (`verify_official_data.md`, `verify_student_claims.md`). None of those files were edited. The PullPush Reddit archive was not used.

Labels used below:
- **[CONFIRMED]**: read directly in the cited primary source.
- **[SNIPPET]**: only a search-engine summary was seen, so the wording is unverified.
- **[UNCONFIRMED]**: searched for and not found.
- **[SPECULATION]**: my own inference, not sourced.

---

## Part 1. What the existing notes are missing

### A. Coverage gaps by place

| Place | Status in existing notes | Gap |
|---|---|---|
| Ginsburg Hall (2024) | One Reddit mention; the access policy is noted | No restroom facts. Missing from the FMS layer. |
| Iovine & Young Hall (IYH) | FMS rooms 284/285 only | The opening year is **wrong** in `student_opinion.md` (it says 2021; see Part 2). No description. |
| Michelson Hall (MCB) | Lactation rooms; 2022 Reddit (+9) | No restroom facts. |
| Dr. Joseph Medicine Crow Center (DMC) | Treated as a new 2023 building | **Wrong**: DMC is the renamed VKC (see Part 2). |
| Kaprielian (KAP) | Listed among the "worst" (2019 comments) | Restrooms were **renovated in 2021–22** (Part 2), so the 2019 complaint is stale. |
| USC Hotel | One 2022 Reddit mention | No facts. |
| Coliseum | None | Its 2019 restroom upgrades are not mentioned. |
| Galen Center | FMS rooms only | Its 2023–24 refresh is not mentioned. |
| Uytengsu Aquatics | Listed as a gap | Access rules are now known (Part 2). |
| Lyon Center (PED) | 2024 closures; the 2026 ADA project appears only in the verify file | The latest end date is now known. |
| USC Village Fitness Center | All-gender locker room and shower area, from one search snippet | The LGBTQ+ page is now 404. A second source was found. |
| Norris Medical Library (HSC) | "Undocumented" | Access rules found. |
| HSC restroom projects | None | Three new 2022–24 projects found. |
| Wrigley Marine Science Center (Catalina) | None | **Out of scope**: not in Los Angeles. Not researched. |
| Kaufman, Bovard, VPD, ZHS, Heritage Hall | Student praise only | Still no description of finishes, fixtures or cleanliness. This needs on-site checks. |

### B. Gaps by theme

1. **Fixtures and finishes.** No note documents a bidet, TOTO toilet, Washlet, Dyson dryer, tile or any view for any USC restroom. Still **[UNCONFIRMED]** after this pass (Part 2).
2. **Access control.** Since Nov 2024, campus is fully fenced, and many "best" restrooms sit behind ID-card doors (Ginsburg upper floors, Village residential lobbies, Rec Sports, Norris Medical Library). A guide needs an "access" field for each entry. The existing notes mention this only in passing.
3. **Time of day and hours.** There are student hints (for example "after 10 a.m. before noon" at Taper, and the PE basement "after sunset"), but no building hours are compiled.
4. **Accessibility (ADA).** There is no room-level data. A Daily Trojan piece from Oct 2025 confirms that historic buildings may legally have only one accessible toilet (Part 2).
5. **Menstrual products and amenities.** These were not covered. In 2025 USG pushed to upgrade the products in TCC restrooms (Part 2).
6. **Freshness of the data.** The FMS all-gender data was last edited in Sep 2023, so buildings and projects after that date are missing. Part 2 lists all FPM construction-report restroom projects from 2022 to Mar 2026.
7. **Off-campus USC venues.** The Coliseum, Galen, USC Hotel and the HSC hospitals need a separate "venue/visitor" category, because their access differs from academic buildings.

---

## Part 2. Gap-fill research

### 2.1 Restroom projects in USC FPM construction reports, 2022 to March 2026

Method: I listed every construction-report PDF through the FPM WordPress media API ([media endpoint](https://fpm.usc.edu/wp-json/wp/v2/media?search=ConstructionUPCReport&per_page=100)), downloaded the 2022–2026 UPC and HSC reports (194 PDFs), and searched them for restroom, bathroom, toilet, locker and shower. The latest report available was dated 2026-03-02. **[CONFIRMED]** for every row.

| Campus | Bldg | Project (verbatim) | Dates | Source |
|---|---|---|---|---|
| UPC | KAP (Kaprielian) | "Restroom Renovations" | 12/16/2021 to 6/15/2022 (end date slipped from 3/8/2022) | [2022-01-20 UPC report](https://fpm.usc.edu/wp-content/uploads/2022/01/2022-01-20_ConstructionUPCReport.pdf); [2022-07-20 UPC report](https://fpm.usc.edu/wp-content/uploads/2022/07/2022-07-20_ConstructionUPCReport.pdf) |
| UPC | LAW (Gould) | "108 & 111 Restroom Door Modifications" | 5/16/2022 to 7/29/2022 | [2022-07-20 UPC report](https://fpm.usc.edu/wp-content/uploads/2022/07/2022-07-20_ConstructionUPCReport.pdf) |
| UPC | EVK, HRH, COL, URH (residence halls) | "Bathroom & Laundry Renovations" (2022); "Bathroom Renovations & Security Screens" (2023) | 7/1–8/12/2022; 5/15–7/28/2023 | [2022-07-20 UPC report](https://fpm.usc.edu/wp-content/uploads/2022/07/2022-07-20_ConstructionUPCReport.pdf); 2023 summer reports in the same series |
| UPC | CEN (code not resolved) | "Kitchens (26) and Bathrooms (37) Casework Replacements" | 10/12/2023 to 5/17/2024 | [2024-05-13 UPC report](https://fpm.usc.edu/wp-content/uploads/2024/05/2024-05-13_ConstructionUPCReport.pdf) |
| UPC | JKP (Popovich) | "309, 311, 321 All Gender Restrooms" | 05/2024 to 09/19/2024 | [2024-08-27 UPC report](https://fpm.usc.edu/wp-content/uploads/2024/08/2024-08-27_ConstructionUPCReport.pdf), now confirmed directly (earlier notes cited only a search summary) |
| UPC | PED (Lyon Center) | "120, 114C Swimming Pool and Restroom Area ADA" | Started 02/13/2025. End date moved 04/30/2025, then 02/20/2026, then 05/01/2026, then **06/01/2026** | [2025-03-11 UPC report](https://fpm.usc.edu/wp-content/uploads/2025/03/2025-03-11_ConstructionUPCReport.pdf); [2026-03-02 UPC report](https://fpm.usc.edu/wp-content/uploads/2026/03/2026-03-02_ConstructionUPCReport.pdf) |
| HSC | UNH (Keck Hospital) | "1002, 1004, Lobby, Restroom Refresh" | 4/2022 to 1/12/2023 | [2023-01-09 HSC report](https://fpm.usc.edu/wp-content/uploads/2023/01/2023-01-09_ConstructionHSCReport.pdf) |
| HSC | PSC | "522 Convert Labs to BSL-2 Labs & 102 All Gender Toilet Room" | 8/11/2023 to 1/19/2024 | [2024-01-09 HSC report](https://fpm.usc.edu/wp-content/uploads/2024/01/2024-01-09_ConstructionHSCReport.pdf) |
| HSC | SSB (Soto Street Building) | "Gender Neutral Restroom" | 9/11/2023 to 1/29/2024 | [2024-01-23 HSC report](https://fpm.usc.edu/wp-content/uploads/2024/01/2024-01-23_ConstructionHSCReport.pdf) |

What this means:
- The JKP 309/311/321, PSC 102 and SSB projects finished **after** the FMS layer's last edit (2023-09-19). They are probably missing from the official all-gender map, so they are new all-gender locations to add. **[SPECULATION]**: the exact room number of the SSB restroom is not given.
- **KAP**: the 2019 "worst" description ("dated tiles... stench... single ply") predates a 2021–22 restroom renovation. Mark it outdated. Whether the renovation fixed the problem is **[UNCONFIRMED]**.
- **Lyon Center**: in the Mar 2026 report, the pool and restroom ADA work was still open, with an end date of 06/01/2026. Whether it finished is **[UNCONFIRMED]**, because no later reports are published.
- No 2022–2026 project mentions VKC/DMC, Taper, Leavey, Doheny, SCA, Ginsburg or Village restrooms.

### 2.2 DMC is the renamed VKC, which strengthens the "worst" pick

- **[CONFIRMED]**: the Dr. Joseph Medicine Crow Center for International and Public Affairs is the former **Von KleinSmid Center (VKC)**. It was renamed and dedicated in April 2022 after protests over the old name ([Daily Trojan, 2022-04-12](https://dailytrojan.com/2022/04/12/joseph-medicine-crow-dedicated/)).
- What this corrects:
  - `verify_student_claims.md` calls DMC a building that opened in fall 2023. It did not; it is the 1960s VKC tower under a new name.
  - The 2019 "VKC bathrooms are terrible" (+41) comment and the 2025 "DMC restrooms are the worst thing to happen to this planet" comment are about **the same building**, six years apart. That makes DMC/VKC the best-supported "worst" pick across years. The Reddit comments themselves are as cited in `student_opinion.md`.
- No restroom renovation project for DMC appears in the 2022–2026 FPM reports (2.1).

### 2.3 Iovine & Young Hall (IYH)

- **[CONFIRMED]**: it was dedicated **Oct 2, 2019**, and is a "40,000-square-foot facility" ([USC Today, 2019-10-02](https://today.usc.edu/?p=27795)). `student_opinion.md` gives "2021", which is **refuted**.
- **[SNIPPET]**: three stories, red-brick Collegiate Gothic exterior, loft-like maker interior, with a grand stair ([world-architects](https://www.world-architects.com/fr/architecture-news/reviews/iovine-and-young-hall); [Architect](https://www.architectmagazine.com/project-gallery/iovine-and-young-hall)).
- Its restrooms: the FMS all-gender rooms 284/285 are already noted. I found no description and no student comment. **[UNCONFIRMED]**
- **[SPECULATION]**: a 3-story, program-only building with a small cohort could well be a low-traffic pick. Access may be card-controlled, which is unverified.

### 2.4 Ginsburg Hall (opened 2024)

- **[CONFIRMED]**: the brochure's facility features list "Rainwater management" and "Light and water efficiency" ([Ginsburg Hall brochure PDF](https://viterbischool.usc.edu/wp-content/uploads/2024/04/Ginsburg-Hall-Brochure.pdf); text extracted with pdftotext). It says nothing about restrooms. The building is 7 stories and USC's first LEED Platinum building ([Viterbi page](https://viterbischool.usc.edu/ginsburghall/)).
- **[CONFIRMED]**: as of Feb 2025, parts of the building were restricted to CS majors. The university statement said the first floor and lower level are open to all students from 8 a.m. to 7 p.m., and students reported being questioned about their major ([Daily Trojan, 2025-02-24](https://dailytrojan.com/2025/02/24/viterbis-ginsburg-hall-access-policy-debated/)). I found no 2026 update.
- **[UNCONFIRMED]**: all-gender restrooms, low-flow or "smart" fixtures, and any restroom features. No Reddit snippet about Ginsburg bathrooms surfaced in search.
- **[SPECULATION]**: LEED "water efficiency" usually means low-flow fixtures. A guide should only list the restroom on floor 1 or LL as publicly reachable.

### 2.5 Michelson Hall (MCB)

- **[SNIPPET]**: glass-walled labs, and central spaces with a kitchen/pantry ([HOK 2017](https://www.hok.com/news/2017-11/uscs-michelson-hall-opens-in-los-angeles-as-a-new-center-for-convergent-bioscience/); [USC Today](https://today.usc.edu/?p=34206)). I found no restroom description. **[UNCONFIRMED]**
- Correction already made elsewhere: "MRF" in Reddit comments is the Social Work building, not Michelson (`verify_student_claims.md`).

### 2.6 USC Hotel (3540 S. Figueroa St.)

- **[CONFIRMED]**: the hotel opened in 1974 as a Hilton, has been owned by USC since 2000, and has been run by USC Auxiliary Services since 2010. It was renamed from Radisson to USC Hotel in Jan 2019 ([USC Today, 2019-01-11](https://today.usc.edu/?p=26098)).
- **[SNIPPET]**: a five-year renovation finished in March 2015, covering all 240 guest rooms and bathrooms and "the two main lobbies" (auxiliary-services page; [aux.usc.edu/?p=374](https://aux.usc.edu/?p=374) returned 404 when fetched).
- **[SNIPPET]**: the booking-site cleanliness score is 8.8 ([Priceline](https://www.priceline.com/hotel-deals/en-us/P3000001947/H41757/usc-hotel.ssp)). No review describes the lobby restroom.
- It is the only "best" candidate that sits **outside the campus fence**, so it can be used without ID. **[SPECULATION]**: whether non-guests may use the lobby restroom is unverified. The only student comment is a 2022 Reddit "high standards" mention (`student_opinion.md`).

### 2.7 LA Memorial Coliseum (USC-managed)

- **[CONFIRMED]**: an Aug 15, 2019 article says "Renovations to the stadium's restrooms are in the works" ([USC Today](https://today.usc.edu/?p=27449)).
- **[SNIPPET]**: a USC Athletics release says ground-level restrooms were "upgraded with new fixtures, lighting and paint" ([usctrojans.com, 2019-08-15](https://usctrojans.com/news/2019/8/15/usc-trojans-football-renovation-united-airlines-field-los-angeles-memorial-coliseum)). I found no restroom news after 2019.
- It is open only on event days, so it fits a novelty or "game day" category rather than daily use.

### 2.8 Galen Center

- **[CONFIRMED]**: the Feb 2024 refresh added new concourse lighting, graphics and signage, the 3400 Lounge, a revamped Founders Club and a patio with fire pits. **There is no mention of restrooms** ([USC Today, 2024-02-12](https://today.usc.edu/?p=47922)).
- **[SNIPPET]**: FPM lists "Galen Event Center Refresh Phase 1/2" with no restroom scope ([2024-07-23 report](https://fpm.usc.edu/wp-content/uploads/2024/07/2024-07-23_ConstructionUPCReport.pdf)). I found no restroom line for GEC in my report search (2.1).
- The FMS all-gender rooms are 194, 285, 290, 291A and 381 (`verify_official_data.md`).

### 2.9 Uytengsu Aquatics Center and Lyon Center locker rooms

- **[CONFIRMED]**: the pool was donated in the 1980s "with the stipulation it would be open to the public. Now, the pool is only open to USC affiliates." The same article says campus has been fully fenced since a McClintock gate was added on Nov 21, 2024 ([Daily Trojan, 2024-12-05](https://dailytrojan.com/2024/12/05/usc-fully-enclosed-by-permanent-fencing/)).
- **[SNIPPET]**: Rec Sports says access is limited to enrolled students, faculty, staff and guest members, and an active gym membership is required for all swimmers ([Rec Sports forms/policies](https://recsports.usc.edu/about/forms-policies)). The Rec Sports site returned 504/403 errors when I tried to fetch it on 2026-12-04.
- **[CONFIRMED]** (from the existing notes): in Apr 2024, the Lyon upstairs restrooms, the pool-deck restrooms and the Village Fitness Center showers were the fallbacks during the closure of the Lyon women's locker room ([Rec Sports notice](https://recsports.usc.edu/announcements/lyon-center-womens-locker-room-closure-4-4)).
- **Not a restroom item, but relevant to the Lyon entry**: in Apr 2026 a student group began a trial "inclusive workout space" in the Lyon Center Robinson Room. A university spokesperson said "Men are not being barred" ([Daily Trojan, 2026-04-07](https://dailytrojan.com/2026/04/07/lyon-gym/); [Fox News, print](https://noticias.foxnews.com/media/california-university-says-men-arent-excluded-from-inclusive-gym-hours-aimed-women-non-binary-students.print), [SNIPPET]). Claims that this extends to the Village Fitness Center come from a low-quality site ([political.org](https://political.org/2026/04/08/usc-implements-gender-specific-gym-hours-restricting-male-access-to-certain-facilities/)) and are **[UNCONFIRMED]**.

### 2.10 USC Village Fitness Center all-gender facilities

- **[CONFIRMED]**: a second source, a Trojans360 guest post by two class-of-2024 students (the year of the post is not shown), says of the Village Fitness Center: "it has a gender-neutral restroom and shower area, if needed" ([Trojans360](https://www.trojans360.com/trojans360posts/everything-you-need-to-know-about-uscs-gyms)).
- **[CONFIRMED]**: the LGBTQ+ Center page says the "USC Village Recreational Center has a single-occupant locker room" ([lgbtqplus.usc.edu/?p=1431](https://lgbtqplus.usc.edu/?p=1431), still live, updated 09.15.2022).
- The LGBTQ+ athletics page that the existing notes cite ([?p=1434](https://lgbtqplus.usc.edu/?p=1434); also [/transusc/athletics-rec-sports/](https://lgbtqplus.usc.edu/services-and-resources/transusc/athletics-rec-sports/)) now returns **404** (checked 2026-12-04). Its wording survives only as a search snippet.
- **[UNCONFIRMED]**: a current Rec Sports page describing these facilities (that site returned 403/504).

### 2.11 Norris Medical Library (HSC)

- **[CONFIRMED]**: "Norris Library is open for quiet study space by reservation only," for "Members of the USC community who have USC net ID credentials," who must show a USC Card on arrival ([USC Libraries FAQ](https://libraries.usc.edu/node/97591)). The FAQ has no date and references summer 2021 plans, so it may be stale.
- **[SNIPPET]**: the address is 2003 Zonal Ave., and the posted hours are 8 a.m. to 8 p.m. with Saturday closed ([NML location page](https://libraries.usc.edu/locations/norris-medical-library)).
- I found no restroom information, and NML is not in the FMS layer. **[UNCONFIRMED]**
- **[SPECULATION]**: if reservation-only access still applies, it is a strong low-traffic candidate, but only for USC affiliates.

### 2.12 Bidets, TOTO and Washlets at USC

- A web search for USC with bidet, TOTO or Washlet returned only TOTO marketing pages ([TOTO Washlet](https://totousa.com/washlet)). A search of the Daily Trojan WordPress API for "toilet" (2024-06 onward) returned no fixture stories ([DT API query](https://dailytrojan.com/wp-json/wp/v2/posts?search=toilet&after=2024-06-01T00:00:00)). **[UNCONFIRMED]**: there is no evidence of any bidet at USC. The existing notes agree (`student_opinion.md` Gaps).

### 2.13 Daily Trojan restroom-related items, 2025–2026

Method: I searched the Daily Trojan WordPress REST API for restroom, bathroom, toilet, all-gender and gender-neutral, from 2024-06 onward. Annenberg Media has no public WordPress API, and web search surfaced no 2025–26 Annenberg Media restroom stories (**[UNCONFIRMED]**).

- **2025-11-19/20**: a false bomb threat named "the fourth floor's gender neutral bathroom" in the Wilson Student Union ([DT, 2025-11-19](https://dailytrojan.com/2025/11/19/bomb-threat-to-student-union-was-false/); [DT, 2025-11-20](https://dailytrojan.com/2025/11/20/lgbtq-student-center-received-false-bomb-threat/)). **[CONFIRMED]** This settles the 2017 "2nd floor" versus 2022 "4th floor" conflict in `official_facilities.md`: the multi-stall all-gender restroom is on the **4th floor** (FMS 438A).
- **2025-10-02**, "The cost of architectural excellence on campus": under the ADA's provisions for historic buildings, these need "at least one accessible toilet." Renovations include "installing grab bars in toilet stalls." The Student Union (1928) had "restroom remodeling" during an accessibility plan "several years ago." A student quote says some old buildings lack "an accessible bathroom" ([DT](https://dailytrojan.com/2025/10/02/the-cost-of-architectural-excellence-on-campus/)). **[CONFIRMED]**
- **2025-03-26**: a USG senator presented a plan to upgrade the menstrual products in the **Tutor Campus Center bathrooms** (brand, and plastic versus cardboard applicators) ([DT](https://dailytrojan.com/2025/03/26/usg-talks-campus-access-updating-menstrual-items/)). **[CONFIRMED]** Whether it was carried out is **[UNCONFIRMED]**.
- **2025-11-18**: a feature suggests students map "your favorite lookout points, study spots and bathrooms" and recommends the SCA complex as "a veritable amusement park." It is not a restroom review ([DT](https://dailytrojan.com/2025/11/18/alone-and-bored-here-are-four-free-things-to-do-without-leaving-campus/)). **[CONFIRMED]**
- **2025-12-04**: the 2017–18 renovation of the demolished performance café was "meant to... install bathrooms" ([DT](https://dailytrojan.com/2025/12/04/it-wasnt-the-same-trojans-reflect-on-the-loss-of-uscs-performance-cafe/)). This is historical only.
- I found **no** 2025–2026 Daily Trojan story on restroom closures, a bathroom ranking, or an expansion of all-gender restrooms.

---

## Part 3. Summary of verdicts

**Confirmed or added**
- 2022–2026 FPM restroom projects: KAP renovation (2021–22), new all-gender restrooms in JKP 309/311/321 (2024), PSC 102 all-gender (2024, HSC), SSB gender-neutral restroom (2024, HSC), Keck lobby restroom refresh (2022–23), Gould door modifications (2022), residence-hall bathroom renovations (2022–23), and the Lyon pool and restroom ADA project (ends 06/01/2026 at the latest).
- STU multi-stall all-gender restroom is on the 4th floor (DT 2025).
- Village Fitness Center gender-neutral restroom and shower area (second source, Trojans360).
- Uytengsu is open only to affiliates, and campus has been fully fenced since Nov 2024.
- Norris Medical Library is reservation-only for USC net-ID holders (may be stale).
- USC Hotel: owned by USC since 2000; lobbies and bathrooms renovated by 2015 (from a snippet).
- Coliseum ground-level restrooms were upgraded around 2019.
- Galen's 2024 refresh did not mention restrooms.

**Refuted or corrected**
- IYH opened in 2019, not 2021 (`student_opinion.md`).
- DMC is the renamed VKC, not a 2023 building (`verify_student_claims.md`). The VKC (2019) and DMC (2025) "worst" comments therefore concern the same building.
- The KAP "worst" comment (2019) predates the 2021–22 restroom renovation, so it is stale.
- The LGBTQ+ athletics page cited for the Village facilities is now 404.

**Still unconfirmed**
- Any bidet or TOTO fixture at USC.
- Restroom features at Ginsburg, Michelson, IYH, Galen and NML.
- USC Hotel lobby restroom access for non-guests.
- Whether the Lyon ADA project finished.
- Annenberg Media coverage in 2025–26.
- The "CEN" building code.
- Wrigley/Catalina was excluded as outside Los Angeles.
