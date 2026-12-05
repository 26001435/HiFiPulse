# Changelog

Development milestones for HiFiPulse. Pull-request numbers below describe merged development work, **not** versioned product releases. This log records implemented UI and repository changes, not proof that external hosting or Google Sheet integrations are operational.

## Unreleased

- Added the user-supplied HiFiPulse × WaveLens interactive showcase HTML to the website, retaining its original animation and interactive SVG logic. Added website-aligned light/dark colours, the shared persistent theme switch, and a quick-test tab; a WaveLens tab sits beside Quick options on secondary pages. Linked the showcase from the site navigation and WaveLens page.

- Added an EUREKA@KK12 WaveLens companion-concept page and linked it from About, Speed test and the Wi-Fi guide. WaveLens remains an unbuilt/unvalidated RF experiment in the repository; no gain or cost claim is made.

- Replaced individual speed markers with sparse, labelled observation cells (eligible GPS fixes only). Kept every filtered test in the detailed sidebar and separated incomplete attempts from measured medians; no unobserved area is inferred. Reorganized map controls and statistics and moved Rankings daily figures above the evidence layout.

- Added an explicitly manual Google Apps Script receiver and safe migration for the existing 16-column sheet: append Provider, Test Status and Test Profile without rewriting historical rows. New GPS values retain the front-end’s three-decimal precision. The deployed script and published CSV must still be updated by the sheet owner.

- Added rankings feed diagnostics distinguishing published qualifying tests from browser-local results, with clearer guidance when CSV fields or accessibility are missing. HTTP 200 without a verifiable JSON acknowledgment is no longer presented as a confirmed community save.

- Added assessment-ready *candidates* based on five repeat Campus Wi-Fi attempts over at least two days in 30 days, with GPS/label checks, upload, ping, jitter and failed-test thresholds. Rankings displays evidence and the map shows separate candidate rings; no continuous dropout or exam guarantee is claimed.
- Added a private, rule-based task planner for online quizzes, report uploads, lecture video and saved-PDF reading. Evidence-backed places/hours are suggested only when repeat observations qualify; otherwise the UI says evidence is missing.

- Added an optional self-reported floor/level and live label preview (for example, KK12 Blok A L4); the Coverage map now has a searchable, filter-aware sidebar of individual measurements with place, floor, provider, metrics, time and approximate GPS accuracy. Selecting a test focuses its grouped marker. Floors remain unverified and depend on the external feed publishing its Floor column for shared visibility.

- Added decibel-meter-style quality bars for download, upload, ping and jitter: poor red, fair amber, excellent green, with live fills, explicit threshold guide, and unrated states when no measurement exists.

- Added an interactive speed-test stage tracker, live measured download trend, accessible approximate progress and a Test again action; the trend is provisional and cleared on cancellation.

- Grouped nearby rounded GPS measurements into numbered approximate map locations while retaining each test in the popup; coarse positions stay separate and grouping does not assert a verified building.

- Added lightweight (~8 MiB) and heavyweight (~52 MiB) test profiles. Stalled/no-download tests now produce an honestly labelled, device-local incomplete marker if GPS is available; they are never treated as 0 Mbps or ranked. Submission and feed support still depend on the external service.

- Added subtle opening/closing motion to navigation dropdowns and close-on-outside-click/Escape; reduced-motion preferences skip the animation.

### Added
- A persistent light/dark theme across all pages, with themed dropdowns: Our Mission and Wi-Fi guide under About us; map, speed history, network comparisons and Rankings under Coverage map. The theme toggle stays at the far right.
- Campus Wi-Fi leaderboard with the top five measured download speeds, highest result today (MYT), daily test count and 30-day hourly averages. No student identity or simulated data is displayed.
- Unit tests for Malaysia-time aggregation, provider filtering, deduplication and hourly averages.

### Changed
- Moved best study spaces and time-of-day performance from the Coverage map tabs to the dedicated Rankings page; the map retains coverage, daily history and network comparison.
- Kept study-space suggestions on Rankings, with the same device-local storage and evidence thresholds.

### Improved
- Compare self-reported PASUM, KK11 and KK12 place labels against approximate GPS areas before saving. Remove place/floor labels when the location clearly contradicts the name, is missing, or is too imprecise; keep the measurement itself.
- Apply the same conservative filter to published map rows and identify remaining place names as self-reported.
- Add automated tests for plausible, mismatched, uncertain and custom location labels. Document the limits of client-side checks and the need for server-side validation.

### Fixed
- Restored the flat site layout: `index.html`, `map.html`, `guide.html` and `about.html` are served directly from the repository root again.
- Corrected stylesheet, icon and JavaScript paths after the `main/` and `assets/` folders were removed; kept bundled Leaflet assets in `vendor/`.
- Renamed `assets.js` back to `spots.js` so the script filename matches its study-spot purpose and the page references.
- Updated README links and local run instructions to match the restored layout. The PITRAM proposal remains a separate Markdown document, not the site entry page.

## Earlier development milestones

### [PR #9](https://github.com/26001435/HiFiPulse/pull/9) — PITRAM proposal and folder-path repair
- Added `PITRAM_PROPOSAL.md` with a written proposal, spoken pitch and pilot plan.
- Added an entry page and asset paths for the then-current folder structure; those paths were superseded by the flat-layout restoration above.

### [PR #8](https://github.com/26001435/HiFiPulse/pull/8) — Project documentation and About us
- Expanded the README with objectives, architecture, limitations and roadmap.
- Added the About us page and project changelog.

### [PR #7](https://github.com/26001435/HiFiPulse/pull/7) — Searchable place entry
- Replaced the fixed place selector with a searchable combobox that still accepts custom names.
- Added more campus locations around the Main Library, PASUM, KK11 and KK12.
- Added brief, reduced-motion-aware heading entrances.

### [PR #6](https://github.com/26001435/HiFiPulse/pull/6) — Editorial interface
- Reworked the interface around restrained typography, whitespace and flatter layouts.
- Put network and location selection before starting a speed test; clarified data-related copy.

### [PR #5](https://github.com/26001435/HiFiPulse/pull/5) — Heading motion
- Introduced subtle title animation with a reduced-motion option; the visual approach was subsequently simplified in PR #6.

### [PR #4](https://github.com/26001435/HiFiPulse/pull/4) — Networks and connectivity education
- Added manual network labels, map filtering and per-area provider comparisons.
- Added device-local, unverified dead-zone reports.
- Expanded the guide with troubleshooting, hotspot safety and rotating test tips.

### [PR #3](https://github.com/26001435/HiFiPulse/pull/3) — Study suggestions and guide
- Added study-space suggestions and evidence-based rankings with distinct markers for consistently good test results.
- Added the connectivity guide and time-of-day map view.

### [PR #2](https://github.com/26001435/HiFiPulse/pull/2) — UM campus focus
- Focused the map on PASUM, KK12 and KK11 and added area controls, study-space and speed-history views.

### [PR #1](https://github.com/26001435/HiFiPulse/pull/1) — Core usability
- Fixed static asset loading, bundled Leaflet, corrected timed speed-test completion and added local map fallback for recent measurements.

## Known integration gaps

- A shared suggestions or dead-zone backend has not been implemented; those reports remain device-local.
- Cross-device provider comparisons need the external submission service and published CSV to persist the provider field.
- Map tiles, test endpoints and the published results feed depend on external services. No seat-occupancy, predictive network-capacity or institutional dashboard is implemented.
