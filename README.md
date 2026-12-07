# HiFiPulse

For the full feature inventory, build story, inspiration, project narrative and research status, see [Project.md](Project.md).

**The living nervous system for campus connectivity** — a student-facing prototype for measuring network performance and understanding access around Universiti Malaya (UM), initially focused on PASUM, KK11 and KK12.

A student can test the connection they are actually using, label the place and network, and inspect approximate results on a campus map. The project also provides historical views, a study-space finder, student-reported dead zones and a practical Wi-Fi guide. It does **not** claim live seat occupancy, automatic carrier detection or a verified coverage map.

## Why this project exists

1. **Improve digital equity.** Reliable access to coursework should not depend on a student's mobile-data budget or which building they happen to use. Crowdsourced, location-aware measurements can make gaps visible to students, student representatives and, eventually, campus IT. Sample sizes and uncertainty matter: an isolated slow test is evidence to investigate, not proof of a failed network.
2. **Find better places to study and save time.** Compare nearby measurements before walking between a library, café, study cube or residence. Rank non-classroom study spots using repeated tests rather than an unverified claim that a desk is free. More coverage and more samples are needed before recommendations become dependable.
3. **Increase connectivity awareness.** Explain the differences between weak Wi-Fi, congested networks, poor cellular reception and upstream outages. Help people test responsibly, protect their personal hotspot and understand why infrastructure upgrades—not just individual behaviour—are sometimes required.

