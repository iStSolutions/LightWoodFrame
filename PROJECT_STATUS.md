# Project status — v1.0.5 DEV
- Current stage: Spec Kit baseline + React/That Open geometry spike + standalone offline Canvas UI interaction prototype (preview/index.html).
- F001 and F003 production engineering implementation/validation remain NOT STARTED; no feature checkboxes advanced.
- Actual Chromium checks: initial 314 members and deterministic geometry, opening edit/add/delete, undo/redo, overlap rejection, view switching, building dimension update, invalid story edit rejection, JSON save/open, panel visibility, mobile viewport, no page errors. Executed via Playwright set_content after file navigation was blocked by browser policy. No native file navigation or That Open npm build verified.
- Next: finish F001 canonical model; move parametric opening behavior into F003 model adapter and port UI to shared React/That Open viewport. Verify dependency resolution, lockfile, licenses and browser build. All preview output remains NOT CHECKED.

- v1.0.3: standalone orbit camera fix verified in headless Chromium; production That Open build remains unverified.

- v1.0.4: direct plan editing interaction preview tested in Chromium (see preview/README.md). Rectangular buildings and exterior wall openings only. F001/F003 remain gated; production modeling and engineering checks not validated.

- v1.0.5: free wall modeling and CAD commands implemented in standalone preview and tested in Chromium. Free plan floors/roof disabled; wall joints/supports unresolved. Production That Open adapter and calculation engine not validated.
