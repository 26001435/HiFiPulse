# PITRAM presentation template — HiFiPulse × WaveLens

Open [`presentation.html`](presentation.html) for the five-slide, offline-friendly deck. Use Previous/Next or left/right arrows; Print/Save PDF reveals all slides. This is a **grant-stage template**: the competition does not require a finished physical prototype now; if selected, grant funding would enable development and validation. The template is not evidence of a built plate or demonstrated improvement.

## Slide sequence

1. **Project title:** HiFiPulse × WaveLens — *Measure the gap. Test the response.* Say that HiFiPulse is a working browser prototype; WaveLens is a proposed passive-zone experiment, not a validated fix.
2. **Team info:** Adriel, Shafiq, Izzat, Abu Bakr, Ameer. Verify preferred full names, order, roles and consent before adding personal photos. Do not assign a role to a particular person without confirmation.
3. **Problem description:** frequent Wi-Fi performance fluctuations and *reported possible* dead zones. A slow test does not by itself prove low radio signal, an outage, or a particular building's coverage. Explain why paid mobile data is an unequal fallback. **Judge weight: 10%.**
4. **Proposed solution:** HiFiPulse measures an opt-in connection; investigate its cause; *propose* a Fresnel-zone plate (WaveLens) only where the geometry and bottleneck make sense; compare baseline, plate, and control at fixed positions; re-measure RSSI separately from browser throughput, including off-axis impacts. Do not stage an improvement. **Judge weight: 20%.**
5. **Positive impact:** potential student study decisions, digital equity and better-informed campus IT investigations. Say how to measure impact in a consent-based pilot; do not claim it has already occurred. **Judge weight: 30%.**

## Judge scoring checklist (user-provided; verify with the current official rubric)

| Criterion | Weight | What to show honestly |
| --- | ---: | --- |
| Problem description | 10% | Specific fluctuation/dead-zone experience; distinguish reports from measurements. |
| Proposed solution | 20% | Working browser demo vs. proposed physical experiment; explain physics and controls. |
| Positive impact | 30% | Student, equity, and UM impact *as hypotheses* with validation measures. |
| Implementation potential at UM/universities | 20% | Grant-stage milestones: confirm geometry and budget, obtain lecturer/UM IT/facilities approval, build and test with consent, privacy, repeatability and a transferable method. No prototype is required at submission. |
| Project presentation | 10% | Five clear slides; readable visuals; a truthful live demo or a clearly described protocol. |
| Infographic poster | 10% | A labelled **proposed** plate diagram, measurement loop, status key, and only real plots/data. |
| **Total** | **100%** | Confirm eligibility, category and weighting with organisers. |

## What to prepare for the pitch and poster

- **Project title + team:** keep the five named creators in the agreed order. Fill confirmed full names, positions, biographies, project contributions and approved photos only when supplied by the team; see [`../about.html#creators-heading`](../about.html#creators-heading) and [`CREATORS_EDITING.md`](CREATORS_EDITING.md).
- **Problem (10%):** show a real example or clearly marked scenario of fluctuating Wi-Fi and reported possible dead zones; never label a self-report as a verified signal measurement.
- **Solution (20%):** demonstrate the existing website; show the [user-supplied WaveLens poster diagram](../assets/wavelens-poster-diagram.png) as a proposed design, not a photograph or measured improvement. The image itself includes unverified gain and dimensions: explicitly correct these when presenting.
- **Positive impact (30%):** explain how student choices, digital equity and IT triage could improve, with criteria to check whether they actually do.
- **Implementation potential (20%):** outline a grant-funded sequence (permission → design/budget → build → controlled comparison → report), including how a limited UM pilot could be repeated elsewhere.
- **Presentation + infographic (10% each):** keep the five-part narrative readable. Label prototypes, proposals and measurements distinctly. Before submitting the supplied poster diagram as an infographic, remove or qualify its unsupported “measured forward gain +3 to +5 dB” and recalculate the 40 cm plate dimensions and finite-distance geometry; do not present them as verified results.

## Evidence to gather before presenting results

- Confirm whether a WaveLens plate exists and photograph its actual build. Record parts, dimensions, time and total cost. No cost estimate is a receipt.
- Validate whether the selected radio source and receiver geometry matches the zone formula; a 15 cm focal distance does **not** mean placing a plate 15 cm from the access point to fix a distant seat.
- Collect repeated baseline / plate / same-size control readings with the same channel, device, position and test profile. Use a suitable tool for RSSI; HiFiPulse's browser test does not measure it. Record nearby-seat effects, failed tests and uncertainty.
- Verify the external shared-feed deployment before promising cross-device map visibility; do not publish student identities or exact routes.
- Use actual screenshots only. If a live demo fails, explain why and show a genuine controlled dataset **if available**, otherwise show the protocol and state that the result remains unknown.

The attached third-party showcase HTML contains specific “bench measurements,” a fixed RM4 bill of materials and a deployed fix claim that cannot be verified from this repository; it was **not** copied into this template. Do not quote those numbers as results without raw evidence. The supplied portrait is intentionally not published or attributed without confirmation of the subject's identity and permission.

Source context: [`../PITRAM_PROPOSAL.md`](../PITRAM_PROPOSAL.md) and the [WaveLens concept page](../wavelens.html). The original proposal remains in its existing location so previous links do not break.
