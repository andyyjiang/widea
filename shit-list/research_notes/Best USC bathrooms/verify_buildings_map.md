# Verification of building facts and map positions, plus SVG coordinates

Research date: 2026-12-04. Scope: USC University Park Campus (Los Angeles) only. This pass checks the building and map claims in `site_audit.md` and computes map coordinates for the 600x380 SVG used by `B` in `shit-list/index.html`. Neither `index.html` nor any existing notes file was edited. No PullPush or direct Reddit data was used.

Labels used below:
- **CONFIRMED**: a cited source states it.
- **REFUTED**: a cited source contradicts it.
- **REFINED**: partly right, with a correction.
- **UNCONFIRMED**: no source was found.

## 1. Fact checks of site_audit.md

### SGM (Seeley G. Mudd Building)
- **Location: CONFIRMED.** OSM places it at 3620 Downey Way / McClintock Ave, centroid 34.02147, -118.28898. That is on the west side of campus, not the east side where the current map draws it ([Nominatim search](https://nominatim.openstreetmap.org/search?q=Seeley+G.+Mudd+Building,+Los+Angeles&format=json), OSM [way 406923936](https://www.openstreetmap.org/way/406923936)).
- **What it houses: CONFIRMED that it is a chemistry building.** USC Dornsife Chemistry lists SGM first among its nine buildings, "housing our main office" ([Dornsife Chemistry: Visit us](https://dornsife.usc.edu/chemistry/about/visit-us/)). Earth Sciences is in Zumberge Hall (ZHS), 3651 Trousdale Pkwy, not SGM ([Dornsife Earth Sciences contact](https://dornsife.usc.edu/earth/contact/)). site_audit guessed "Earth Sciences/chem labs". The chemistry part is right and the Earth Sciences part is **REFUTED**.
- **Is "Built by engineers. Functional, unloved." fair? Misleading.** SGM is a Dornsife (College) chemistry building, not a Viterbi engineering building. Grouping it as "SGM / Viterbi" is wrong, although it does sit among the Viterbi buildings on McClintock. As a joke, "built by chemists" or "smells faintly of fume hood" would be more accurate.
- **Namesake: UNCONFIRMED.** A search-result summary says the building is named for Seeley Greenleaf Mudd, a former dean of the USC School of Medicine ([Trojans360 Mudd Hall history](https://www.trojans360.com/trojans360posts/history-and-hidden-stories-of-usc-a-glimpse-into-the-history-of-mudd-hall), search snippet only). Construction year and story count were not found.

### RTH (Ronald Tutor Hall) is a separate building on McClintock
- **CONFIRMED.** OSM has RTH at 3710 McClintock Avenue, centroid 34.02008, -118.28985 ([OSM way 406923927](https://www.openstreetmap.org/way/406923927); [Nominatim](https://nominatim.openstreetmap.org/search?q=Ronald%20Tutor%20Hall&format=json)). It is a Viterbi building ([AC Martin](https://www.acmartin.com/portfolio/ronald-tutor-hall-usc)).
- **REFINED.** site_audit put SGM and RTH about 110 m apart. Computed from the two OSM centroids, the distance is about **175 m** (RTH is roughly 155 m south and 80 m west of SGM). The difference does not matter for a schematic map.
- The Viterbi 2005 news page that site_audit cites for "six stories" returned HTTP 401 on this pass, so that figure was not re-checked. AC Martin's "five stories" also comes from site_audit and was not re-fetched. Either way, a 4th floor exists.

### JKP = Popovich Hall, 1999, and the basement question
- **CONFIRMED.** The USC calendar lists "Popovich Hall (JKP)" at 611 Exposition Blvd, opened in 1999 as the home of Marshall's graduate programs ([USC calendar: Popovich Hall JKP](https://calendar.usc.edu/popovich_hall_jkp)). OSM: [way 406923922](https://www.openstreetmap.org/way/406923922), 34.01881, -118.28295.
- **Basement: UNCONFIRMED.** Searches for JKP basement, lower-level or B-prefixed rooms found nothing. Marshall's room-reservation page lists JKP rooms, such as JKP 300, but gives no floor plan ([Marshall room reservations](https://clubs.marshall.usc.edu/soor/reservations-at-marshall-(2023-2024)/)). The FMS all-gender restroom data has no JKP rows ([verify_official_data.md](./verify_official_data.md)). Treat entry j2 "Basement" as unverified until someone walks the building.

### Fertitta Hall (JFF): opening date and stories
- **Opening date and stories: CONFIRMED.** The ribbon-cutting was Sept. 7, 2016, for a "five-story, 104,000-square-foot building" "anchoring the southeast corner" of campus ([USC Today](https://today.usc.edu/?p=38945)).
- **Square footage: REFINED.** site_audit gives 102,000 sq ft from the president's fact sheet ([Fertitta Hall fact sheet PDF](https://presidentemeritus.usc.edu/files/2016/09/Fertitta-Hall.pdf), not re-fetched). USC Today says 104,000. The two USC sources disagree, so use "~100,000 sq ft".
- **Marble: UNCONFIRMED.** USC Today names no materials, so the "Marble everywhere" quirk is unverified.
- **Address: REFINED.** OSM gives the address as 610 Childs Way ([OSM way 430431424](https://www.openstreetmap.org/way/430431424)).

### Wallis Annenberg Hall (ANN) vs the Annenberg School for Communication building (ASC)
- **ANN: CONFIRMED.** It opened Oct. 1, 2014, with five floors, a four-story atrium and 88,000 sq ft. It sits "on the west side of Pertusati Bookstore, in the center of" campus and "supplements" the school's "flagship building on Watt Way". The ground floor is a Greek-assembly-style forum with a 30-foot media wall ([USC Today](https://today.usc.edu/usc-annenberg-unveils-wallis-annenberg-hall/)).
- **The two are separate buildings.** OSM puts ANN at 3630 Watt Way (34.02080, -118.28705) and ASC at 3502 Watt Way (34.02199, -118.28612), about 160 m apart, with ASC to the north-east ([OSM way 406923961](https://www.openstreetmap.org/way/406923961), [OSM way 406923882](https://www.openstreetmap.org/way/406923882)). The site's "Annenberg" box should be labeled "Wallis Annenberg Hall (ANN)". Student opinion also refers to it as ANN ([student_opinion.md](./student_opinion.md)).

### TCC (Ronald Tutor Campus Center) floors
- **Upper floors: CONFIRMED.** A 2010 USC release says the 3rd and 4th floors hold alumni offices, student organizations and the Volunteer Center. It also says the ballroom is on the **lower level** ([USC news release](https://today.usc.edu/?p=6183)).
- **Food court: CONFIRMED** on the plaza level, with national concepts such as Panda Express and CPK at opening ([FoodService Director](https://www.foodservicedirector.com/operations/concepts-galore-uscs-new-campus-center); per search summary).
- Event Services places The Forum on the 4th floor and the Franklin Suites on the 3rd ([Trojan Event Services: TCC](https://trojanevents.usc.edu/tcc/); per search summary).
- **Story count: REFINED.** USC says five stories. The contractor says six levels, two below grade and four above ([Tutor Perini](https://www.tutorperini.com/projects/education/usc-ronald-tutor-campus-center), via site_audit). Practical reading: four floors above ground plus a lower or ballroom level. Students call the ballroom level the "RTCC basement" ([student_opinion.md](./student_opinion.md)).
- **Site entries:** t1 ("by the food court", floor 1) and t2 (4th floor) are both consistent with these sources.

### Leavey Library floor names and quiet floors
- **CONFIRMED.** USC Today: "Leavey's lower level has a livelier atmosphere" and "open conversation isn't frowned upon". The quieter areas are "second- and third-floor spaces and the Weingart Reading Room on the first floor" ([USC Today: 5 things about Leavey](https://today.usc.edu/5-things-you-need-to-know-about-leavey-library/)).
- **Entry lv1 "B1 silent floor": REFUTED** (the label should be "LL", and the lower level is the loud floor).
- **REFINED.** USC Libraries' spaces page puts the "Information Commons" group-study rooms (13 rooms for 4 to 6 people and 2 for up to 14) on the **2nd floor**. It describes the individual study pods on floors 2 and 3 (210A-C, 310A-C) as "quiet, private spaces". It puts the Weingart Reading Room on the 1st floor ([USC Libraries: Leavey spaces](https://libraries.usc.edu/locations/leavey-library/leavey-library-spaces)). Separately, USC names a room "Ahmanson Information Commons, LVL Lower Level" ([USC Libraries room page](https://libraries.usc.edu:443/locations/leavey-library/rooms/ahmanson-information-commons-lvl-lower-level), from site_audit). So "Information Commons" covers both the lower-level Ahmanson IC and the 2nd-floor group rooms.
- **Safe wording:** "Lower Level = loud and collaborative; 2nd and 3rd floors and the 1st-floor Weingart Reading Room = quieter." The Shoah Foundation on the "fourth floor" comes from site_audit and was not re-checked.

### Doheny Memorial Library: style and reading rooms
- **Style: CONFIRMED as Italian Romanesque.** USC Libraries describes it as "beautiful Italian Romanesque architecture" ([USC Libraries: Doheny history](https://libraries.usc.edu/locations/doheny-memorial-library/doheny-memorial-library-history)). Wikipedia notes the rounded arches of Northern Italian Romanesque ([Wikipedia: Doheny Library](https://en.wikipedia.org/wiki/Doheny_Library)). Cram is best known for Gothic work, which explains the confusion.
- **Entry d1 quirk "Gothic architecture": REFUTED.** Suggested replacement: "Romanesque arches, modern plumbing."
- **Floors: CONFIRMED.** Doheny is a "four-story structure" with "nine levels of stacks" ([USC Libraries history](https://libraries.usc.edu/locations/doheny-memorial-library/doheny-memorial-library-history)).
- **Reading rooms: REFINED.** The LA Times Reference Room is on the **first floor, southeast wing**, and is "the busiest study room in the building". The **Feuchtwanger Memorial Library is on the second floor** and is "the main rare materials reading area" (same source). site_audit marked d2 ("2nd floor, by the reading room") as **Wrong**. It is better rated **Misleading but defensible**: a reading room does exist on floor 2 (Feuchtwanger), but the famous reading rooms (LA Times Reference Room, Treasure Room, Periodicals) are on floor 1. Suggested wording: "2nd floor, by the Feuchtwanger rare-books reading room".
- **Basement:** students repeatedly name the Doheny basement restrooms ([student_opinion.md](./student_opinion.md)). This is opinion, not an official source.

### SCA edit bays
- **CONFIRMED: lower level.** "The Marcia Lucas Post Production Center on the lower level of the SCA Complex" and the Avid editing labs are both on the lower level ([SCA post-production facilities](https://cinema.usc.edu/facilities/post_production.cfm)). No room numbers are given.
- **Entry c2 "3rd floor, by the edit bays": REFUTED.** Use either "Lower level, by the edit bays" or "3rd floor, by the screening rooms". The 3rd-floor screening rooms come from site_audit's [SCA 2009 news](https://cinema.usc.edu/news/article.cfm?id=9765) and were not re-fetched.

### USC Village dining ("food hall")
- **CONFIRMED: there is no "food hall".** The venue is the **USC Village Dining Hall**, an all-you-care-to-eat residential dining hall ([USC Hospitality: residential dining](https://hospitality.usc.edu/location_type/residential-dining)). It is on the ground floor of the Thomas and Dorothy Leavey Foundation Honors Hall, with about 300 seats in the main room plus private dining areas and a patio (search summaries of [Archello](https://archello.com/project/usc-village-dining-hall) and [Architect magazine](https://www.architectmagazine.com/project-gallery/usc-village-dining-hall?fullDesc=1)). The Village also has separate retail restaurants such as Trader Joe's, Cava and Sweetgreen ([USC Admission blog](https://www.admissionblog.usc.edu/p/where-to-eat-on-and-near-campus), per search summary). The Village Dining Hall is the only Village location that takes meal swipes ([USC Hospitality FAQ](https://hospitality.usc.edu/?p=131), per search summary).
- **Entry v2:** rename it "Village Dining Hall restrooms". OSM maps the dining hall as "Honors Dining Hall" at 34.02587, -118.28607 ([OSM building query via Overpass, Kumi mirror](https://overpass.kumi.systems/api/interpreter)).

### Added finding: VKC has been renamed
- **CONFIRMED.** The Von KleinSmid Center (VKC) is now the **Dr. Joseph Medicine Crow Center for International and Public Affairs**. The new name was announced in November 2021 and the building was dedicated April 11, 2022 ([USC Today](https://today.usc.edu/usc-dedicates-dr-joseph-medicine-crow-center/); [Daily Trojan](https://dailytrojan.com/2022/04/12/joseph-medicine-crow-dedicated/)). OSM uses the new name at 3518 Trousdale Pkwy ([Nominatim](https://nominatim.openstreetmap.org/search?q=3518+Trousdale+Parkway,+Los+Angeles&format=json)).
- **For the site:** label it "Medicine Crow Center (ex-VKC)". Students still say "VKC" ([student_opinion.md](./student_opinion.md)). Whether the official building code changed from VKC is **UNCONFIRMED**.

### Added finding: Ginsburg Hall
- The full name is the Dr. Allen and Charlotte Ginsburg Human-Centered Computation Hall. It opened Sept. 17, 2024: seven stories, about 116,000 sq ft, home of the Thomas Lord Department of Computer Science and the School of Advanced Computing. It is next to Irani Hall and Michelson Hall, on Downey Way ([Viterbi: Ginsburg Hall](https://viterbischool.usc.edu/ginsburghall/); [Daily Trojan 2024-09-18](https://dailytrojan.com/2024/09/18/usc-viterbi-inaugurate-ginsburg-hall/); per search summaries).

## 2. Coordinates

**Source.** OpenStreetMap building footprints within bbox 34.0150 to 34.0275 N and -118.2930 to -118.2790 E. They were fetched from the Overpass API on the Kumi mirror; the main overpass-api.de server returned "at capacity". The mirror's data timestamp is 2026-07-28. Coordinates are the footprint centers (`out center`). Buildings that Overpass did not return as named ways were looked up with Nominatim (Doheny, ZHS, MHP, Student Union, Medicine Crow Center/VKC). For those, the Nominatim point is used, which may be a label point rather than a centroid. Data © OpenStreetMap contributors, ODbL. Element IDs are given so anyone can re-check at `https://www.openstreetmap.org/<type>/<id>`.

**Confidence.**
- **H**: the named OSM building footprint matches the USC building and address.
- **M**: a composite or relation label point, or a name match that is less certain.

### Projection

Bounds (north up): West lon -118.2910, East lon -118.2820, North lat 34.0265, South lat 34.0180.

**A. Schematic (recommended for the site; fills the box).** Each axis is scaled independently:
```
x = 20 + (lon - (-118.2910)) / 0.0090 * 560      // 0.0090 = E - W
y = 15 + (34.0265 - lat)     / 0.0085 * 350      // 0.0085 = N - S
```
This stretches east-west by about 1.8x relative to north-south. Relative order and compass directions are kept; distances are not.

**B. True aspect (equal metres on both axes), centered horizontally.**
```
s  = 350 / (0.0085 * 110950) ≈ 0.3711 px/m
mx = 111320 * cos(34.02250°) ≈ 92,240 m per degree of longitude
x  = 300 - (0.0090*mx*s)/2 + (lon + 118.2910) * mx * s    // map width ≈ 308 px
y  = 15 + (34.0265 - lat) * 110950 * s
```

Both give the box **center**. To get the top-left corner for `B`, use `x - w/2`, `y - h/2`.

### Coordinate table

| key | building | OSM element | lat | lon | x (A) | y (A) | x (B) | y (B) | conf |
|---|---|---|---|---|---|---|---|---|---|
| village | USC Village (complex polygon; bbox 34.0240 to 34.0273) | way/541642577 | 34.02588 | -118.28523 | 379 | 41 | 343 | 41 | H (M for "center" of a big complex) |
| lyon | Lyon Center (PED), 1026 W 34th St | way/406923909 | 34.02440 | -118.28841 | 181 | 101 | 235 | 101 | H |
| leavey | Leavey Library (LVL) | way/406923908 | 34.02177 | -118.28288 | 525 | 210 | 424 | 210 | H |
| ann | Wallis Annenberg Hall (ANN), 3630 Watt Way | way/406923961 | 34.02080 | -118.28705 | 266 | 250 | 281 | 250 | H |
| (asc) | Annenberg School (ASC), 3502 Watt Way, reference only | way/406923882 | 34.02199 | -118.28612 | 324 | 201 | 313 | 201 | H |
| tcc | Ronald Tutor Campus Center (TCC) | way/154906751 | 34.02033 | -118.28637 | 308 | 269 | 304 | 269 | H |
| doheny | Doheny Memorial Library (DML) | relation/6095470 | 34.02016 | -118.28374 | 472 | 276 | 395 | 276 | H |
| thh | Taper Hall (THH), 3501 Trousdale | way/406923941 | 34.02218 | -118.28449 | 425 | 193 | 369 | 193 | H |
| sgm | Seeley G. Mudd (SGM) | way/406923936 | 34.02147 | -118.28898 | 146 | 222 | 215 | 222 | H |
| rth | Ronald Tutor Hall (RTH), 3710 McClintock | way/406923927 | 34.02008 | -118.28985 | 92 | 279 | 185 | 279 | H |
| jkp | Popovich Hall (JKP), 611 Exposition | way/406923922 | 34.01881 | -118.28295 | 521 | 332 | 422 | 332 | H |
| sca | Cinematic Arts complex (mean of SCA, SCB, SCC, SCE, SCI, SCX) | ways 406923930 to 406923935 | 34.02345 | -118.28692 | 274 | 141 | 286 | 141 | M (composite) |
| fertitta | Fertitta Hall (JFF), 610 Childs Way | way/430431424 | 34.01869 | -118.28257 | 545 | 337 | 435 | 337 | H |
| adm | Bovard Administration / Auditorium (ADM), 3551 Trousdale | way/406923885 | 34.02098 | -118.28556 | 358 | 242 | 332 | 242 | H |
| kdc | Glorya Kaufman Dance Center (KDC), 849 W 34th | way/154906707 | 34.02365 | -118.28519 | 382 | 132 | 345 | 132 | H |
| vpd | Verna and Peter Dauterive Hall (VPD), 635 Downey Way | way/277176270 | 34.01892 | -118.28374 | 472 | 327 | 395 | 327 | H |
| zhs | Zumberge Hall (ZHS), 3651 Trousdale | relation/6095466 | 34.01932 | -118.28634 | 310 | 311 | 305 | 311 | M (relation label point) |
| mhp | Mudd Hall of Philosophy (MHP), 3709 Trousdale | relation/6095464 | 34.01863 | -118.28693 | 273 | 339 | 285 | 339 | H |
| her | Heritage Hall (HER), 3501 Watt Way | way/43332246 | 34.02254 | -118.28686 | 278 | 178 | 288 | 178 | H |
| rri | Ray R. Irani Hall (RRI), 1050 Childs Way | way/406923902 | 34.02220 | -118.29022 | 69 | 192 | 173 | 192 | H |
| mcb | Michelson Hall (MCB), 1002 Childs Way | way/555848401 | 34.02174 | -118.28962 | 106 | 211 | 193 | 211 | H |
| iyh | Iovine and Young Hall (IYH), 3738 Watt Way | way/727901784 | 34.01864 | -118.28835 | 185 | 339 | 237 | 339 | H |
| gcs | Ginsburg Hall (Downey Way, next to RRI and MCB) | way/1340874365 | 34.02184 | -118.29045 | 54 | 207 | 165 | 207 | H |
| law | Gould School of Law, Musick Law Building, 699 Exposition | way/43332198 | 34.01872 | -118.28432 | 436 | 335 | 375 | 335 | H |
| stu | Gwynn Wilson Student Union (STU), 3601 Hahn Plaza | relation/6095474 | 34.02020 | -118.28565 | 353 | 274 | 329 | 274 | M (relation point) |
| vkc | Medicine Crow Center (ex-VKC), 3518 Trousdale | relation/6095465 | 34.02116 | -118.28372 | 473 | 235 | 395 | 235 | H |
| ssl | Seaver Science Library (SSL), 910 Bloom Walk | way/442277361 | 34.01958 | -118.28876 | 159 | 300 | 223 | 300 | H |
| wah | Watt Hall of Architecture (WAH), 850 Bloom Walk | way/406923925 | 34.01912 | -118.28810 | 200 | 319 | 245 | 319 | H |
| ahf | Allan Hancock Foundation (AHF) | way/154906674 | 34.01957 | -118.28489 | 400 | 300 | 355 | 300 | H |

Sanity checks against known geography:
- Village is the northernmost (north of Jefferson).
- Fertitta, JKP and Gould are the southeast cluster on Exposition near Figueroa ([USC Today](https://today.usc.edu/?p=38945)).
- RRI, MCB, Ginsburg, SGM and RTH form the western science and engineering cluster on McClintock and Childs Way.
- Bovard (west of Trousdale) faces Doheny (east of Trousdale).
- SCA and Lyon are in the north-west.

All of these match.

### Suggested layout for the existing site keys, nudged to avoid overlaps

These start from projection A, using boxes of **84 x 34**, a smaller footprint than the current ~100 x 50. The dense core collides at the current sizes. The only nudges are ann, tcc, doheny, jkp and fertitta, each moved 15 to 40 px while keeping relative order. A script check found no overlaps with a 6 px gap, and every box stays inside 600x380.

| key | label | center (x, y) | top-left for `B` (w=84, h=34) |
|---|---|---|---|
| village | USC Village | 379, 41 | 337, 24 |
| lyon | Lyon Center | 181, 101 | 139, 84 |
| sca | Cinematic Arts | 274, 141 | 232, 124 |
| thh | Taper Hall | 425, 193 | 383, 176 |
| leavey | Leavey Library | 525, 210 | 483, 193 |
| sgm | Seeley G. Mudd (SGM) | 146, 222 | 104, 205 |
| rth (new) | Ronald Tutor Hall (RTH) | 92, 279 | 50, 262 |
| ann | Wallis Annenberg Hall | 240, 240 (nudged from 266, 250) | 198, 223 |
| tcc | Campus Center | 330, 280 (nudged from 308, 269) | 288, 263 |
| doheny | Doheny Library | 455, 268 (nudged from 472, 276) | 413, 251 |
| jkp | Popovich Hall (JKP) | 462, 338 (nudged from 521, 332) | 420, 321 |
| fertitta | Fertitta Hall | 555, 320 (nudged from 545, 337) | 513, 303 |

**Adding more buildings.** If the extra buildings (ADM, KDC, VPD, ZHS, MHP, HER, RRI, MCB, IYH, Ginsburg, LAW, STU, VKC, SSL, WAH, AHF) are added, use dots or pins with labels rather than boxes. At 84x34 they will overlap in the core: ADM, STU and TCC fall within about 50 px of each other, as do VPD, LAW and Doheny. Alternatively, scale boxes down to about 50x22.

## 3. Gaps and caveats
- **Point accuracy.** OSM centroids and Nominatim relation points can be off by tens of metres. This is fine for a schematic map but not for wayfinding.
- **Overpass mirror.** The Overpass query ran on the Kumi mirror, whose snapshot is dated 2026-07-28. Recent footprint edits after that date would be missing.
- **Not found:** a JKP basement, SGM's construction year and story count, the Fertitta marble, and the current official building code for the Medicine Crow Center.
- **Not re-fetched.** These claims were carried over from site_audit and not re-checked in this pass:
  - RTH story counts: the Viterbi page returned 401, and AC Martin was not re-fetched.
  - The SCA 3rd-floor screening rooms.
  - The Shoah Foundation on Leavey's 4th floor.
