# HiFiPulse × WaveLens — Project

> **Project record, not a claim of campus deployment.** This document describes the software in this repository, the PITRAM grant-stage proposal, the story we want to tell, and the work still needed to test it. It does not certify University of Malaya (UM) network quality, a built WaveLens plate, contest eligibility, or measured improvements. The [README](README.md) is the operator guide; the [full PITRAM proposal](PITRAM_PROPOSAL.md) is the longer pitch.

## At a glance

**HiFiPulse** is a student-facing, static-web prototype for investigating campus connectivity through opt-in speed tests and carefully qualified, approximate observations. It starts with PASUM, KK11 and KK12 at UM. **WaveLens** is a proposed passive Fresnel-zone-plate experiment: a possible physical response to *some* diagnosed weak-signal situations, not a universal repair. Together they express the cycle **measure → explain → trial → verify**.

The competition submission is at a **grant stage**: a finished physical prototype is not required now; a grant would support designing, building and validating the proposed hardware and a responsible campus pilot. The website exists today, but its remote data service and physical claims must be independently verified. The supplied showcase and poster contain uncorroborated numerical claims; they are not evidence of a functioning Wi-Fi fix.

### A quick status key

| Status | Examples | What it does *not* establish |
| --- | --- | --- |
| **In this repository** | Static website, browser test engine, local results, map and rankings logic, guide, presentation files | A production backend, verified campus-wide coverage, institutional adoption |
| **Conditional external integration** | Configured submission URL and public CSV, optional Apps Script receiver source | That the deployed script currently matches this repository or has accepted a particular result |
| **Proposed research** | Controlled UM pilot, RF diagnosis, WaveLens build, off-axis comparison, hall studies | Measured gain, sub-RM5 actual cost, reliable improvements or permission to install anything |
| **Illustration** | Interactive WaveLens showcase and supplied poster diagram | Live RSSI, measured +dB gain, valid cutting dimensions for a real router/receiver geometry |

## Why we started and what inspired the idea

The motivating experience is familiar: a student can see a Wi-Fi connection icon, yet an assignment upload stalls at one desk or at a busy hour. Moving rooms wastes study time; switching to paid mobile data is easier for some students than others. A generic “coverage available” statement does not answer the useful question: **does this network work at this place and time, and how much evidence supports that answer?** This is the problem framing in our [proposal](PITRAM_PROPOSAL.md), not a claim that we have completed a representative UM survey.

Three ideas drive the project:

1. **Student utility before institutional dashboards.** A student should get something useful from contributing a measurement: context about past results, candidate study spaces and clearer explanations of connection problems. Aggregated evidence could later help student representatives and campus IT, with permission.
2. **Digital equity.** Coursework should not quietly require an affordable mobile-data fallback. The proposed work connects to SDG 4 (quality education), SDG 9 (infrastructure) and SDG 10 (reduced inequalities). These are motivations, not SDG outcomes already achieved.
3. **Physics as a testable hypothesis.** The Asasi topics of diffraction and interference—using Young’s slits and Newton’s rings as analogies—suggest investigating a passive Fresnel-zone plate. An analogy is not RF validation; indoor multipath, source distance, antenna geometry and losses all matter. The broader original proposal also considers diagnosing crowded halls and other low-cost options before committing to hardware.

We are aiming for a story that begins **with the person facing a deadline**, not with a futuristic device. Next we show the evidence layer, acknowledge what a browser test cannot diagnose, introduce WaveLens *conditionally* as one experiment, and finish with an honest grant-funded validation plan. The point is not “we fixed the Wi-Fi for RM4.” It is “we can find a recurring problem, investigate its cause, test an appropriate response fairly and report what happened—even if it did not work.”

## The complete user journey

