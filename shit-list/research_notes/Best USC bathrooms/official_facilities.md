# USC Official Restroom Facilities Data (all-gender, lactation, showers, accessible)

Research date: 2026-12-04. Primary data pulled directly from USC Facilities Planning & Management (FPM) ArcGIS Online org "uscfms" (org id 5WrDOk3Me99h5GWQ), which is the data source behind the map links on the USC LGBTQ+ Student Center page.

Key source URLs used throughout:
- LGBTQ+ Center all-gender restroom page — [lgbtqplus.usc.edu/?p=1431](https://lgbtqplus.usc.edu/?p=1431)
- UPC all-gender restroom dashboard — [uscfms dashboard UPC](https://uscfms.maps.arcgis.com/apps/dashboards/72c0e553125c44b4855362f8724c9476)
- HSC all-gender restroom dashboard — [uscfms dashboard HSC](https://uscfms.maps.arcgis.com/apps/dashboards/4362976712dc406cacc5f72335a4eebb)
- All-gender rooms-by-building feature layer (raw data) — [GenderNeutralBathroomRoomsByBuilding query](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathroomRoomsByBuilding/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json)
- All-gender restroom point layer (gives floor per room) — [GenderNeutralBathroomsPoint query](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathroomsPoint/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json)
- Lactation room point layer — [LactationRoomPoint query](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/LactationRoomPoint/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json)
- Lactation building layer — [LactationBuildingPolygon query](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/LactationBuildingPolygon/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json)
- Lactation PDFs (USC HR / employees.usc.edu): [UPC, printed Aug 14 2023](https://employees.usc.edu/wp-content/uploads/2023/08/UPC_LactationRooms_20230814.pdf), [HSC, printed Aug 7 2023](https://employees.usc.edu/wp-content/uploads/2023/08/HSC_LactationRooms_20230807.pdf)

## Does USC publish an all-gender / gender-inclusive restroom list or map? (every location with room numbers)

### Takeaway
Yes. USC's LGBTQ+ Student Center states that ALL single-stall restrooms at USC are gender-inclusive and links to FPM ArcGIS dashboards for UPC and HSC. The underlying FPM dataset lists 88 buildings / 402 room entries (UPC ~66 buildings, HSC 22 buildings); its data was last edited 2023-09-19, so it is about 3 years old. Multi-stall all-gender restrooms are named only at the Student Union (STU, 4th floor; FPM room 438A) and the School of Cinematic Arts.

### Cited Findings
- LGBTQ+ Center page is marked "Update: 09.15.2022"; says all single-stall restrooms at USC are gender-inclusive; maps compiled Fall 2022 and may be outdated; asks users to report missing restrooms to Facilities — [LGBTQ+ Center](https://lgbtqplus.usc.edu/?p=1431)
- Multi-stall all-gender restrooms named on that page: 4th floor of the Student Union (STU) and the School of Cinematic Arts (no room numbers given). All-gender single-occupant locker room: USC Village Recreational Center — [LGBTQ+ Center](https://lgbtqplus.usc.edu/?p=1431)
- The dashboards' web maps (item ids 7c542368eed049cba55a7fccea4f3ce9 UPC, 16f9cfa3fafd4dcda88b01cbbc7a757e HSC) both draw on the layer "GenderNeutralBathroomRoomsByBuilding"; the layer's editingInfo reports dataLastEditDate 1695144494165 (= 2023-09-19 UTC) — [layer metadata](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathroomRoomsByBuilding/FeatureServer/0?f=json)
- Daily Trojan (Apr 17, 2017, Steven Vargas): "the first multi-stalled gender neutral restroom on campus in the Student Union," set up with the LGBT Resource Center; photo caption places it on the *second* floor of the Student Union; before that the closest all-gender restrooms to STU were in Tutor Campus Center and Bovard — [Daily Trojan](https://dailytrojan.com/?p=115663). Conflict: the LGBTQ+ Center page (2022) says 4th floor and FPM data lists STU room 438A (a 400-series room, i.e. 4th floor). Treat 4th floor / 438A as the more recent official record.
- A Daily Trojan opinion piece says USC has converted single-occupancy restrooms to gender-neutral since 2011 and had single-stall gender-neutral restrooms in 13+ buildings at the time (undated in the search result; contextual only) — [Daily Trojan](https://dailytrojan.com/?p=103315)

#### Full official all-gender (gender-inclusive) restroom table, from FPM layer GenderNeutralBathroomRoomsByBuilding
Room numbers are given exactly as published in ROOM_NUM. "(fl X)" = floor from the companion point layer GenderNeutralBathroomsPoint, where available; rooms without it had no point record with a matching room number. Type: all listed rooms are all-gender restrooms; per the LGBTQ+ page these are single-stall, except STU (multi-stall) and Cinematic Arts (multi-stall, building not specified; SCI L182 is the only SCA-complex room in the data). The table's source for every row is the [rooms-by-building query](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/GenderNeutralBathroomRoomsByBuilding/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json); each building also has an FPM floor-plan link at https://fmsmaps4.usc.edu/usc/php/facilities.asp?KEY={Bldg No}.

| Campus | Code | Building | Bldg No | # rooms | Room numbers (floor) |
|---|---|---|---|---|---|
| UPC | ADM | George Finley Bovard Administration Building & Kenneth Norris Jr. Auditorium | 1 | 14 | 107, 160D (fl 1), 180, 181, 185, 187, 201 (fl 2), 209, 210C (fl 1), 211, 301, 311, 313, 359 (fl 3) |
| UPC | AHF | Allan Hancock Foundation | 37 | 6 | B54B, B54C, 121A (fl 1), 153 (fl 1), 280 (fl 2), 380 (fl 3) |
| UPC | AHN | Dosan Ahn Chang Ho Family House | 14 | 2 | 106A (fl 1), 209 (fl 2) |
| UPC | ALM | Widney Alumni House | 46 | 2 | 106B (fl 1), 106C (fl 1) |
| UPC | ASC | Annenberg School For Communication | 32 | 5 | G84 (fl G), 280 (fl 2), 284 (fl 2), 384 (fl 3), 385 (fl 3) |
| UPC | BDF | John G. Brooks Memorial Pavilion & Dedeaux Field | 73 | 1 | 200D (fl 2) |
| UPC | BHE | Biegler Hall Of Engineering | 23 | 4 | 184 (fl 1), 280, 282 (fl 2), 383 (fl 3) |
| UPC | BIT | Bing Theatre | 84 | 2 | 104, 107 (fl 1) |
| UPC | BRI | Barrack Hall | 8 | 1 | B13 (fl B) |
| UPC | BSR | Cecele & Michael Birnkrant Residence Hall | 88 | 2 | 181 (fl 1), 182 (fl 1) |
| UPC | CAS | College Academic Services Building | 15 | 2 | 120 (fl 1), 121 (fl 1) |
| UPC | CEM | Center For Electron Microscopy And Microanalysis | 10 | 1 | 112 |
| UPC | CIC | Jessie & Charles Cale And Ray Irani Residential College | 346 | 1 | 1000E (fl 1) |
| UPC | CLH | College House | 127 | 1 | 105 (fl 1) |
| UPC | CRC | A.C. Allen Cowlings And Illium Residential College | 349 | 1 | 1000D (fl 1) |
| UPC | CTF | Colich Track & Field Center | 359 | 1 | 280 (fl 2) |
| UPC | DEN | Eileen & Kenneth T. Norris Dental Science Center | 64 | 2 | 166 (fl 1), 168 (fl 1) |
| UPC | DML | Edward L. Doheny Jr. Memorial Library | 18 | 2 | 114C, 114D (fl 1) |
| UPC | DMT | David X. Marks Tower | 149 | 2 | 180, 181 |
| UPC | EPS | Figueroa Street Structure | 233 | 1 | 183 (fl 1) |
| UPC | ESH | Roger And Michele Dedeaux Engemann Student Health Center | 326 | 2 | 184 (fl 1), 185 (fl 1) |
| UPC | EVK | Elisabeth Von Kleinsmid Memorial Residence Hall | 99 | 5 | 1147 (fl 1), 1181 (fl 1), 1182 (fl 1), 2145 (fl 2), 2148C (fl 2) |
| UPC | FIG | Figueroa Building | 126 | 3 | 111 (fl 1), 204 (fl 2), 205 (fl 2) |
| UPC | GEC | Galen Event Center | 289 | 5 | 194, 285, 290, 291A, 381 |
| UPC | GER | Ethel Percy Andrus Gerontology Center | 19 | 1 | 127B |
| UPC | HED | Hedco Petroleum & Chemical Engineering Building | 72 | 6 | 100 (fl 1), 101, 200 (fl 2), 201, 300 (fl 3), 301 |
| UPC | HER | Heritage Hall | 16 | 3 | L183, L191, L192 |
| UPC | HRH | May Ormerod Harris Residence Hall | 99.1 | 2 | 2180B, 2180C |
| UPC | IYH | Usc Jimmy Iovine And Andre Young Hall | 357 | 2 | 284, 285 |
| UPC | JEP | Joint Educational Project House | 47 | 3 | B81 (fl B), 106 (fl 1), 206 (fl 2) |
| UPC | JMC | John Mckay Center | 321 | 1 | 185A (fl 1) |
| UPC | KDC | Glorya Kaufman International Dance Center | 352 | 2 | 183 (fl 1), 283 (fl 2) |
| UPC | KOH | Frank L. King Olympic Hall Of Champions | 228 | 1 | 183 (fl 1) |
| UPC | LAW | Elvon & Mabel Musick Law Building (Center) | 7 | 3 | 280, 281, 301C (fl 3) |
| UPC | LHI | Donald P. & Katherine B. Loker Hydrocarbon Institute | 166 | 3 | 214 (fl 2), 303, 304 |
| UPC | LJS | Laird J. Stabler Memorial Hall | 40.1 | 1 | 352A (fl 3) |
| UPC | LVL | Thomas & Dorothy Leavey Library | 257 | 1 | 483 (fl 4) |
| UPC | MCC | Mcclintock Building | 25 | 3 | 280 (fl 2), 280A (fl 2), 281 |
| UPC | MHC | The Kathleen L. Mccarthy Honors College | 344 | 1 | 1001E (fl 1) |
| UPC | MHP | Seeley Wintersmith Mudd Memorial Hall (Of Philosophy) | 45 | 1 | 115 (fl 1) |
| UPC | MRC | Priam Residential College | 347 | 1 | 1000D (fl 1) |
| UPC | MRF | Montgomery Ross Fisher Building (School Of Social Work) | 41 | 2 | 113A (fl 1), 351 (fl 3) |
| UPC | MUS | Albert S. Raubenheimer Music Faculty Memorial Building | 85 | 2 | 107A (fl 1), 107B |
| UPC | NBC | Shelly & Ofer Nemirovsky And David C. Bohnett Residential College | 348 | 1 | 1000E (fl 1) |
| UPC | OHE | Olin Hall Of Engineering | 145 | 4 | 280, 381, 581, 582A (fl 5) |
| UPC | PHE | Charles Lee Powell Hall | 27 | 3 | 315, 407, 507 (fl 5) |
| UPC | PSA | Downey Way Structure | 191 | 1 | 120A |
| UPC | PSB | Jefferson Boulevard Structure | 192 | 1 | 150D (fl  ) |
| UPC | PSO | Flower Street Structure | 164 | 1 | 102 (fl 1) |
| UPC | RHM | Virginia Ramo Hall Of Music | 83 | 2 | 208C (fl 2), 308C |
| UPC | RRB | Robert Glen Rapp Engineering Research Building | 119 | 5 | 109C (fl 1), 180, 282, 283, 284 |
| UPC | RRI | Ray R. Irani Hall | 291 | 4 | B26B (fl B), B26C (fl B), B80 (fl B), B84 (fl B) |
| UPC | RZC | Robert Zemeckis Center For Digital Arts | 197 | 2 | 161 (fl 1), 162 (fl 1) |
| UPC | SCD | Scene Dock Theatre | 20 | 3 | 101A, 106 (fl 1), 107 (fl  ) |
| UPC | SCI | School Of Cinematic Arts Building I | 328 | 1 | L182 (fl LL) |
| UPC | SKS | Steven & Kathryn Sample Hall | 323 | 1 | 484 |
| UPC | SSL | Seaver Science Library | 49 | 6 | 180 (fl 1), 181 (fl 1), 182, 281 (fl 2), 301F, 302A |
| UPC | STU | Gwynn Wilson Student Union | 89 | 1 | 438A |
| UPC | TCC | Ronald Tutor Campus Center | 310 | 1 | 287 (fl 2) |
| UPC | THH | Mark Taper Hall Of Humanities | 35 | 7 | 100 (fl 1), 183A, 183B, 283A, 283B, 383A, 383B |
| UPC | TMC | The Music Complex | 220 | 2 | 181, 182 |
| UPC | TYL | John & Alice Tyler Building | 80 | 1 | 180 (fl 1) |
| UPC | URC | University Religious Center | 75 | 1 | 180 (fl 1) |
| UPC | WAH | Ray & Nadine Watt Hall Of Architecture & Fine Arts | 29 | 2 | B3B (fl B), B3C (fl B) |
| UPC | WPH | Waite Phillips Hall Of Education | 3 | 2 | 580, 582 |
| UPC | ZHS | James H. Zumberge Hall Of Science | 74 | 2 | 183A (fl 1), 183B |
| HSC | BMT | John E. Bishop Medical Teaching & Research Building | 68 | 4 | B8, 102, 102A, 209 |
| HSC | CHP | Center For Health Professions | 255 | 5 | 100H, 151, 152, 180A (fl 1), 181 |
| HSC | CSC | Clinical Science Center | 247 | 10 | B4A, B12K, 123B (fl 1), 121A, 124C, 135B, 135X, 135Y, 273, 275 |
| HSC | DOH | Estelle Doheny Eye Foundation | 609 | 2 | 280 (fl 2), 281 (fl 2) |
| HSC | HC1 | Usc Healthcare Consultation Center | 269 | 11 | 101A, 104M, 144G, 282, 284, 380, 382, 480, 482, 580, 582 |
| HSC | HC2 | Healthcare Consultation Center Ii | 287 | 61 | LL201A, L1453, L1603A, L1603E, L1604A, L1608A, L1652, L1660, L1918 (fl L), L1920 (fl L), L1922 (fl L), 1152, 1154, 1201, 1202, 1266, 1273A, 1322, 1405, 1501, 1512, 1522, 1524, 1529, 1536, 1905 (fl 1), 1907 (fl 1), 1909 (fl 1), 1911 (fl 1), 2202, 2204, 2259A, 2406A, 2511, 2513, 2603, 2903 (fl 2), 2905 (fl 2), 2907 (fl 2), 2909 (fl 2), 3417, 3452, 3505, 3510, 3511, 3529, 3606, 3903 (fl 3), 3905 (fl 3), 3907 (fl 3), 3909 (fl 3), 4204, 4252, 4451, 4701, 4703, 4711A, 4903 (fl 4), 4905 (fl 4), 4907 (fl 4), 4909 (fl 4) |
| HSC | HC3 | Norris Healthcare Consultation Center | 335 | 37 | L3186 (fl LL), L3188 (fl LL), LG3180 (fl LG), LG3181 (fl LG), 3110D, 3110E, 3182A, 3182B, 3285, 3286, 3220B, 3230A, 3230B, 3240A, 3240B, 3260A, 3285, 3286, 3320A, 3320B, 3347A, 3350A, 3384, 3385, 3406, 3407, 3427, 3506A, 3511, 3513, 3521, 3524A, 3532A, 3536, 3538, 3585, 3587 |
| HSC | HC4 | Estelle Doheny Eye Institute | 610 | 17 | 2112, 2113, 3305 (fl 3), 4403, 4461, 5315, 5418, 6204, 6221, 6234, 6238A, 6239A, 6508, 6509, 6541, 6543, 6580 |
| HSC | HMR | Elaine Stevely Hoffman Medical Research Center | 22 | 8 | 280 (fl 2), 380 (fl 3), 480 (fl 4), 980, 880, 780, 680, 580 |
| HSC | HRA | Health Research Association | 605 | 1 | 240A |
| HSC | HSP | Health Sciences Campus Parking Structure | 190 | 1 | 101A (fl 1) |
| HSC | KAM | Willard Keith Administration & Medical Forum Building; Louis B. Mayer Medical Teaching Center | 70 | 2 | 100H (fl 1), 100J (fl 1) |
| HSC | MCA | Mckibben Addition | 108.6 | 3 | 147, 248, 344 |
| HSC | MCH | Mckibben Hall | 108.1 | 1 | B50 |
| HSC | MRI | Magnetic Resonance Imaging Building | 353 | 2 | 124E, 190 |
| HSC | NOR | Kenneth Norris Jr. Cancer Hospital Research Institute | 81 | 27 | G329, G331, 1300G, 1319 (fl 1), 1321 (fl 1), 1345A, 1356A, 1361B, 1361C, 1388, 2303, 2304A, 2312A, 2325, 2360B, 2360G, 3334, 3349, 3350A, 4343A, 4352, 5302, 5303, 6301, 6302, 7301, 7303 |
| HSC | NTT | Doctor Norman Topping Tower | 17 | 7 | 1405A, 1407, 1430, 1431A, 1435A, 1471A, 1471B |
| HSC | SHN | Stevens Hall Neuroimaging (Formerly Rmr) | 67 | 1 | 282 |
| HSC | SRH | Blanche & Frank R. Seaver Student Residence Hall | 147 | 1 | 106E |
| HSC | SSB | Soto Street Building | 235 | 1 | 103B |
| HSC | UHP | University Hospital Parking Bldg. | 642 | 1 | LL180 |
| HSC | UNH | Keck Hospital Of Usc | 640 | 38 | B007P, B007R, B113R, B123, B125, 1008 (fl 1), 1221R, 2108R, 2242R, 2245R, 2248R, 2265R, 2326, 2328, 3003, 3005, 3124R, 3145, 3240K, 3240P, 3240R, 3246, 3248, 4002P, 4003R, 4121, 4127R, 4204R, 4205R, 4211, 4222R, 5139R, 5237R, 5331, 5332, 5333, 6136R, 6237R, 7237R, 9327, 9329 |

#### Point-layer discrepancies to be aware of (same FPM source, point layer)
- PHE (Powell Hall): rooms-by-building says 315, 407, 507; point layer lists 3315 (fl 3), 407A (fl 4), 507 (fl 5).
- PSA (Downey Way Structure): building layer 120A; point layer 120.
- WPH (Waite Phillips Hall) 580/582 and HRH (Harris Residence Hall) 2180B/2180C: point layer gives floors (5 and 1) but no room numbers.
- HC3: 3285 and 3286 appear twice in the ROOM_NUM string (published duplicates); ROOM_COUNT = 37.
- Several UPC entries have BLDG_SITE "UPCOFF" in the point layer (TYL, RZC, PSO, NBC, MRC, MHC; i.e., the USC Village residential colleges and off-grid structures).

### Inferences
- Buildings that matter to the Shit List placeholders, per the official list:
  - TCC (Tutor Campus Center): only one all-gender room, 287 on floor 2, not "4th floor" as the placeholder says.
  - THH (Taper Hall): 7 rooms (100 fl 1; 183A/183B; 283A/283B; 383A/383B) — paired single rooms on floors 1–3.
  - LVL (Leavey Library): 483 (floor 4).
  - DML (Doheny Library): 114C, 114D (floor 1, inferred from the room numbers).
  - ASC (Annenberg School for Communication, the older building): G84, 280, 284, 384, 385. Wallis Annenberg Hall (ANN) is NOT in the list.
  - SCI (Cinematic Arts Building I): L182 (lower level).
  - STU (Student Union): 438A (multi-stall, 4th floor).
  - IYH (Iovine & Young Hall): 284, 285. SKS (Sample Hall): 484. Village residential colleges (CIC, CRC, MRC, NBC: 1000D/E; MHC: 1001E).
  - Absent from the official all-gender list: RTH (Tutor Hall), SGM, JKP, VKC, JFF/Fertitta Hall, Wallis Annenberg Hall (ANN), Lyon Center (PED), USC Village retail/fitness buildings, Michelson (MCB). The placeholders "RTH 4th floor single", "SGM 1st floor all-gender", "Fertitta 4th floor all-gender", "JKP", "Annenberg 3rd floor all-gender" and "Village Level 2 all-gender" are NOT supported by the official data. Because "all single-stall restrooms are gender-inclusive" is a blanket policy, unlisted single-stalls may exist (unverified).
- Floors are inferable from USC room numbering (first digit = floor; B/G/L/LL = basement/ground/lower) where the point layer is silent; this is an inference, not published.

### Gaps
- The dashboards themselves are JavaScript apps; the data was read via the public ArcGIS REST API, not visually confirmed.
- No room-level confirmation of which listed rooms are wheelchair-accessible (the data has no accessibility field).
- The data has not been edited since Sept 2023; buildings opened or renovated since then are not reflected.
- Which SCA building holds the multi-stall all-gender restroom is not stated; SCI L182 is the only SCA room in the data (unverified as the multi-stall one).

## Where are USC's lactation rooms, and what shower facilities can students/commuters use?

### Takeaway
USC HR/FPM publish 28 lactation room records (UPC 19 rooms in 13 buildings incl. JKP 302 and TCC 315; HSC 7 rooms in 5 buildings; 2 off-campus in Alhambra). The data was last edited 2024-04-17. For showers, the clearest documented options are the Lyon Center locker rooms and the USC Village Fitness Center (which has a gender-neutral restroom/shower area and a single-occupant all-gender locker room). The bike-commuter "Shower Pass" program is suspended.

### Cited Findings — lactation rooms
- FPM LactationRoomPoint layer: 28 records, dataLastEditDate 1713391404555 (= 2024-04-17) — [LactationRoomPoint]($FS/LactationRoomPoint/FeatureServer/0/$Q)
- USC HR PDFs: UPC map printed 8/14/2023; HSC map printed 8/7/2023 ("Number of HSC Buildings with Private Lactation Rooms - 5; Private Lactation Rooms - 7"; contact (213) 821-6751) — [UPC PDF](https://employees.usc.edu/wp-content/uploads/2023/08/UPC_LactationRooms_20230814.pdf), [HSC PDF](https://employees.usc.edu/wp-content/uploads/2023/08/HSC_LactationRooms_20230807.pdf)

| Campus | Code | Building | Room (exact) | Floor | Sq ft | Source |
|---|---|---|---|---|---|---|
| UPC | ADM | George Finley Bovard Administration Building | 188 | 1 (polygon layer says B) | 103 | [point layer](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/LactationRoomPoint/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json) |
| UPC | CAL | Carole Little Building, 3434 S. Grand Ave. | 138F, 143, 144 | 1 | 64 / 39 / 39 | same |
| UPC | CUB | USC Credit Union Building, 3720 S. Flower St. | 126 | 1 | 122 | same |
| UPC | DEN | Norris Dental Science Center | 4104A | 4 | 56 | same |
| UPC | DML | Doheny Memorial Library | B30 | B | 69 | same |
| UPC | ESH | Engemann Student Health Center | 402 | 4 | 67 | same |
| UPC | JKP | Popovich Hall (Marshall) | 302 | 3 | 370 | same |
| UPC | KOH | King Olympic Hall of Champions (Heritage Hall complex) | 101Z | 1 | 101 | same |
| UPC | LAW | Musick Law Building | 129B | 1 | 139 | same |
| UPC | MCB | Michelson Center for Convergent Bioscience | 203, 219, 405 | 2, 2, 4 | 67 / 77 / 79 | same |
| UPC | SCB | School of Cinematic Arts Building B | 300B | 3 | 99 | same |
| UPC | SCI | School of Cinematic Arts Building I | 280 | 2 | 109 | same |
| UPC | TCC | Ronald Tutor Campus Center | 315 | 3 | 66 | same |
| UPC | VPD | Verna & Peter Dauterive Hall | 102, 405Z | 1, 4 | 73 / 53 | same |
| HSC | NTT | Norman Topping Tower | G430F (HR PDF: 430F) | G | 59 | same + [HSC PDF](https://employees.usc.edu/wp-content/uploads/2023/08/HSC_LactationRooms_20230807.pdf) |
| HSC | SSB | Soto Street Building | 208C, 308C | 2, 3 | 52 / 47 | same |
| HSC | SST | Soto Street Building Two | 1415 | 1 | 107 | same |
| HSC | UNH | Keck Hospital of USC | 2331A, 3137 (polygon layer: 3137Q) | 2, 3 | 165 / 50 | same |
| HSC | ZNI | Zilkha Neurogenetic Institute | 231 (polygon layer and HR PDF: 211) | 2 | 58 | same |
| Off (leased) | HSA | Health Science Alhambra Bldg, 1000 S. Fremont Ave. | 13212, 6201 | 2 | 60 / 0 | same |

- Most records include a Momento360 360° photo link (IMAGE field) — [point layer](https://services6.arcgis.com/5WrDOk3Me99h5GWQ/arcgis/rest/services/LactationRoomPoint/FeatureServer/0/query?where=1%3D1&outFields=*&returnGeometry=false&f=json)
- The employees.usc.edu lactation-room page (?p=25500) returned 404 on 2026-12-04; a search snippet showed it listing rooms by campus with maps on Visit USC — [employees.usc.edu (404)](https://employees.usc.edu/?p=25500)

### Cited Findings — showers / locker rooms
- Trojan Bike-to-Work "Shower Pass" program (USC Transportation + Rec Sports, sign-up at the McCarthy Way Structure office): "temporarily suspended"; the PED building locker rooms "are not currently suitable for this program"; "the overall condition of the showers do not make it ideal to promote…" (page modified 2023-01-21) — [USC Transportation Shower Pass](https://transnet.usc.edu/index.php/shower-pass-program/)
- USC Village Fitness Center has a gender-neutral restroom and shower area (from a search snippet of the LGBTQ+ Center athletics page; the page itself timed out on fetch, so this is unverified directly) — [LGBTQ+ Athletics & Rec Sports](https://lgbtqplus.usc.edu/?p=1434)
- USC Village Recreational Center has a single-occupant locker room for people who need an all-gender locker room — [LGBTQ+ Center](https://lgbtqplus.usc.edu/?p=1431)
- Lyon Center has men's and women's locker rooms with rental and day-use lockers; during an April 2024 Lyon Women's Locker Room closure (showering, restrooms and changing affected) Rec Sports pointed users to the USC Village Fitness Center showers; it later reopened — [Rec Sports closure notice](https://recsports.usc.edu/announcements/lyon-center-womens-locker-room-closure-4-4), [Lyon Center](https://recsports.usc.edu/rec-facilities/lyon-center/)
- Lyon Center hot water shut-offs were announced in March and May 2024 — [Mar 2024](https://recsports.usc.edu/announcements/lyon-center-hot-water-shut-off/), [May 2024](https://recsports.usc.edu/announcements/lyon-center-hot-water-shut-off-5-13-5-17/)

### Inferences
- JKP 302 (370 sq ft, by far the largest) and TCC 315 are the lactation/wellness rooms most relevant to the placeholder buildings.
- Rec Sports facilities generally need a membership or student ID (not verified in this pass).

### Gaps
- Uytengsu Aquatics Center shower/locker access for non-athletes was not documented in sources found.
- Whether lactation rooms are open to students (not just employees) was not confirmed; the source is HR/employee-facing.
- No list of department-level showers in academic buildings (e.g., for bike commuters) was found.

## Any USC accessibility/DSP documentation on accessible restrooms?

### Takeaway
No room-level official list of accessible (ADA) restrooms at USC was found.

### Cited Findings
- None of the FPM layers examined has an accessibility field; the org's ArcGIS search for restroom/lactation/shower layers returned only the all-gender and lactation items — [ArcGIS org search](https://www.arcgis.com/sharing/rest/search?q=owner%3A*%20AND%20(lactation%20OR%20shower%20OR%20restroom)%20AND%20orgid%3A5WrDOk3Me99h5GWQ&num=50&f=json)

### Inferences
- Accessible-restroom data probably exists only in building floor plans (fmsmaps4.usc.edu facilities.asp?KEY=…) or by request from OSAS/DSP; unverified.

### Gaps
- OSAS (Office of Student Accessibility Services) pages were not checked in depth because of the tool budget; no accessible-restroom map was surfaced by searches.

## Any facilities news on restroom renovations / new buildings with all-gender restrooms by design?

### Takeaway
Little official news. The documented milestones are the 2011-onward single-stall conversions, the 2017 Student Union multi-stall all-gender restroom, and a 2013 student-government resolution. No USC Today or Facilities news on Doheny, Leavey or Taper restroom renovations was found.

### Cited Findings
- April 17, 2017: the first multi-stall gender-neutral restroom on campus opened in the Student Union — [Daily Trojan](https://dailytrojan.com/?p=115663)
- 2016: "Gender-neutral bathrooms to be expanded at USC" (headline only, not read in full) — [Daily Trojan 2016-04-13](https://dailytrojan.com/news/2016/04/13/gender-neutral-bathrooms-expanded-usc/)
- 2013: USG senators unanimously approved resolutions advocating Leavey Library renovation and a gender-neutral bathroom in the Student Union (via an Infodocket reprint of a Daily Trojan item) — [Infodocket](https://www.infodocket.com/2013/11/13/academic-libraries-plans-moving-forward-for-a-20-million-renovation-of-uscs-leavey-library/)
- Doheny's Nazarian Corridor refresh covered furnishings only, not restrooms — [USC Libraries](https://libraries.usc.edu/node/99642)

### Inferences
- New residential buildings (USC Village residential colleges, IYH, SKS) appear in the all-gender list, which suggests single-user restrooms were built into newer buildings. This is an inference from the data, not a stated policy.

### Gaps
- No USC Today article about all-gender restrooms in new buildings was found; no FPM restroom-renovation project pages were found.
