# Verification of the official USC FMS ArcGIS data (all-gender restrooms + lactation rooms)

Re-queried 2026-12-04 by a separate pass, using the public ArcGIS REST API of USC Facilities' ArcGIS Online org (org id 5WrDOk3Me99h5GWQ, "uscfms"). USC Los Angeles only (UPC + HSC). The PullPush Reddit archive was not used. This file checks two existing notes, `official_facilities.md` and `niche_hidden.md`, and does not edit them.

## Sources queried

| Layer | Data query | Metadata | Count |
|---|---|---|---|
| GenderNeutralBathroomRoomsByBuilding (building polygons, ROOM_NUM list) | [query](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathroomRoomsByBuilding/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json) | [?f=json](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathroomRoomsByBuilding/FeatureServer/0?f=json) | [88](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathroomRoomsByBuilding/FeatureServer/0/query?where=1%3D1&returnCountOnly=true&f=json) |
| GenderNeutralBathrooms_shp (room polygons, one row per room, ROOM + FLOOR). **Not previously cited; this is the best floor source** | [query](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathrooms_shp/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json) | [?f=json](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathrooms_shp/FeatureServer/0?f=json) | [480](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathrooms_shp/FeatureServer/0/query?where=1%3D1&returnCountOnly=true&f=json) |
| GenderNeutralBathroomsPoint (points, ROOM + FLOOR; sparse) | [query](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathroomsPoint/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json) | [?f=json](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathroomsPoint/FeatureServer/0?f=json) | [151](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathroomsPoint/FeatureServer/0/query?where=1%3D1&returnCountOnly=true&f=json) |
| LactationRoomPoint | [query](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/LactationRoomPoint/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json) | [?f=json](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/LactationRoomPoint/FeatureServer/0?f=json) | [28](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/LactationRoomPoint/FeatureServer/0/query?where=1%3D1&returnCountOnly=true&f=json) |
| LactationBuildingPolygon | [query](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/LactationBuildingPolygon/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json) | [?f=json](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/LactationBuildingPolygon/FeatureServer/0?f=json) | [20](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/LactationBuildingPolygon/FeatureServer/0/query?where=1%3D1&returnCountOnly=true&f=json) |

The org's service directory ([services?f=json](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services?f=json)) lists exactly these restroom- and lactation-related services: GenderNeutralBathroomRoomsByBuilding, GenderNeutralBathrooms_shp, GenderNeutralBathroomsPoint, LactationBuildingPolygon and LactationRoomPoint. It has no shower or accessibility layer. Each layer has a single sublayer (id 0), with no per-floor sublayers.

## 1. Last-edited date conflict: RESOLVED

Both notes are right, but they describe different objects.