1. **Choose context.** On the [Speed test](index.html), a student selects the *actual* network in use (Campus Wi-Fi, TM, U Mobile, CelcomDigi, Maxis, Tune Talk, OneXOX, REDtone, or Other/unsure). Browsers do not identify a carrier automatically. They type or choose a place from suggestions, can use a custom name, and optionally enter a floor such as `KK12 Blok A L4`. Names and floors are self-reported; GPS cannot establish an indoor floor.
2. **Choose data use and opt in.** Lightweight and heavyweight test profiles are estimated at up to about **8 MiB** and **52 MiB**. Network traffic goes to Cloudflare's public speed endpoints. Geolocation permission is requested when relevant; a quick test on secondary pages does not request location or submit a community result.
3. **Observe a real measurement.** The full test measures download, upload, ping and jitter. The phase tracker, provisional download trend, red/amber/green metric bars, stage-based level-ups, XP for valid metrics and fading reactions provide feedback without awarding faster connections more points. The thresholds are illustrative quality bands, not a guarantee that an exam will stay connected. Rotating tips can be advanced manually.
4. **Keep an unsuccessful attempt.** Very slow or interrupted tests may be marked **incomplete**, with unavailable metrics left unknown rather than invented as 0 Mbps. A result can be shown locally without implying it was confirmed in a shared sheet. The interface permits another test.
5. **Explore qualified evidence.** The [Coverage map](map.html) uses only eligible, approximately located tests to shade *occupied* observation cells. The searchable sidebar preserves individual visible tests, place/floor and provider labels, timestamps and accuracy; a cell summarizes sample count, median measured download and incomplete attempts. Empty cells are not interpolated into a continuous coverage claim.
6. **Decide with context.** The [Rankings](rankings.html) page separates campus speed records, hourly histories, recommended study spaces and assessment-ready *candidates*. The [task planner](planner.html) turns supported past observations into cautious, rule-based suggestions; saved offline reading can be done anywhere. None of these knows live seat availability or predicts tomorrow's capacity.
7. **Learn and follow up.** The [Wi-Fi guide](guide.html), [About us](about.html) and [WaveLens concept](wavelens.html) explain limitations, practical connectivity and a proposed research response. The [PITRAM presentation](pitram/presentation.html) can be viewed or downloaded with its CSS and JS from the homepage's **Proposal Presentation** section.

## Feature inventory, by page and system

### Speed Test (`index.html`, `app.js`, `engine.js`)

- Opt-in latency, download and upload phases with ping and jitter reporting; progress and a provisional download trend. `engine.js` provides cancellation, bounded probes, selectable data profiles and null values for phases that cannot be measured. An interrupted connection is not silently turned into a successful fast test.
- Required, self-selected provider; searchable campus places with suggestions beneath the input and custom-name entry; optional self-reported floor/level; a label preview before testing. Curated names include PASUM, KK11, KK12 and study-related places. `places.js`, `location-label.js` and `place-check.js` handle these boundaries.
- A conservative plausibility check for names explicitly mentioning PASUM, KK11 or KK12: an unavailable, inaccurate or contradictory fix can cause the typed place/floor to be removed from the record. This does **not** authenticate a custom name, rule out spoofing or locate a room.
- Optional rounded coordinates (three decimals, roughly 110 m north/south) and reported GPS accuracy. Measurements without usable location need not become map records; they still deserve an honest test status. Submission acknowledgement is distinguished from browser-local storage and unconfirmed opaque requests.
- Data-use settings, a visual four-phase test journey, threshold-labelled metric bars (poor red, medium amber/yellow, excellent green), replay, rotating/randomized connectivity tips and a bottom FAQ explaining privacy, network selection and limitations. The XP/levels are interface feedback, not a ranking of students or actual network reliability.

### Quick options on secondary pages (`quick-options.js`)

- A hovering, frosted side tab opens a small **opt-in** speed test with light/heavy settings and cancel control. Its reading stays in the panel: it does not request location, label a place or make a community submission. It still transfers test data to the configured endpoints.
- The session-only “campus field trail” marks visits to the map and guide and a finished quick reading; it is a private checklist, not a network quality score. A sibling WaveLens tab links to the interactive showcase.

### Coverage map (`map.html`, `map.js`, `map-grid.js`, `insights.js`)

- Leaflet map with bundled library files and externally fetched map tiles. It focuses on approximate UM landmarks around PASUM, KK11 and KK12, and has filters for network, speed and time. It combines a published CSV when reachable with recent browser-local results; duplicate IDs/measurements are filtered in the aggregation path.
- Sparse observation cells at approximately **0.001°** grid steps, derived from recorded coordinates rather than named places. Cell shading requires a reported fix of at most 200 m accuracy and rejects legacy coordinates rounded to two decimals; the latter stay list-only. The cell's median is calculated from measured downloads only, while incomplete attempts receive a separate count. An empty area is not shown as covered or uncovered.
- Individual observations remain accessible in a searchable, filter-following sidebar, including self-reported floor labels where available; selecting an item focuses its approximate position. The speed-history tab shows daily medians; the provider comparison separates self-labelled networks and calls out thin groups. Neither graph is a live signal survey.
- User-reported dead zones are distinct red dashed markers, stored on the current device and removable there. Candidate stability zones are an additional, differently labelled historical layer. A report is not automatically verified by a nearby test.

### Rankings, study spaces and assessment candidates (`rankings.html`, `rankings.js`, `rankings-core.js`, `spots.js`, `stability-core.js`)

