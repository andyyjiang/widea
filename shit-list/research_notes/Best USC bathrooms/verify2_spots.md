# Verification pass 2: recommended SPOTS and B blocks

Audited 2026-12-04 against commit fe3222f. Target: the `const SPOTS=[...]` block (lines 201-252) and the `const B={...}` block (lines 260-276) in `shit-list/reports/Best USC bathrooms.md`. Ground truth: the `reddit_*_user_capture.md` files (student claims) plus `verify_official_data.md` (room numbers and floors). `index.html` was read but not edited.

## Mechanical checks (run with node)

| Check | Result |
|---|---|
| Both blocks parse and execute as JS | PASS |
| Every tuple has 9 fields `[id,building,name,floor,g,stalls,acc,single,quirk]` | PASS (48 SPOTS) |
| Ids unique | PASS |
| Every building key exists in B; every B key used | PASS (29 keys, all used) |
| `g` values | `all`, `m`, `w` plus new `mw` and `u`. The report flags that G needs `mw` and `u`, or the modal shows "undefined" |
| `stalls` | Numbers or `'?'`. **Not flagged in the report:** `index.html` line 356 renders `${s.stalls} stall${s.stalls>1?'s':''}`, so `'?'` shows as "? stall". The template needs a `'?'` branch |
| `single:1` always has `stalls:1` and `g:'all'` | PASS |
| Box rectangles overlap | PASS: none overlap. Minimum gap 3 px (thh/wph, leavey/vkc), as the report says |
| Boxes inside 600x380 | PASS, but `kap` sits at x=0. The pin is rotated by `(x%5)-2` = -2 deg (index.html line 298), so its left corners and stroke draw past the canvas edge |
| **Score circles** (index.html line 297/300: r=15, stroke 3, centered at `x+w-6, y+6`) | **FAIL: 13 collisions**. Circle hits box: thh→wph, wph→leavey, leavey→mrf, mcb→sgm, vkc→wph, vkc→leavey, ohe→sgm, tcc→adm, tcc→stu, rth→ohe, rth→hed, vpd→jkp, mhp→zhs, jkp→fertitta. Circle-circle: vkc/wph. The report's "no overlaps" holds only for the bare rectangles |
| Labels (13 px Fredoka in 58 px boxes) | 28 of 29 labels overflow; only "Olin Hall" is close to fitting. The report acknowledges this |
| Map decorations | The Trousdale Pkwy label (rotated text, x≈352-368, y 150-250) runs under `asc` and `adm`; the "meet here" text (x 300+, y≈340-356) clips the `mhp` box |
| Box centers vs projection A in verify_buildings_map.md | All within the stated ≤29 px nudges (thh 24, fertitta 29, ann 21, vpd 20, mcb 17, stu 14, ahf 11). The 6 new buildings (kap, wph, ohe, mrf, hed, occ) were not re-fetched; their positions agree with known geography |

## Data-model problem not raised in the report: reused ids change meaning

`index.html` stores ratings by spot id (`S.ratings[id]` in localStorage, plus public ratings). Removed ids (v1, v2, l2, lv2, s2, j2) are handled safely because `SP[id]&&` guards them out. But 16 ids are **reused for different bathrooms**, so existing ratings would silently attach to the wrong place. Examples: t1 (food court → TCC 4th-floor single), t2 (4th-floor hideaway → ballroom level), f1 (1st floor → 5th floor), f2 (4th-floor single → 1st floor), j1 (2nd floor → Popovich 1st/2nd), a2 (ground → 4th floor), d1 (ground → basement), d2 (2nd-floor reading room → 114C/D on fl 1), l1 (locker room → PE basement), lv1 (B1 silent floor → generic), c1 (lobby → SCI), c2, s1, th1, th2. Old t2 and new t1 are the **same** spot (TCC 4th floor), and old f1 and new f2 are both Fertitta 1st floor, so these two pairs are reversed.

## Room numbers vs official data