| Object | Date | Source |
|---|---|---|
| Rooms-by-building layer data (editingInfo.lastEditDate = dataLastEditDate = schemaLastEditDate = 1695144494165) | **2023-09-19 17:28 UTC** | [layer ?f=json](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathroomRoomsByBuilding/FeatureServer/0?f=json) |
| GenderNeutralBathrooms_shp data (1695144494684) | 2023-09-19 | [layer ?f=json](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathrooms_shp/FeatureServer/0?f=json) |
| GenderNeutralBathroomsPoint data (1695144495210) | 2023-09-19 | [layer ?f=json](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathroomsPoint/FeatureServer/0?f=json) |
| Feature-service item "GenderNeutralBathroomsRoomsByBuilding": created 2022-08-17, item modified 2022-09-28 | 2022-09-28 | [item ffe3b38e…](https://www.arcgis.com/sharing/rest/content/items/ffe3b38ecc98485ab00a6865b3d3540a?f=json) |
| UPC dashboard item (created 2022-08-24, **modified 2026-03-18**) | 2026-03-18 | [item 72c0e553…](https://www.arcgis.com/sharing/rest/content/items/72c0e553125c44b4855362f8724c9476?f=json) |
| HSC dashboard item (created 2022-08-24, modified 2026-03-18) | 2026-03-18 | [item 43629767…](https://www.arcgis.com/sharing/rest/content/items/4362976712dc406cacc5f72335a4eebb?f=json) |
| UPC / HSC web-map items (modified 2026-03-18) | 2026-03-18 | [UPC map 7c542368…](https://www.arcgis.com/sharing/rest/content/items/7c542368eed049cba55a7fccea4f3ce9?f=json), [HSC map 16f9cfa3…](https://www.arcgis.com/sharing/rest/content/items/16f9cfa3fafd4dcda88b01cbbc7a757e?f=json) |

**Conclusion:** the restroom *data* was last edited on 2023-09-19. The March 2026 date is the item-modified timestamp of the dashboard and web-map wrappers. An item's "modified" time changes with any metadata or config save (sharing, thumbnail, description, layout), so it does not mean the restroom list changed. The UPC web map's only operational layer is GenderNeutralBathroomRoomsByBuilding ([web-map data](https://www.arcgis.com/sharing/rest/content/items/7c542368eed049cba55a7fccea4f3ce9/data?f=json)), so the dashboard still shows the 2023 data. The `niche_hidden.md` phrase "dashboard was last modified around March 2026" is accurate as worded but could be read as "data is current". The data is about 3 years old. *Inference:* the 2026-03-18 edits are config-only; that is not directly provable from the API.

## 2. Totals

| Claim | Verdict | Evidence |
|---|---|---|
| 88 buildings | **CONFIRMED** (UPC 66, HSC 22 by `Campus` field; by `BLDG_SITE`: UPC 56, UPCOFF 10, HSC 19, HSCOFF 2, LEASED 1) | [count](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathroomRoomsByBuilding/FeatureServer/0/query?where=1%3D1&returnCountOnly=true&f=json) |
| 402 rooms | **CONFIRMED as sum of ROOM_COUNT**, with caveats: the ROOM_NUM lists actually contain **405** entries, because UNH (Keck Hospital) has ROOM_COUNT 38 but lists 41 rooms. Removing the HC3 duplicates (3285 and 3286 each listed twice) leaves **403 unique building+room pairs**. The room-polygon layer has 480 rows (it includes extra rooms; see §4). | [query](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathroomRoomsByBuilding/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json) |
| 28 lactation rooms | **CONFIRMED**: UPC 19, HSC 7, OFF 2 (Alhambra) | [count](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/LactationRoomPoint/FeatureServer/0/query?where=1%3D1&returnCountOnly=true&f=json) |
| Lactation: "UPC 19 rooms in 13 buildings" | **REFUTED, 14 buildings**: ADM, CAL, CUB, DEN, DML, ESH, JKP, KOH, LAW, MCB, SCB, SCI, TCC, VPD | [query](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/LactationRoomPoint/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json) |
| Lactation: "HSC 7 rooms in 5 buildings" | CONFIRMED (NTT, SSB, SST, UNH, ZNI) | same |
| Lactation data last edited 2024-04-17 | CONFIRMED (1713391404555; polygon layer 2024-01-10) | [meta](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/LactationRoomPoint/FeatureServer/0?f=json), [poly meta](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/LactationBuildingPolygon/FeatureServer/0?f=json) |
| Lactation table rows in official_facilities.md (rooms, floors, sq ft, ADM floor 1 vs polygon B, UNH 3137 vs 3137Q, ZNI 231 vs 211, NTT G430F) | CONFIRMED, all 28 rows match | [point](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/LactationRoomPoint/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json), [polygon](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/LactationBuildingPolygon/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json) |
| Full all-gender table in official_facilities.md (all 88 rows: bldg no, ROOM_COUNT, ROOM_NUM order) | CONFIRMED, a programmatic diff found zero differences | [query](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathroomRoomsByBuilding/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json) |

## 3. Specific room claims

"Floor (published)" = the FLOOR field of GenderNeutralBathrooms_shp for that exact room. Every row's source is the [rooms-by-building query](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathroomRoomsByBuilding/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json) plus the [room-polygon query](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathrooms_shp/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json).

| Claim | Verdict | Notes |
|---|---|---|
| TCC 287 | CONFIRMED (only TCC room; fl 2 published) | The site's "TCC 4th floor hideaway" has no official support |
| THH 100, 183A/B, 283A/B, 383A/B | CONFIRMED in rooms-by-building (7) | Room-polygon layer has 100, 183A, **283** (not 283A), 283B, 383A (twice), 383B, and **no 183B**, which looks like data-entry noise. Floors 1/2/3 published |
| LVL 483 | CONFIRMED, fl 4 published | Only Leavey room |
| DML 114C/D | CONFIRMED, fl 1 published | |
| ASC G84, 280, 284, 384, 385 | CONFIRMED, floors G/2/2/3/3 published | Building is ASC (Annenberg School for Communication), not Wallis Annenberg Hall (ANN, absent) |
| SCI L182 | CONFIRMED, fl "LL" published | |
| STU 438A | CONFIRMED, fl 4 published | Multi-stall per [LGBTQ+ Center](https://lgbtqplus.usc.edu/?p=1431) (not re-fetched in this pass) |
| Village 1000D / 1000E / 1001E | CONFIRMED: CRC 1000D, MRC 1000D, CIC 1000E, NBC 1000E, MHC 1001E; all fl 1 published | The same room number appears under two residential colleges, so 1000D and 1000E are probably shared rooms in a joint building (inference). The polygon layer also lists an extra CIC 1112 (fl 1) not in the official list |
| MHP 115 | CONFIRMED, fl 1 published | |
| IRC/Irani (RRI) B26B, B26C, B80, B84 | CONFIRMED, all fl B published | Code is RRI, not "IRC" |
| WAH B3B, B3C | CONFIRMED, fl B published | |
| HER L183, L191, L192 | CONFIRMED, fl L published | |
| Hancock (AHF) B54B, B54C | CONFIRMED, fl B published | AHF also has 121A, 153, 280, 380. The polygon layer adds 418, 420 (fl 4), unlisted |
| ADM/Bovard 14 rooms | CONFIRMED (107, 160D, 180, 181, 185, 187, 201, 209, 210C, 211, 301, 311, 313, 359) | The polygon layer adds 155, 188, 259, unlisted (188 is also the ADM lactation room) |
| IYH 284/285 | CONFIRMED in list; floor UNVERIFIABLE | IYH has no rows in either the polygon or point layer; fl 2 is inferred |
| KDC 183/283 | CONFIRMED, fl 1 / 2 published | |
| Seaver SSL (6) | CONFIRMED: 180, 181, 182, 281, 301F, 302A; fl 1,1,1,2,3,3 published | |
| LAW 280/281/301C | CONFIRMED, fl 2/2/3 published | |
| Galen GEC (5) | CONFIRMED: 194, 285, 290, 291A, 381; fl 1,2,2,2,3 published | BLDG_SITE = UPCOFF |
| Ramo RHM 208C/308C | CONFIRMED, fl 2/3 published | Coincidence: SSB (HSC) lactation rooms are also 208C/308C |
| MUS 107A/107B | CONFIRMED, fl 1 published | |
| TMC 181/182 | CONFIRMED, fl 1 published | |
| WPH 580/582 | CONFIRMED in list; floor partly UNVERIFIABLE | The polygon and point layers have one WPH row with FLOOR 5 and a blank ROOM. Fl 5 is inferred for both rooms |
| HSC Hoffman HMR 280–980 | CONFIRMED: 280, 380, 480, 580, 680, 780, 880, 980 (listed out of order in ROOM_NUM); floors 2–9 all published | |
| "Most of any UPC academic building" (ADM 14) | CONFIRMED; next highest UPC buildings are THH (7) and AHF/HED/SSL (6) | |
| Absent buildings: RTH, SGM, JKP, VKC, JFF (Fertitta), ANN, PED (Lyon), MCB, GCS (Ginsburg), VPD | CONFIRMED absent from all three all-gender layers | Absence ≠ no single-stall exists (the data has not been edited since 2023-09) |

## 4. Data-quality issues found (new)

- **UNH ROOM_COUNT mismatch:** the count is 38, but 41 rooms are listed ([query](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathroomRoomsByBuilding/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json)).
- **ZHS contamination in the room-polygon layer:** 37 rows are coded ZHS (Zumberge, UPC), but most carry HC2-style HSC room numbers (1201, 1202 … 4711A), plus 3201, 3202 and 3803, which are not in any official list. Only ZHS 183A/183B are real ([shp query](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathrooms_shp/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json)).
- **Rooms in the polygon layer but not the official per-building list (UPC):** ADM 155/188/259; AHF 418/420; BIT 184 (the official list says 104, and 104 has no polygon, so 104 vs 184 is UNVERIFIABLE); CEM 105; CIC 1112; DEN 135/136; ESH 120/127/160F/208/214/226/239/240/258/325/330/413/441 (probably clinic restrooms); GER 244; OHE has a fl-3 polygon with a blank room (matches 381). Treat these as unconfirmed, not as part of the official list.
- **PHE:** the list says 315/407; both geometry layers say 3315 (fl 3) and 407A (fl 4). The official list value is kept and the true room number is UNVERIFIABLE.
- **PSA:** the list says 120A; the geometry says 120.
- **HRH:** 2180B is published as fl 1 (the first-digit rule would give 2). EVK 2145/2148C are published as fl 2. Residence-hall 4-digit numbers are not reliable floor indicators.

## 5. Corrected all-gender table: every UPC building in the dataset (66)

Source for every row: [rooms-by-building](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathroomRoomsByBuilding/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json) (room list, ROOM_COUNT) and [room polygons](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathrooms_shp/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json) (floor). A floor with no asterisk is published in the FLOOR field. **A floor with an asterisk (\*) is INFERRED** from USC room numbering (first digit = floor; B = basement, G = ground, L/LL = lower level) because no matching published row exists. "Site map key" = the `B` object key in `shit-list/index.html` that the building falls under. Buildings on the site map with no row here (Lyon/PED, SGM/RTH, JKP, Fertitta/JFF, Wallis Annenberg Hall, Village non-residential) have **no** official all-gender restroom entry. Floor plans: `https://fmsmaps4.usc.edu/usc/php/facilities.asp?KEY={Bldg No}` (not re-checked).

| Code | Building | Bldg No | Site map key | Rooms (ROOM_COUNT) | Room: floor |
|---|---|---|---|---|---|
| ADM | George Finley Bovard Administration Building & Kenneth Norris Jr. Auditorium | 1 |  | 14 | 107: 1, 160D: 1, 180: 1, 181: 1, 185: 1, 187: 1, 201: 2, 209: 2, 210C: 1, 211: 2, 301: 3, 311: 3, 313: 3, 359: 3 |
| AHF | Allan Hancock Foundation | 37 |  | 6 | B54B: B, B54C: B, 121A: 1, 153: 1, 280: 2, 380: 3 |
| AHN | Dosan Ahn Chang Ho Family House | 14 |  | 2 | 106A: 1, 209: 2 |
| ALM | Widney Alumni House | 46 |  | 2 | 106B: 1, 106C: 1 |
| ASC | Annenberg School For Communication | 32 | ann | 5 | G84: G, 280: 2, 284: 2, 384: 3, 385: 3 |
| BDF | John G. Brooks Memorial Pavilion & Dedeaux Field | 73 |  | 1 | 200D: 2 |
| BHE | Biegler Hall Of Engineering | 23 |  | 4 | 184: 1, 280: 2, 282: 2, 383: 3 |
| BIT | Bing Theatre | 84 |  | 2 | 104: 1*, 107: 1 |
| BRI | Barrack Hall | 8 |  | 1 | B13: B |
| BSR | Cecele & Michael Birnkrant Residence Hall | 88 |  | 2 | 181: 1, 182: 1 |
| CAS | College Academic Services Building | 15 |  | 2 | 120: 1, 121: 1 |
| CEM | Center For Electron Microscopy And Microanalysis | 10 |  | 1 | 112: 1 |
| CIC | Jessie & Charles Cale And Ray Irani Residential College | 346 | village | 1 | 1000E: 1 |
| CLH | College House | 127 |  | 1 | 105: 1 |
| CRC | A.C. Allen Cowlings And Illium Residential College | 349 | village | 1 | 1000D: 1 |
| CTF | Colich Track & Field Center | 359 |  | 1 | 280: 2 |
| DEN | Eileen & Kenneth T. Norris Dental Science Center | 64 |  | 2 | 166: 1, 168: 1 |
| DML | Edward L. Doheny Jr. Memorial Library | 18 | doheny | 2 | 114C: 1, 114D: 1 |
| DMT | David X. Marks Tower | 149 |  | 2 | 180: 1, 181: 1 |
| EPS | Figueroa Street Structure | 233 |  | 1 | 183: 1 |
| ESH | Roger And Michele Dedeaux Engemann Student Health Center | 326 |  | 2 | 184: 1, 185: 1 |
| EVK | Elisabeth Von Kleinsmid Memorial Residence Hall | 99 |  | 5 | 1147: 1, 1181: 1, 1182: 1, 2145: 2, 2148C: 2 |
| FIG | Figueroa Building | 126 |  | 3 | 111: 1, 204: 2, 205: 2 |
| GEC | Galen Event Center | 289 |  | 5 | 194: 1, 285: 2, 290: 2, 291A: 2, 381: 3 |
| GER | Ethel Percy Andrus Gerontology Center | 19 |  | 1 | 127B: 1 |
| HED | Hedco Petroleum & Chemical Engineering Building | 72 |  | 6 | 100: 1, 101: 1, 200: 2, 201: 2, 300: 3, 301: 3 |
| HER | Heritage Hall | 16 |  | 3 | L183: L, L191: L, L192: L |
| HRH | May Ormerod Harris Residence Hall | 99.1 |  | 2 | 2180B: 1, 2180C: 1* (paired with 2180B; first-digit rule would give 2) |
| IYH | USC Jimmy Iovine And Andre Young Hall | 357 |  | 2 | 284: 2*, 285: 2* |
| JEP | Joint Educational Project House | 47 |  | 3 | B81: B, 106: 1, 206: 2 |
| JMC | John Mckay Center | 321 |  | 1 | 185A: 1 |
| KDC | Glorya Kaufman International Dance Center | 352 |  | 2 | 183: 1, 283: 2 |
| KOH | Frank L. King Olympic Hall Of Champions | 228 |  | 1 | 183: 1 |
| LAW | Elvon & Mabel Musick Law Building (Center) | 7 |  | 3 | 280: 2, 281: 2, 301C: 3 |
| LHI | Donald P. & Katherine B. Loker Hydrocarbon Institute | 166 |  | 3 | 214: 2, 303: 3, 304: 3 |
| LJS | Laird J. Stabler Memorial Hall | 40.1 |  | 1 | 352A: 3 |
| LVL | Thomas & Dorothy Leavey Library | 257 | leavey | 1 | 483: 4 |
| MCC | Mcclintock Building | 25 |  | 3 | 280: 2, 280A: 2, 281: 2 |
| MHC | The Kathleen L. Mccarthy Honors College | 344 | village | 1 | 1001E: 1 |
| MHP | Seeley Wintersmith Mudd Memorial Hall (Of Philosophy) | 45 |  | 1 | 115: 1 |
| MRC | Priam Residential College | 347 | village | 1 | 1000D: 1 |
| MRF | Montgomery Ross Fisher Building (School Of Social Work) | 41 |  | 2 | 113A: 1, 351: 3 |
| MUS | Albert S. Raubenheimer Music Faculty Memorial Building | 85 |  | 2 | 107A: 1, 107B: 1 |
| NBC | Shelly & Ofer Nemirovsky And David C. Bohnett Residential College | 348 | village | 1 | 1000E: 1 |
| OHE | Olin Hall Of Engineering | 145 |  | 4 | 280: 2, 381: 3*, 581: 5, 582A: 5 |
| PHE | Charles Lee Powell Hall | 27 |  | 3 | 315: 3*, 407: 4*, 507: 5 |
| PSA | Downey Way Structure | 191 |  | 1 | 120A: 1* |
| PSB | Jefferson Boulevard Structure | 192 |  | 1 | 150D: 1 |
| PSO | Flower Street Structure | 164 |  | 1 | 102: 1 |
| RHM | Virginia Ramo Hall Of Music | 83 |  | 2 | 208C: 2, 308C: 3 |
| RRB | Robert Glen Rapp Engineering Research Building | 119 |  | 5 | 109C: 1, 180: 1, 282: 2, 283: 2, 284: 2 |
| RRI | Ray R. Irani Hall | 291 |  | 4 | B26B: B, B26C: B, B80: B, B84: B |
| RZC | Robert Zemeckis Center For Digital Arts | 197 |  | 2 | 161: 1, 162: 1 |
| SCD | Scene Dock Theatre | 20 |  | 3 | 101A: 1, 106: 1, 107: 1 |
| SCI | School Of Cinematic Arts Building I | 328 | sca | 1 | L182: LL |
| SKS | Steven & Kathryn Sample Hall | 323 |  | 1 | 484: 4* |
| SSL | Seaver Science Library | 49 |  | 6 | 180: 1, 181: 1, 182: 1, 281: 2, 301F: 3, 302A: 3 |
| STU | Gwynn Wilson Student Union | 89 |  | 1 | 438A: 4 |
| TCC | Ronald Tutor Campus Center | 310 | tcc | 1 | 287: 2 |
| THH | Mark Taper Hall Of Humanities | 35 | thh | 7 | 100: 1, 183A: 1, 183B: 1*, 283A: 2*, 283B: 2, 383A: 3, 383B: 3 |
| TMC | The Music Complex | 220 |  | 2 | 181: 1, 182: 1 |
| TYL | John & Alice Tyler Building | 80 |  | 1 | 180: 1 |
| URC | University Religious Center | 75 |  | 1 | 180: 1 |
| WAH | Ray & Nadine Watt Hall Of Architecture & Fine Arts | 29 |  | 2 | B3B: B, B3C: B |
| WPH | Waite Phillips Hall Of Education | 3 |  | 2 | 580: 5*, 582: 5* |
| ZHS | James H. Zumberge Hall Of Science | 74 |  | 2 | 183A: 1, 183B: 1 |

HSC buildings (22) are unchanged from the table in `official_facilities.md`, which matched the live data exactly. They are not repeated here.

## Summary

- **Confirmed:** 88 buildings; 402 (sum of ROOM_COUNT); 28 lactation rooms; every room number checked; the whole 88-row table and the 28-row lactation table in official_facilities.md.
- **Refuted / corrected:** lactation UPC buildings = 14, not 13; listed all-gender entries = 405 (403 unique), not exactly 402; "IRC" should be RRI; the "March 2026" date belongs to the dashboard and web-map items, not the data (data = 2023-09-19).
- **Unverifiable:** floors for IYH 284/285, SKS 484 and WPH 580/582 (no matching published room rows); BIT 104 vs 184; PHE 315/407 vs 3315/407A; whether the 2026-03-18 item edits changed anything visible.
- **Added:** room-polygon layer GenderNeutralBathrooms_shp (480 rows, per-room FLOOR) as the floor source; data-quality issues listed in §4.