- Campus Wi-Fi measurement leaderboard: top five downloads for today/last seven days/all time, today's high, daily count and 30-day hourly averages. “Today” uses **Asia/Kuala_Lumpur** time. Only geolocated, timestamped, explicitly self-labelled Campus Wi-Fi measured tests qualify; no student identities or sample records are fabricated. Feed diagnostics explain why shared and local counts may differ.
- Suggested cafés, benches, libraries, lounges and study cubes live separately from measured network data. A strong-coverage label needs at least **three matching tests within 180 m across two or more days in 30 days**, with lower-quartile download at least **25 Mbps**. Unrated suggestions are not quietly promoted. A form can save suggestions locally; it excludes classrooms, labs and staff-only rooms. No seat availability is sourced.
- An **assessment-ready candidate**, not a certification, requires at least five Campus Wi-Fi attempts over two days within 30 days, GPS accuracy at most 150 m, and threshold checks for upload (≥2 Mbps), ping (≤80 ms) and jitter (≤15 ms). At least 80% of attempts must pass; lower-quartile upload and median ping/jitter also have to meet limits. A 0–100 illustrative score weights pass rate (50%), median jitter (25%), median ping (15%) and lower-quartile upload (10%), and is withheld below the evidence minimum. This does not measure continuous dropout-free time.

### Task planner (`planner.html`, `planner-core.js`, `planner.js`)

- Private, tab-only tasks such as a quiz, assignment upload, lecture video or downloaded PDF are sorted by connectivity need. The rule-based planner suggests a location only where the relevant repeated test evidence supports it; offline work can be done anywhere after content is saved.
- An hour recommendation requires at least three passing observations across two days at that hour. That is historical context, **not** a congestion forecast, booked workspace or guaranteed assessment window.

### Education, identity and pitch

- [Wi-Fi guide](guide.html): practical explanations of congestion, weak signal, network comparisons, public-network and hotspot safety, and digital equity. The page avoids treating a low browser speed as automatic proof of low RSSI.
- [About us](about.html): mission, evidence method, limits, SDG context and a **Meet the creators** section for Adriel, Shafiq, Izzat, Abu Bakr and Ameer. Individual portraits, positions, descriptions and contributions remain placeholders until the team supplies approved details; see [creator editing instructions](pitram/CREATORS_EDITING.md).
- [WaveLens concept](wavelens.html): accessible explanation of the proposed plate, its physics, the research loop and the grant-to-pilot plan; the user-supplied [poster diagram](assets/wavelens-poster-diagram.png) can be viewed full-size. Its “measured +3 to +5 dB” and dimensions are not corroborated here; the page flags this. The [interactive showcase](wavelens-showcase.html) retains the supplied SVG generator, animations and illustrative controls with site-aligned light/dark theming and quick options. Its claimed bench telemetry and RM4 materials total have **not** been validated by this repository.
- [PITRAM folder](pitram/): five-part offline/printable HTML presentation (title, team, problem, solution, impact), navigation JS, CSS, slide notes and the six-category judging checklist. The homepage offers preview, individual HTML/CSS/JS downloads and an offline ZIP. User-provided weights total **100%**: problem 10, solution 20, positive impact 30, implementation potential at UM/universities 20, presentation 10, infographic poster 10. Confirm official requirements before submission.
- Shared visual system in `theme.css` and `theme.js`: restrained editorial layout, responsive spacing, accessible focus treatments, reduced-motion considerations and a header light/dark switch persisted in this browser. About and Coverage dropdowns keep their parent links clickable. No framework or build system is needed for the core site.

## How it was made: architecture and data flow

The project is a **static HTML/CSS/vanilla JavaScript** site. Each page links shared styles and only the scripts it needs. Small JavaScript modules isolate measurement (`engine.js`), place validation (`place-check.js`), observation cells (`map-grid.js`), calculations (`rankings-core.js`, `stability-core.js`, `planner-core.js`) and external-feed interpretation (`csv.js`, `feed-diagnostics.js`). Leaflet is bundled under `vendor/`; base tiles are requested over the network. `config.js` contains deployment settings and public endpoint configuration. The client-side submission token is visible to users and is **not authentication**; do not put private credentials in the site or this document.

A full-test flow is roughly:

```text
Student selects provider/place/floor and test profile
    → browser runs opt-in Cloudflare probes via engine.js
    → app.js obtains optional geolocation and checks label plausibility
    → metrics, status and rounded location go into recent local results
    → app.js attempts external submission and reports confirmed/unconfirmed status
    → map/rankings read the published CSV plus local recent results,
      normalize, filter, deduplicate and label evidence strength
```

The configured external write path uses a Google Apps Script endpoint and a separately published Google Sheet CSV read path. This repository includes an **optional** compatible receiver at [`apps-script/Code.gs`](apps-script/Code.gs) and a [manual migration/deployment guide](apps-script/README.md); merely editing the repository does not deploy it. The receiver design appends Provider, Test Status and Test Profile to an existing sheet rather than rewriting historical rows. Old rows without provider cannot be retroactively labelled as Campus Wi-Fi. A local save or an HTTP response without verifiable acknowledgement is **not** proof of shared publication.

