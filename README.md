# Eclectic Open Academy — RC01: The Connected Campus
**Accessible education for everyone.** Founded by Ashley May · Eclectic.fyi Learning Network

## Preview
Open `public/index.html` directly for a static preview (browser file-origin storage behavior varies). For reliable local testing, from the extracted folder run `python -m http.server 8000 --directory public` and visit http://localhost:8000. No dependencies or accounts required.

## GitHub & Cloudflare (independent website)
1. Create a new repository named `eclectic-open-academy`. Do not upload over Eclectic.fyi or existing Groves.
2. Extract the ZIP. Upload the files/folders inside the academy folder, preserving the directory structure. No build command is necessary.
3. In Cloudflare Pages, create a new project connected to that repository. Select no framework, no build command, and set the output directory to `public`. Alternatively use Cloudflare Workers static assets with the provided `wrangler.toml` (deploy yourself only when ready; no deployment by us).
4. Verify the new site's preview, then add its actual URL to Eclectic.fyi's Wayfinder. All routes are hash-based, so refreshes do not require server rewrites.
5. Existing sites are not edited. The Academy's footer links back to the central Eclectic.fyi.

## Included
- Fourteen interactive learning spaces, searchable by course keyword or department.
- Three starter prompts per room, resource leads, examples and hints.
- 425 course-topic records from the user-supplied catalog and earlier proposed expansions; resource leads are not guarantees of individual courses.
- 120 deduplicated URL records from the supplied and prior resource lists plus focused lab sources. Different provider subpages may be separate records.
- One complete educational town-planning project: five checkpoints, runoff model, comparison, town budgeting, civic decision, project summary, saved state.
- Local browser journal with create/edit/delete, JSON export, saved courses, progress and project state; no backend, account, analytics or learning records transmitted.
- Keyboard navigation, text scale, light/soft/dark themes, reduced motion and text-based model outputs.
- Resource source trail and clear distinction between audited source search and pending item-level verification.

## Limits and future work
- The full campus is not a finished curriculum. All rooms have starter prompts, not completed simulations; the town project is the working first mini-lab. Educational levels alter the guidance, not the full content or certification level.
- No accreditation, supervised clinical training, vocational license, awarded academic credit, AI tutor, multiplayer collaboration, cloud syncing or formal grading.
- Provider links are supplied leads. Four teaching source pages were located in official-source web search on 2026-12-26; not a comprehensive link/access/license audit. No third-party content is bundled; use links only, verify individual reuse terms.
- Runoff model uses fictional coefficients and simplified calculations. Not suitable for municipal engineering, flood-risk assessment, financial or health decisions.
- Save data is local to the current browser and origin; clearing browser site data deletes it. Export journal JSON to retain it; import/restore is planned, not implemented.
- Captions/transcripts apply to future media; RC01 uses no external audio/video embeds. Accessibility design is a baseline, not a certified WCAG audit.
- For future content updates, edit `public/data.js`; the original user-supplied provider mapping is archived in docs. Course aliases (e.g., college writing and composition) are separate searchable entries; exact-title duplicates within a department are avoided.
