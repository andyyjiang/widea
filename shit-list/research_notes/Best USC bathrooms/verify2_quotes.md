# Verify pass 2: report quotes vs. user captures

Checked: `reports/Best USC bathrooms.md` (commit db59ee0) against the seven `reddit_*_user_capture.md` files (10 threads). Method: every straight-quoted string and every SPOTS quirk was normalized (quotes, whitespace, case), split on ellipses, and searched in the capture text; every `comments/<thread>/comment/<id>/` link was checked to exist in the capture for that same thread, and each quote was checked against the row carrying the cited ID. Then a manual pass on thread counts, building attributions and SPOTS quirks.

## Summary

- Reddit comment links: **all IDs FOUND, all in the correct thread** (0 thread/ID mismatches).
- Quoted Reddit phrases: **all FOUND verbatim** (modulo case and ellipsis) under the cited ID. No NOT FOUND Reddit quotes.
- Non-capture quotes (RRI "always spotless", DMC "worst thing to happen to this planet", Gould "always broken") are explicitly labeled as the unverified archive pull. OK.
- **"+NN" vote scores: none remain.** The only "+NN" is the literal placeholder in the line-22 disclaimer. OK.
- Thread counts and grades (Bovard 7, Kaufman 7, SCA 6, SCI 4, WPH 6, THH singles 5, Doheny 5 / basement 3 threads 8 comments, VPD 5, TCC 4, Village 5, Heritage 3, ZHS 3, ANN 3, JFF 3, RTH 3, Leavey 6 negatives in 3 threads, Taper main 6 neg vs 2 praise): **all reproduce** from the captures.
- Problems are all MISATTRIBUTED-by-location (a building-wide quote pinned to a specific sub-spot) or wording overstatements. Listed below.

## Errors (MISATTRIBUTED / overstated), with fixes

1. **SPOTS b1 (line 203), MISATTRIBUTED.** "my pooping oasis of solitude" (T19 elyjemi) is about "Bovard bathrooms" in general ("Bovard. During the day, it's empty, it's clean"), not the lobby all-gender single. The lobby-single quote is T22 iuk2msa.
   - old: `'Single, lockable, “my pooping oasis of solitude.” Skip the men’s room.'`
   - new: `'“The single, lockable bathroom in the lobby.” Skip the men’s room.'`
2. **SPOTS vp1 (line 220), MISATTRIBUTED.** "Feels luxurious" (T24a konpjis: "VPD has the best bathrooms") and "probably the marshall money" (T19 elxvmcm) are building-wide, not basement.
   - old: `'Feels luxurious. Probably the Marshall money.'`
   - new: `'Bottom floor, named in 2022, 2025 and 2026. The whole building “feels luxurious.”'`
3. **SPOTS k1 (line 206), partly MISATTRIBUTED.** "That's how I imagine 5 star hotel bathrooms are" (T23 jxrleq3) replies to "Kaufman school" generally, not KDC 283.
   - old: `'Amazing. Clean. Safe haven. Like a 5-star hotel.'`
   - new: `'Single-person, gender neutral. Amazing. Clean. Safe haven.'`
4. **SPOTS a1 (line 231), partly MISATTRIBUTED.** The fold-down tables quote (T24c lnvaxud) says "go to ANN", no floor; only "8.1" is 3rd-floor-specific (lnsp9c3).
   - old: `'Fold-down tables: study and go. Rated 8.1.'`
   - new: `'“Best one so far,” rated 8.1. ANN also has fold-down tables.'`
5. **SPOTS h1 (line 229), inference presented as student fact.** elxv5nc says "Go in and to the right"; it does not say lower level. Mapping it to official L183/L191/L192 is an inference (the 2026 "basement" comment 19rqvtmyt3kjo supports L).
   - old: `'Lower level, go in and right (L183/L191/L192)'`
   - new: `'Lower level (L183/L191/L192); or go in and right'`
6. **Line 22, contradictory/overstated.** "usernames were not visible" is false for OPs (captures show u/swedishmatthew, u/LOFIISLIFE69, u/Striking_Pea_3615, u/Significant-Cup9125), and the same sentence then identifies a repeat commenter.
   - old: `Second, **usernames were not visible**, so a student who answered in several threads cannot be detected, and commenter counts are upper bounds. The one repeat the captures do reveal`
   - new: `Second, **commenter usernames were not recorded in the captures** (only original posters'), so a student who answered in several threads usually cannot be detected, and commenter counts are upper bounds. The one repeat the capture notes flag`
7. **Line 181 (t2 verdict), overstated.** Only one student (lnus6w8) used the quoted words.
   - old: `Three students in 2024 and 2026 describe a "single person bathroom on the 4th floor above admissions center/TCC. Private & large!"`
   - new: `Three comments in 2024 and 2026 name a TCC 4th-floor bathroom; the 2024 one calls it a "single person bathroom on the 4th floor above admissions center/TCC. Private & large!"`
8. **Line 38 (Bovard evidence), weak inference.** "lobby single alone: Moderate, 2022 and 2024": the 2024 support (lntd19l "The all gender restroom at Bovard") never says lobby.
   - old: `(lobby single alone: Moderate, 2022 and 2024)`
   - new: `(lobby single alone: Weak, 2022 only, 2 comments; a 2024 comment names "the all gender restroom at Bovard" without a location)`