The educational mission connects to [UN SDG 4 (Quality Education), SDG 9 (Industry, Innovation and Infrastructure) and SDG 10 (Reduced Inequalities)](https://sdgs.un.org/goals). HiFiPulse is an independent student project; it is not an official UM network service or a UN programme.

## Explore the app

| Page | What it does |
| --- | --- |
| [Speed test](index.html) | Measures download, upload, ping and jitter via Cloudflare's public speed endpoints. Choose lightweight (up to ~8 MiB) or heavyweight (up to ~52 MiB), a network, place and optional self-reported floor/level (e.g. KK12 (Blok A) + 4 displays as KK12 Blok A L4). Data budgets are upper estimates, not a promise of exactly that usage. During a test the stage tracker, live download trend and threshold-based red/amber/green quality meters update from actual samples (faster download/upload and lower ping/jitter rate better). The bands are illustrative, not guarantees; after recording, a Test again button lets the student repeat the measurement. The trend is provisional and is never submitted as a separate result. |
| [Coverage map](map.html) | Shows sparse, approximately 110 m observation cells only for tests with recorded GPS accuracy ≤200 m, plus a searchable sidebar of every visible individual test showing place/floor, provider, speed, latency, time and approximate GPS accuracy; filters by speed, time and network; centers on PASUM, KK12 and KK11. Reads the published CSV plus recent measurements saved in this browser. |
| Assessment-ready candidates ([Rankings](rankings.html)) | Separately scores self-reported place/floor observations on upload, ping, jitter and incomplete attempts. At least five Campus Wi-Fi attempts across two days in 30 days with GPS accuracy ≤150 m are required. At least 80% must pass upload ≥2 Mbps, ping ≤80 ms and jitter ≤15 ms, with lower-quartile upload ≥2 and median ping/jitter within those limits. An illustrative 0–100 score weights pass rate (50%), median jitter (25%), median ping (15%) and lower-quartile upload (10%), withheld below the repeat-test minimum; it is not a probability. Labels mean observed evidence only, not certification or measured continuous dropouts. Candidate rings are visible on the map. |
| [Task planner](planner.html) | Add private, tab-only tasks (quiz, assignment upload, lecture video or saved PDF). Orders by connectivity need, recommends a place only when repeat measurements support it and an hour only when at least three passing observations span two days at that hour. Offline reading can be done anywhere after the file is downloaded. It cannot predict congestion or guarantee an off-peak slot. |
| Study spaces ([Rankings](rankings.html)) | Lists suggested non-classroom spaces. A strong-coverage label needs at least three matching tests within 180 m over two or more days in the last 30 days, with the lower quartile of download speeds at least 25 Mbps. Suggestions without enough evidence remain unrated. |
| Speed history (map tab) | Displays daily median download results by campus area. These are historical observations, **not** predictions. |
| [Rankings](rankings.html) | A separate Campus Wi-Fi leaderboard: top five individual downloads (today, last 7 days or all time), highest speed today in Malaysia time, daily test count, 30-day hourly averages and ranked study spaces. Only geolocated, timestamped, self-labelled Campus Wi-Fi tests qualify; no fabricated results or student identities. |
| Compare networks (map tab) | Compares self-reported Campus Wi-Fi, TM, U Mobile, CelcomDigi, Maxis, Tune Talk, OneXOX and REDtone samples around the three focus areas. Groups with fewer than three tests are labelled limited. |
| Dead-zone reports (map) | Lets a person pin an approximate, **unverified** report for a selected network. Red dashed rings are separate from speed-test points. Reports can be removed from the same browser. |
| [Wi-Fi guide](guide.html) | Explains congestion, troubleshooting, safer public-network and hotspot habits, digital equity and related SDGs. The test page also rotates short tips. |
| [About us](about.html) | States the mission, methodology, current limitations and planned next steps. |

The place search offers curated campus names including the Main Library, PASUM, KK11 and KK12, but also accepts custom names. A floor is explicitly typed and displayed with the place; GPS does not detect floors. The preview lets students review a label before testing. An exact match is normalized to the curated spelling. A place name never substitutes for a GPS fix.

The site follows the device theme by default; the header control saves a light/dark preference in this browser. The main navigation has About us, Speed test and Coverage map; the About us dropdown offers Our Mission and Wi-Fi guide; the Coverage map dropdown offers the map, speed history, network comparisons, Rankings and Task planner. The theme toggle sits at the far right of the header. The leaderboard is a competition between **measurements**, not identifiable students. Today uses Malaysia time; only correctly labelled Campus Wi-Fi observations with a usable approximate location are eligible. Missing data produces an empty state, not a sample score. Outliers and self-reported places remain possible: these are informal results, not certified records.

## Run locally

No build step or package installation is required. Serve the repository over HTTP:

```sh
python3 -m http.server 8000 --bind 0.0.0.0
```

Open `http://localhost:8000/`. Geolocation requires **HTTPS or localhost**; a LAN address served over plain HTTP may not be eligible. The base map needs access to OpenStreetMap tiles, and measurements need access to the configured test endpoints. `file://` is not supported for reliable network and geolocation behaviour.

To deploy, publish the static files and update `config.js` with a reachable submission endpoint and published Google Sheet CSV. A compatible, **manually deployed** receiver and additive migration instructions now live in [`apps-script/Code.gs`](apps-script/Code.gs) and [`apps-script/README.md`](apps-script/README.md). The code currently deployed at the configured external URL cannot be inspected or updated from this repository. Hosting static files alone will not create a shared results database. Test submission and feed access may fail if the external services are unavailable or block browser cross-origin requests; the UI reports failures rather than inventing a measurement.

## Test-run feedback

The full speed test displays four **per-run** levels for latency, download, upload and recording. It awards 25 *test XP* for each final valid ping, download, upload and jitter reading (maximum 100 per run), regardless of whether the connection is poor or fast. These are visual progress cues, not an account score, ranking or incentive to run repeated data-heavy tests. Brief messages such as “You slayed the ping,” “Fair enough” and “Ouch, that ping hurts” are derived from the same illustrative thresholds as the quality meters, only after a final reading. A failed measurement never earns XP or becomes 0 Mbps. Text fades are disabled under reduced-motion preferences.

## Quick options on other pages

About, Guide, Map, Rankings and Planner have an opt-in **Quick options** drawer. It runs the same Cloudflare speed-test engine without navigating away; its Test settings let you choose lightweight (up to ~8 MB, default) or heavyweight (up to ~52 MB), remembered on this browser. A quick reading requests **no geolocation**, collects **no place or network label**, and is **not saved locally or submitted** to the community sheet. Close, Cancel or navigate away to abort it. Use the full Speed test page for labelled, location-based results. The quick test still transfers data to Cloudflare; the displayed data amounts are estimates. No test runs automatically. The floating, translucent drawer also shows a three-step **Campus field trail** for visiting the map, visiting the guide and completing a quick measured download. Its checklist lives only in browser session storage; it is not a ranking, a quality score, or evidence that a shared test was saved.

## Data flow and limitations

- **Slow or unavailable connections:** Per-probe timeouts and a bounded download phase prevent a stalled network from blocking forever. Tiny positive download readings retain additional decimal places rather than being rounded to a misleading 0 Mbps. When download cannot be measured, the app saves a GPS-located **incomplete attempt** (unknown speed, not 0 Mbps) locally and tries to submit it. A sufficiently located incomplete attempt contributes to an unmeasured observation cell and is kept out of download averages, speed tiers and Rankings; uncertain fixes remain in the sidebar only. A cancelled test is never submitted. If GPS is unavailable there is no defensible location for an observation cell; a dead-zone report can be filed later when location is available. Community visibility of incomplete attempts depends on the external write endpoint accepting null download and publishing a `Test Status` column containing `incomplete`; the local map works without that backend change.
- **Measurements:** `engine.js` performs the speed test; `app.js` gathers the selected place/network and a browser geolocation fix (if permitted), rounds coordinates to three decimals (~110 m latitude), saves a local copy and attempts to submit it to the configured external endpoint. If location is denied and no campus fallback is configured, the test cannot be placed on the map. A browser cannot reliably detect a cellular carrier: network labels are manually selected and unverified.
- **Map observation cells:** only cells containing tests with recorded accuracy ≤200 m are shaded; each cell shows a median of measured downloads, a sample count and separate incomplete-attempt count. No values are interpolated into empty cells. Tests with missing or coarse accuracy or potentially two-decimal legacy coordinates stay in the searchable sidebar and still count in its totals, but do not shade an area. These fixed bins are not verified coverage, a precise location, or a building boundary. Assessment candidates and manual dead-zone reports remain separately labelled overlays.
- **Assessment stability:** `stability-core.js` applies repeat-test rules to self-reported named places and floors with plausible, sufficiently accurate GPS. Failed/incomplete downloads count against pass rate when the feed publishes `Test Status`, but they do **not** measure continuous disconnections. Missing upload/ping/jitter evidence cannot pass. The candidate marker is a past-observation indicator, not a guarantee suitable for a real exam. Coordinate, floor, network and timestamp data may be wrong; browser-side checks do not prevent spoofing.
- **Planning:** `planner-core.js` orders tasks without AI. For critical online tasks it requires an observed stability candidate; video needs repeat download and jitter evidence. Hour suggestions require at least three passing observations spanning two days at that hour in Malaysia time. Such an hour is historically steadier, **not proof of low congestion**, a future forecast or a scheduled seat. If evidence is insufficient, the planner says so. Tasks are not stored or submitted.
- **Floor comparisons:** The map sidebar lists individual visible tests in newest-first order, searchable by reported place, floor or network. Selecting an entry focuses its approximate location and opens an observation cell when eligible; “Show more” loads additional entries. It follows the map's provider, speed and time filters. Floor labels are self-reported and discarded alongside place names when the plausibility check flags an unavailable or contradictory GPS fix. Shared cross-device floor data requires the external writer to retain `Floor` and the published CSV to expose that column; this repository cannot guarantee it. Do not enter room numbers or personally identifying details.
- **Community map:** `map.js` parses a published CSV with `csv.js` and combines it with up to 50 recent local measurements. The feed may lag; older rows may have no provider label. The map is not a live radio coverage survey. Approximate landmark coordinates used for navigation are [PASUM](https://www.wikidata.org/wiki/Q17627749) (3.12325, 101.65933), [KK12](https://malaysia.worldplaces.me/places-in-kuala-lumpur/1645592-kolej-kediaman-raja-dr-nazrin-shah-kk12-universiti-malaya.html) (3.12555, 101.6609) and [KK11](https://malaysia.worldplaces.me/places-in-kuala-lumpur/2430003-kolej-kediaman-ungku-aziz-kk11-universiti-malaya.html) (3.1295, 101.66074). They are approximate landmarks, not building footprints.
- **Study suggestions:** `spots.js` stores suggestions in this browser only. `rankings.js` can also discover clearly named cafés, benches, libraries, lounges and study cubes from published speed-test rows. Matching/ranking requires a name, sufficiently accurate location and repeated measurements; the app does not know whether a seat is available. Classrooms, labs and staff-only rooms are excluded from suggestions.
- **Dead-zone reports:** User-reported issues are stored only in this browser, with rounded coordinates and an initial fix accurate to within 200 m. They are unverified and do not sync to other devices. A student without connectivity may need to return to the app once online to file a report.
- **Provider comparison:** New local test results retain the `provider` field, but campus-wide provider comparisons require the external write endpoint to save that field and the published CSV to expose a `Provider` column. This repository cannot verify or update that external service. Unlabelled legacy rows are excluded.
- **Privacy:** Measurements contact Cloudflare endpoints; submitted results include metrics, a timestamp, selected place/network and approximate coordinates when available. Device-local suggestions and reports use localStorage and can be deleted with browser storage. Do not enter personal details in place names. The app does not claim that third-party services never process an IP address.

## Repository map

| File | Responsibility |
| --- | --- |
| `index.html`, `app.js`, `engine.js` | Measurement screen, submission and speed-test engine |
| `places.js`, `location-label.js` | Searchable curated-place combobox, floor normalization and display-only self-reported location labels |
| `map.html`, `map.js`, `map-grid.js`, `csv.js` | Coverage map, sparse observation cells, data loading and local dead-zone reports |
| `stability-core.js`, `planner-core.js`, `planner.js` | Evidence-gated assessment candidates and tab-only task planning |
| `insights.js`, `spots.js`, `rankings.js`, `rankings-core.js` | Map history/network comparisons, local suggestions and separate Wi-Fi leaderboard aggregation |
| `rankings.html`, `planner.html`, `guide.html`, `about.html` | Rankings, task planner, connectivity education and project mission |
| `theme.js` | Persistent light/dark preference |
| `theme.css`, `vendor/` | Shared styling and bundled Leaflet map library |
| `config.js` | Test endpoints, map settings and external data-service URLs |
| `apps-script/Code.gs`, `apps-script/README.md` | Optional replacement sheet receiver and manual, additive migration/deployment guide (not auto-deployed) |
| `wavelens.html`, `wavelens-showcase.html` | WaveLens concept context and the original, unmodified interactive showcase attachment |
| `pitram/` | Offline five-slide presentation template, scoring checklist and links to the full proposal (which remains at `PITRAM_PROPOSAL.md`) |
| `CHANGELOG.md` | Development milestones and upcoming changes |

## Roadmap

Shared, moderated suggestions and dead-zone reporting; a verified remote provider field; more campus-wide measurements; accessible, privacy-conscious data exports for student representatives and campus IT; and validation against actual network conditions. Predictive capacity, seat availability and institutional dashboards remain **ideas**, not implemented features.

See [CHANGELOG.md](CHANGELOG.md) for the development history and [About us](about.html) for the student-facing mission.

## Place-name integrity

Place names are **self-reported**, not proof that a device was inside a particular room or on a particular floor. The browser now compares names explicitly mentioning PASUM, KK11 or KK12 with a sufficiently accurate GPS fix and approximate area landmarks. If the fix contradicts the selected area, is less precise than 150 m, or is unavailable, the test can still be measured but its place/floor label is removed before local storage and submission. The map applies the same conservative filter to older published rows and labels remaining place names as self-reported. The map observation cell is derived from geolocation, never from a typed name.

Names without vetted coordinates (including custom names and many individual buildings) **cannot be independently verified** by this check. Even a plausible fix cannot establish the exact room or rule out spoofed GPS. Study-space rankings still require repeated nearby tests; a production rollout also needs server-side validation, an authoritative campus place-coordinate catalogue, moderation and abuse controls. Browser-side checks alone cannot guarantee honest crowdsourced data.

Run the place check tests with `node --test tests/place-check.test.js`.

## Why rankings appear on only one device

The site is static and does not synchronize browser storage through a Google account. `hifipulse:results` (up to 50 recent measurements) and study suggestions are in **this browser on this site origin**; another Chrome profile, private window, device or site URL starts with different storage. Rankings combine those local measurements with the **published CSV** from `config.js`. Local visibility therefore does **not** confirm that a test reached the shared sheet.

To diagnose a zero leaderboard on another device:

1. In Rankings, expand **Why do other devices show zero?** and compare the number of *qualifying shared tests* with *tests saved on this device*. Try **All time**—Today is the current date in Malaysia time. Only timestamped, geolocated tests explicitly labelled `Campus Wi-Fi` enter the speed leaderboard; incomplete tests and cellular tests do not.
2. Open the public CSV URL configured as `sheetCsvUrl` in a signed-out or private browser window. It must return actual CSV rows, not an HTML login page. Look for `Provider`, `Download`, `Timestamp`, `Latitude` and `Longitude` headers and a row with `Provider` exactly `Campus Wi-Fi`, a measured download, and approximate UM coordinates. `Accuracy`, `Upload`, `Ping`, `Jitter`, `Floor` and `Test Status` are additionally needed for richer stability/floor analysis. A blank or stale published tab explains why a local result never becomes shared.
3. If a row is missing, verify that the **external** Google Apps Script deployed at `submitUrl` accepts the payload and appends all required fields to the same spreadsheet tab that was published to CSV. The new repository receiver can safely add `Provider`, `Test Status` and `Test Profile` after the existing 16 columns when you **manually** replace and redeploy the bound script; follow [`apps-script/README.md`](apps-script/README.md) and back up the sheet first. The old rows cannot be assigned providers automatically. This site alone cannot repair a deployment. An opaque `no-cors` POST or HTTP 200 without a JSON acknowledgment is **unconfirmed**, not proof of a write.
4. If the CSV contains qualifying rows but another browser still cannot load it, check the other browser's network console for a blocked request, permissions/CORS error or timeout. Publish a **read-only** CSV view; do not make the sheet editable or expose student identities. Changes to Sheets publication may take time to appear.

Do not share spreadsheet edit permissions, tokens or private student data to debug this. A verified shared backend, proper access rules, moderation and a retention policy are needed before relying on cross-device rankings.
