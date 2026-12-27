# RC01 QA record
Date: 2026-12-26

## Passed in the supplied execution environment
- JavaScript syntax checks: app.js, model.js, data.js.
- Node unit and simulated-DOM tests: all 14 departments, 425 study-topic records, 120 unique resource URLs, 56 topic-to-provider mapping groups and valid references.
- Runoff calculation at multiple rainfall/surface combinations, budget totals and gate conditions.
- Simulated route rendering, campus keyword search, local-storage serialization, all five mini-lab checkpoint handlers, incorrect-answer and over-budget feedback, saved project serialization.
- Static asset existence and valid package layout.

## Not completed
- Real-browser end-to-end execution: Chromium launcher was installed but its executable was missing; Playwright could not start. No claim of tested mobile rendering, visual inspection, storage behavior in actual browser, or screen-reader conformance.
- Browser test script (docs/qa.cjs) is provided for a local developer with Playwright and Chromium. Run a server at port 8085 serving public/, install Playwright separately, and use the bundled Chromium or set CHROMIUM_PATH; run node docs/qa.cjs.
- Full educational resource availability, license verification, content accuracy and credential audit are not complete. Four direct teaching sources were located through official-source search; remaining URLs are labeled candidate resources.

## Suggested first live preview checks
1. On a laptop and phone, open homepage, search "fractions," go to a room, then use Campus to return.
2. Save a reflection, refresh, and open journal. Edit and export. Verify local persistence from the actual HTTP(S) origin.
3. Complete the town lab. With 40 mm rainfall and 30% green cover, modeled runoff should equal 268 m³. Increasing to 60% gives 196 m³. An over-budget plan should block checkpoint 3.
4. Change text size and theme; verify keyboard focus and that controls are reachable at mobile width. Try keyboard-only and a screen reader.
5. Click selected external resource links, verify terms for any intended content reuse, and review the actual Grove URLs.
6. Confirm Cloudflare preview before adding an Academy link to Eclectic.fyi. Do not overwrite any existing project.

## Next release
Extend the three-mode pattern to additional complete labs (math/data and logic/coding first), add original printable worksheets, actual course-specific modules, video transcript policy and resource-level license records. Add import/restore and optional privacy-conscious account-based syncing only after consent and security design.