9. **Line 162, word not in capture.** elxqjbl is labeled "Dorms (worst)"; "freshman" is from a different comment (elxtkge).
   - old: `the **freshman dorms** ("making sandals basically mandatory"`
   - new: `the **dorms** ("making sandals basically mandatory"`
10. **Line 184 (th1), overclaim.** Leavey has more negatives (6) than THH 1st-floor women's (3).
    - old: `the 1st-floor women's is the most-hated restroom in the captures`
    - new: `the 1st-floor women's is the most-criticized single restroom after Leavey (three 2019 comments)`
11. **Line 59, building name.** The comment says "Michelson Center for Convergent Bioscience"; "Michelson Hall" is a different name.
    - old: `| **Michelson Hall (MCB)** |`
    - new: `| **Michelson Center for Convergent Bioscience (MCB)** |`
12. **Line 218 (d1 quirk), small embellishment.** The quote is "the loneliest for sure", not "on campus".
    - old: `'Loneliest on campus, maybe haunted.`
    - new: `'The loneliest, maybe a little haunted.`
13. **Line 44, spelling of quote.** Capture reads "Botttom floor VPD" (sic). The Exact-location cell `"bottom floor"` is fine as a paraphrase; the cited quote at T26 19rr9justel6o already keeps "Botttom". No change needed; noted only.

## Capture-internal ID problems (cannot be fixed from the report; flag for caution)

- **19rqufmk59z9h** is assigned to two different comments in `reddit_1xh0ljt_user_capture.md` ("it's on the west side of campus" line 43 and the Popovich "lock mechanism" complaint line 49). The report links 19rqufmk59z9h for the Popovich quote (lines 160, 188 context). One of the two IDs is wrong; the Popovich link may land on the wrong comment. Suggest re-checking in the browser, or adding "(ID uncertain)" after the link.
- **elxtkge** is given both to "PED is pretty bad." and to the WPH comment (bi37ca capture lines 38-39). Probably one comment containing both sentences; the report's WPH citation is consistent with that.
- **iul14de** is listed as one of the "three separate" "Bovard auditorium" comments and as the long Bovard/RTH/WPH comment; the "three separate comments" count may include it twice. The report does not rely on that count, so no change.
- **h9xxxx5** in the p9ila3 section is a placeholder, not a real ID. The report does not link it. OK.

## Quote-by-quote status (Reddit quotes only)

All FOUND with correct thread and ID unless noted above: iuk2msa, iukja5c, elyjemi, lnt4t33, lntd19l, 19rqwk6sy3hz8, 19rr6u5spm2m8, jxrleq3, kone9z3, mpnyq80, 19rrs5kc1is3m, elxpaph, iukf05h, kolko9h, mpm8ziz, mq586x6, mpo83z2, 19rr5razzu11d, 19rugptdh5rk3, elxtkge, iul14de, kopfuv9, lnu33am, mpmot49, em0yd0v, iun4l0k, lnvaxud, 19rrhyg9i522o, emai0m9, mpmutb4, mposnmq, 19rqxe98auhtv, 19rqz8ml12fgj, 19rx1bvafrm4k, elyj2rw, elxvmcm, iukslas, konpjis, mqba5v2, 19rr9justel6o, lnus6w8, 19rqy3ltovjcw, 19rr4yql7sds1, iukgdnn, iukr3o6, l931ulk, l931xsj, l93adns, l9c24kz, mpv2oww, elxv5nc, lnsb7m0, 19rqvtmyt3kjo, mprnzwl, 19rr0uithsi4i, lnsp9c3, mppllib, kopor9d, lnv4pzh, ely2174, mpm7ny5, em1mbgz, elxr85i, mpmi8hn, lnsew8v, iul0rkr, 19rr98aj8k62r, lo5aug9, mpon83l, elztdt1, 19rqybpktxgow, iukgyja, jxvp920, lntvqoe, iuk2eeu, em5t53v, kopk9xb, 19rqsx7ne5k90, mpmm85c, lnwuu7c, 19rr9zxbftcjl, elytp01, elyaay9, lnrxda9, lnrz4cp, lns4las, lnv24hk, lo5vcaq, kok5h82, kolgvos, kooxzmz, 19rz8ms8hwh4z, 19rqxqz8dv6io, lns22qo, lpgo5r2, l93169w, l9a02gt, 19rraii57tfpd, mpm7rf0, mpsfvhm, 19rthryej1yh1, iulmgpe, mpy63w3, 19rr7o14ir0zm, kokcwpm, 19rs44tlefm4k, 19rrk5kkeqsas, elyjxqf, elxwjrm, mpm9nwb, mpt4a69, elxo89j, 19rqufmk59z9h (see ID caveat), 19rrhauvbmitg, 19rro3jj2yv2d, elxqrh7, elxrsbv, elxqg4r, elxqjbl, elxrda8. Unlinked 2019 OP quotes (quilted TP, Fertitta "Lots of stalls", KAP tiles/stench, Doheny/Leavey "various sounds") FOUND in the bi37ca OP section.
