# Adding creator profiles on About us

The five profile slots are in `about.html`, in the `#creators-heading` section. They deliberately contain **no photos, positions, individual projects or biographies** until the team provides them. The names follow the supplied presentation order: Adriel, Shafiq, Izzat, Abu Bakr, Ameer.

For each person, after confirming their preferred name, role, description, project contribution and permission to publish their portrait:

1. Upload a portrait to `assets/creators/` through GitHub. Use a descriptive, lowercase filename such as `adriel.jpg`. If the directory does not yet exist, create it when uploading the first file.
2. In the matching `.creator` article in `about.html`, replace `<div class="creator-photo" aria-hidden="true">Portrait to come</div>` with `<img class="creator-photo" src="assets/creators/adriel.jpg" alt="Portrait of Adriel" loading="lazy" width="320" height="400">`. Change the filename and alt text for each profile. Do **not** insert a broken image link before the file has been uploaded.
3. Replace `Position / role to be added`, `Description to be added by …`, and `Project contribution to be added.` with approved text. If a team member has a separate project, link to it only when the URL is confirmed; do not infer individual ownership of HiFiPulse or WaveLens.
4. Verify the page in both light and dark mode, on narrow screens, and check that each image alt text matches the person pictured. Avoid publishing personal contact details without consent.

The transparent portrait shared in chat was not assigned to a person: its subject and permission for public attribution were not confirmed. No placeholder image files are required. The slide deck's team credits may be updated separately after names and roles are confirmed.