All numbered rooms match verify_official_data.md: KDC 283 (fl 2), SCI L182 (LL), WPH 580/582 (fl 5, inferred), THH 100/183A-B (fl 1) and 283A-B/383A-B (fl 2/3), DML 114C/D (fl 1), TCC 287 (fl 2), HER L183/L191/L192 (L), ASC 384/385 (fl 3), OHE 280/381/581/582A, MRF 351 (fl 3), HED 200/201 (fl 2), MHP 115 (fl 1). No room-number errors.

Unnumbered entries tagged `single:1, g:'all'` rely on inference: b1 (the lobby single; its room number is unpublished), b3 (the tower; inferred from ADM fl-3 rooms 301/311/313/359 that are not named in the entry), t1 (student report only, no FMS room) and ah1 (AHF fl-1 rooms 121A/153 exist but are not named).

## Quirk traceability (each line checked against the captures)

Traceable as written: b2, k1, c1 to c4, w2, th1, th3, th4, d2, vp1, vp2, t1 to t4, vg1 to vg3, z1, a2, as1, f1, mr1, mc1, u1, s1, kp1, hd1, ah1, oc1, m1, l1, lv1, j1, x1.

Problems:

1. **b1 attaches the wrong quote.** "my pooping oasis of solitude" is from 2019 elyjemi, about Bovard bathrooms in general ("During the day, it's empty"), not the lobby single. The lobby single is iuk2msa (2022): "single, lockable bathroom in the lobby… peaceful shits". The "skip the men's room" part comes from lntd19l (2024, "all gender restroom at Bovard"), which is fine.
2. **a1 conflates two comments.** The fold-down tables come from lnvaxud ("go to ANN, they got little tables that prop down"), which gives no floor. Only the 8.1 rating (lnsp9c3) is 3rd-floor specific.
3. **f2 has an invented floor.** The 2019 OP wrote only "Fertitta Hall. Lots of stalls and pretty clean." No floor is given.
4. **h1 has a conflated location.** "Go in and to the right" (2019 elxv5nc) gives no level. The lower-level link rests only on the 2026 "basement of Heritage Hall" comment (19rqvtmyt3kjo) and the official L rooms. The quirk is from elxv5nc, so the name merges two different descriptions.
5. **k2 is internally inconsistent.** The quirk asserts "Gender-neutral rooms up top", but `g:'u'` is set, and the report's own table (line 39) says the top-floor claim has no official match (KDC all-gender rooms are 183/283 on fl 1/2).
6. **b3 has an invented attribute.** "Up in the Bovard tower" (mprwlul) gives no floor and no single/all-gender detail. Floor 3, `single:1` and `g:'all'` come from FMS ADM fl-3 rooms, which the entry does not name. The entry also recommends an area the same quirk calls staff-only.
7. **th2's floor 3 is weakly sourced.** lnvaxud names the 1st and 2nd floors only. 383A-B has student support only through 19rrhyg9i522o ("on every floor I believe"). Acceptable, but the quirk "2nd floor too" fits only 283A-B.
8. **w1 over-states the quote** (nit). elxtkge: "I know a guy who refuses to use the bathrooms in the freshman dorms". The commenter did not skip the dorms personally.
9. **d1 over-states the quote** (nit). 19rqxe98auhtv: "the loneliest for sure". It does not say "on campus".
10. **r1 gender** (nit). ely2174 is explicitly about "the female bathrooms in engineering buildings… RTH (the bathroom behind the bustling dining area…)". `mw` is a guess; `w` or `u` is the faithful value.
11. **o1 floor** (nit). Floor `'2'` sits beside the quirk "Higher floor = just you". Also, 2019 ely2174 says OHE's single-stalls are "not private bathrooms, public ones with a single stall", which conflicts with tagging them as private all-gender singles. elxr85i and FMS support the singles.
12. **x1 key naming** (nit). Per the building-code key, the code is DMC; the B key `vkc` keeps the retired code.

## Vote scores

No "+NN" score appears in the SPOTS/B blocks or anywhere in the report (grep for `+[0-9]` returns 0). PASS.

## Suggested fixes (old → new)

See the handback list. Each fix is an exact string substitution in the report.