The development path is recorded in [CHANGELOG.md](CHANGELOG.md): core test and UM map; place search, guide and study suggestions; provider comparisons; locally reported dead zones; historical/ranking evidence rules; persistent themes and quick options; incomplete-test preservation and feed diagnostics; task planning and stability candidates; the WaveLens concept; and the PITRAM presentation/download workspace. This is a summary of repository evolution, **not** a claim of team-member authorship or dates of human inspiration.

To run the site locally, serve this directory over HTTP, for example `python3 -m http.server 8000 --bind 0.0.0.0`, and open `http://localhost:8000/`. Geolocation needs HTTPS or localhost. Real tests require reachable speed endpoints; the map needs tile access; cross-device observations need a correctly deployed receiver and published CSV. Run the repository's Node tests with `node --test tests/*.test.js`. Source is intentionally build-free, so edited static files can be published directly after verification.

## The WaveLens physics and proposed experiment

A passive Fresnel-zone plate selects alternating contributions from a wavefront so they *might* combine favourably at a chosen focus; it redistributes energy and cannot create power. At **5.18 GHz**, wavelength is about **5.79 cm**. In the **idealised plane-wave** model for a focus **15 cm behind** the plate, exact zone boundaries satisfy `rₙ = √[nλf + (nλ/2)²]` and are roughly **9.8, 14.4, 18.3 and 21.9 cm**: about **43.9 cm** across for four zones. This is *not* the same as a proposed 40 cm square cutting plan or “15 cm from the router.” A finite-distance source and receiver require recalculation, and indoor reflections make performance uncertain.

If grant-funded, first verify the target Wi-Fi channel and actual geometry; document materials, labour and total cost; get the required lecturer and UM IT/facilities permissions; and compare **no plate / plate / same-size control** at fixed positions and multiple times. Use an appropriate RF tool for RSSI and keep browser throughput, ping and jitter as separate measurements. Record nearby-seat impacts, incomplete attempts, uncertainty and null results. Do **not** infer a +3–5 dB gain, 50–80% speedup, a working RM4 device or campus deployment from the illustrative showcase or poster.

The longer proposal also explores, **as future experiments**, occupancy-dependent hall attenuation, low-duty-cycle sensing/energy harvesting, a steerable reflector and an optional offline-content node. None is claimed as deployed; the offline node would not serve live submissions and would need rights/security review. Institutional AP placement or backhaul changes remain decisions for authorised IT staff, not something the app performs.

## Privacy, quality and boundaries

- Testing is voluntary; no background community test is silently run. Location permission is optional, but a test without a usable fix cannot support a place on the map or location-dependent rankings. Rounded GPS is **approximate**, not anonymous by itself; indoor fixes drift. Do not submit room numbers or personal information as place names.
- A speed test measures end-to-end browser performance, not Wi-Fi RSSI, radio interference, AP load, router identity or the precise cause of a failure. Network and floor labels are self-reported. Even plausible GPS cannot prove a room or stop spoofing.
- A cell has observations, not continuous coverage. Rankings, study-space labels and stability candidates have explicit thresholds and sample counts; a strong label is historical, not a service-level promise. Unmeasured places and unavailable seats are not inferred.
- Recent test data and suggestions/reports live in browser-local storage; planner tasks are tab/session-only. The optional remote sheet path has different persistence and may fail or lag. Cloudflare endpoints and map tiles are third-party services and may process IP addresses. Privacy governance, retention, moderation, abuse prevention, server-side validation and independent security review are needed before scaling.
- The schematic image, interactive animation and poster are **communication aids**, not authenticated experiment records. Avoid repeating their hard-coded numerical gains, prices, dimensions or “assessment-ready” labels as findings.

## What we hope to learn next

1. **Pilot integrity:** verify the remote writer/feed, document data permissions and retention, and establish how many complete and incomplete tests can be gathered ethically at PASUM, KK11 and KK12. Cross-device visibility should be checked on a second browser, not assumed from a local result.
2. **Student usefulness:** ask whether historically supported suggestions reduce unnecessary searching, and count false recommendations. Keep suggestion provenance separate from network measurements and avoid inferring seat occupancy.
3. **Root cause and physical response:** with UM approval, independently diagnose a specific recurring problem and test the WaveLens hypothesis against controls, including off-axis effects. Choose a different response if the evidence points to congestion or backhaul instead.
4. **Transferability and equity:** assess whether the method, privacy protections and measurement effort can transfer to other campus spaces and universities without overstating sample representativeness. Report who is not reached as well as who benefits.

**Narrative in one sentence:** We are not asking judges to believe a plate has already fixed UM Wi-Fi; we are asking for support to turn a student-facing measurement prototype into a careful, equitable process for discovering problems and testing the right response.
