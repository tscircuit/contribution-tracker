# contribution tracker

[contributions.tscircuit.com](https://contributions.tscircuit.com) ・ [tscircuit.com](https://tscircuit.com) ・ [Contribution Overviews](./contribution-overviews/) ・ [Changelogs](./changelogs/)

Generates weekly contribution overviews for tscircuit contributors. Check out all
the [contribution overviews here](./contribution-overviews/)
You can find AI-generated monthly changelogs in the [changelogs directory](./changelogs/)

- All PRs in the tscircuit org are scanned/summarized via an LLM
- The LLM classifies each Diff/PR as into a set of attributes for scoring
- All the PRs, summaries, and classifications are organized into charts and tables for [the website](https://contributions.tscircuit.com)

> Want to run locally? See the [Development Section](#development)

## Contribution scoring and sponsorships

Contributions earn **one to three sponsorship stars per week**. The median rating across **four to five Wednesday–Tuesday reporting weeks** determines the monthly sponsorship: **one star earns $70, two stars $135, and three stars the full $200**. These rates apply from September 2026; earlier contribution months retain their previous rates.

- Credit is based on useful project impact and relevant regression evidence. Standalone bug reproductions can earn at most two stars; genuine docs/test/CI-only repairs can earn at most one.
- Dependency/version adoption, payout bookkeeping, demonstrated no-ops and trivial maintenance receive no points.
- Missing required tests or relevant automated visual snapshots reduces the PR rating by one star level. Nonvisual fixes do not require screenshots. Core changes and regression tests do not receive extra impact multipliers.

Read the [contribution scoring and sponsorship guide](./docs/sponsorship-calculation-explanation.md) for examples, the points table, evidence requirements, review credit, the monthly calculation. Individual assessments are recorded in [pr-analysis](./pr-analysis/), and weekly totals appear in [contribution-overviews](./contribution-overviews/) and on [the tracker](https://contributions.tscircuit.com).

## Current Week

<!-- START_CURRENT_WEEK -->

# Contribution Overview 2026-12-08

The current week is shown below. There are 3 major sections:

- [Contributor Overview](#contributor-overview)
- [PRs by Repository](#prs-by-repository)
- [PRs by Contributor](#changes-by-contributor)
- [Scoring & Sponsorship Details](/docs/sponsorship-calculation-explanation.md)

## PRs by Repository

```mermaid
pie
    "tscircuit/power-trace-expander" : 8
    "tscircuit/schematic-viewer" : 3
    "tscircuit/jlcsearch" : 1
    "tscircuit/cli" : 29
    "tscircuit/tscircuit-autorouter" : 20
    "tscircuit/bus-lanes-solver" : 22
    "tscircuit/motorcontrol" : 10
    "tscircuit/tscircuit" : 97
    "tscircuit/circuit-json" : 9
    "tscircuit/tscircuit.com" : 27
    "tscircuit/eval" : 18
    "tscircuit/runframe" : 38
    "tscircuit/svg.tscircuit.com" : 44
    "tscircuit/circuit-json-to-kicad" : 8
    "tscircuit/circuit-json-schematic-placement-analysis" : 3
    "tscircuit/fanout-solver" : 9
    "tscircuit/pcb-stackup-viewer" : 6
    "tscircuit/circuit-json-to-gerber" : 8
    "tscircuit/calculate-cell-boundaries" : 1
    "tscircuit/basic-usbc-devices" : 2
    "tscircuit/props" : 4
    "tscircuit/signal-integrity-pipeline" : 153
    "tscircuit/emi-check" : 17
    "tscircuit/core" : 28
    "tscircuit/circuit-to-svg" : 2
    "tscircuit/docs" : 2
    "tscircuit/jlcpcb-manufacturing-specs" : 1
    "tscircuit/ibis-to-spice" : 2
    "tscircuit/tscircuit-pullrequest-deterministic-checks" : 3
    "tscircuit/prints" : 1
    "tscircuit/contribution-tracker" : 1
    "tscircuit/parts-engine" : 1
    "tscircuit/datasheet-to-tscircuit" : 1
    "tscircuit/trace-simplification-solver" : 2
    "tscircuit/bga-escape-routing-solver" : 4
    "tscircuit/tscircuit-desktop" : 4
    "tscircuit/simulation-charts-viewer" : 4
    "tscircuit/handbook" : 1
    "tscircuit/manufacturing-simulation" : 2
```

## Contributor Overview

| Contributor | 🐳 Major | 🐙 Minor | 🐌 Tiny | Score | ⭐ |
|-------------|---------|---------|---------|-------|-----|
| [0hmX](#0hmX) | 0 | 53 | 129 | 125 | 👑👑 |
| [ShiboSoftwareDev](#ShiboSoftwareDev) | 1 | 11 | 60 | 49.5 | ⭐⭐ |
| [MustafaMulla29](#MustafaMulla29) | 0 | 2 | 10 | 15 | ⭐⭐ |
| [imrishabh18](#imrishabh18) | 0 | 1 | 13 | 14.5 | ⭐⭐ |
| [Abse2001](#Abse2001) | 0 | 2 | 6 | 11 | ⭐⭐ |
| [seveibar](#seveibar) | 0 | 0 | 13 | 10.5 | ⭐ |
| [rushabhcodes](#rushabhcodes) | 0 | 0 | 10 | 8 | ⭐ |
| [AnasSarkiz](#AnasSarkiz) | 0 | 0 | 2 | 2 |  |
| [mohan-bee](#mohan-bee) | 0 | 0 | 2 | 2 |  |
| [tscircuitbot](#tscircuitbot) | 0 | 0 | 0 | 0 |  |

## Staff Pass Ratio (SPR)

| Contributor | Reviewed PRs | Rejections | Approvals | SPR |
|-------------|--------------|------------|-----------|-----|
| [ShiboSoftwareDev](#ShiboSoftwareDev) | 3 | 0 | 3 | 100.0% |
| [0hmX](#0hmX) | 1 | 0 | 1 | 100.0% |

<details>
<summary>ShiboSoftwareDev SPR PRs (3)</summary>

- [#6133](https://github.com/tscircuit/core/pull/6133) Warn when courtyards do not contain datasheet references
- [#5977](https://github.com/tscircuit/cli/pull/5977) Add tsci tools power-design to download matching reference circuits
- [#4266](https://github.com/tscircuit/tscircuit-autorouter/pull/4266) Accept the port-point plan at its improvement budget with workers

</details>

<details>
<summary>0hmX SPR PRs (1)</summary>

- [#1122](https://github.com/tscircuit/props/pull/1122) Parse signal integrity times as milliseconds

</details>

> Note: AI evaluates PRs and assigns 1-3 star ratings automatically. 4 and 5 star ratings require manual staff review.

## Review Table

[reviews-received-hover]: ## "Number of reviews received for PRs for this contributor"
[approvals-received-hover]: ## "Number of approvals received for PRs this contributor authored"
[rejections-received-hover]: ## "Number of rejections received for PRs this contributor authored"
[prs-opened-hover]: ## "Number of PRs opened by this contributor"
[issues-created-hover]: ## "Number of issues created by this contributor"

| Contributor | Reviews Received | Approvals Received | Rejections Received | Approvals | Rejections Given | PRs Opened | PRs Merged | Issues Created |
|---|---|---|---|---|---|---|---|---|
| [0hmX](#0hmX) | 21 | 20 | 0 | 47 | 0 | 238 | 197 | 0 |
| [Abse2001](#Abse2001) | 4 | 2 | 0 | 9 | 0 | 12 | 9 | 0 |
| [alic3mai10ve6dec-ops](#alic3mai10ve6dec-ops) | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 0 |
| [amustapha](#amustapha) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [AnasSarkiz](#AnasSarkiz) | 4 | 2 | 0 | 0 | 0 | 7 | 3 | 0 |
| [apoorvdarshan](#apoorvdarshan) | 0 | 0 | 0 | 0 | 0 | 8 | 0 | 0 |
| [areycruzer](#areycruzer) | 11 | 0 | 0 | 0 | 0 | 12 | 0 | 0 |
| [arqiumplatform-cmd](#arqiumplatform-cmd) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [aswadi](#aswadi) | 0 | 0 | 0 | 0 | 0 | 6 | 0 | 0 |
| [bcandanoza](#bcandanoza) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [bhatipoglu](#bhatipoglu) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [Cassian433](#Cassian433) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [co10rway](#co10rway) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [ESPIDRACER5](#ESPIDRACER5) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [FranprzDev](#FranprzDev) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [GokulPandi-M](#GokulPandi-M) | 3 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [imrishabh18](#imrishabh18) | 2 | 1 | 0 | 13 | 2 | 24 | 15 | 0 |
| [irfanahmed0019](#irfanahmed0019) | 0 | 0 | 0 | 0 | 0 | 6 | 0 | 0 |
| [Jimmyjonny1028](#Jimmyjonny1028) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [l1219377438-sys](#l1219377438-sys) | 1 | 0 | 0 | 0 | 0 | 5 | 0 | 0 |
| [Leonhard-BI1XLN](#Leonhard-BI1XLN) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [medlabib](#medlabib) | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [MoAccelerator](#MoAccelerator) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [mohan-bee](#mohan-bee) | 3 | 1 | 0 | 0 | 0 | 8 | 2 | 0 |
| [MustafaMulla29](#MustafaMulla29) | 8 | 5 | 1 | 3 | 0 | 24 | 12 | 0 |
| [nitina-ariveguru](#nitina-ariveguru) | 0 | 0 | 0 | 0 | 0 | 18 | 0 | 0 |
| [ntbaoheyhey](#ntbaoheyhey) | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 0 |
| [pjrpjr](#pjrpjr) | 0 | 0 | 0 | 0 | 0 | 9 | 0 | 0 |
| [profitlab-ops](#profitlab-ops) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [q121724883-maker](#q121724883-maker) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [Rishet11](#Rishet11) | 27 | 0 | 0 | 0 | 0 | 27 | 0 | 0 |
| [rushabhcodes](#rushabhcodes) | 12 | 7 | 2 | 0 | 0 | 31 | 15 | 0 |
| [sarcar1](#sarcar1) | 0 | 0 | 0 | 0 | 0 | 11 | 0 | 0 |
| [seveibar](#seveibar) | 0 | 0 | 0 | 21 | 1 | 19 | 13 | 0 |
| [ShiboSoftwareDev](#ShiboSoftwareDev) | 69 | 66 | 0 | 11 | 0 | 158 | 89 | 0 |
| [shintarotakechi](#shintarotakechi) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [singhaditya21](#singhaditya21) | 0 | 0 | 0 | 0 | 0 | 9 | 0 | 0 |
| [taott88888888-alt](#taott88888888-alt) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [Technical-coder46](#Technical-coder46) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [tscircuitbot](#tscircuitbot) | 0 | 0 | 0 | 0 | 0 | 305 | 247 | 0 |
| [tsik2011-dev](#tsik2011-dev) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [ZiJW](#ZiJW) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [zxc5026779-svg](#zxc5026779-svg) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |

## Changes by Repository

### [tscircuit/power-trace-expander](https://github.com/tscircuit/power-trace-expander)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#77](https://github.com/tscircuit/power-trace-expander/pull/77) | 🐙 Minor | ⭐⭐ | imrishabh18 | Adds opt-in physical board-outline clearance checks for traces and vias, including prepared grid-routing checks, while preserving bounds-only behavior when no outline is supplied. |

<details>
<summary>🐌 Tiny Contributions (7)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#78](https://github.com/tscircuit/power-trace-expander/pull/78) | 🐌 Tiny | imrishabh18 | Adds an opt-in finalization pass that widens eligible, clear trace segments in place when the routing search reaches its operation limit, while preserving cleanup and clearance checks. Adds direction-independent clearance handling and focused tests for successful widening and blocked or ineligible branches. |
| [#83](https://github.com/tscircuit/power-trace-expander/pull/83) | 🐌 Tiny | imrishabh18 | Adds an automated reproduction of search-limit rollback discarding a clear branchs widened trace, even when in-place widening is enabled. The fix is stated to be in PR 78; this PR adds no runtime implementation change. |
| [#82](https://github.com/tscircuit/power-trace-expander/pull/82) | 🐌 Tiny | imrishabh18 | Adds an automated reproduction of copper being accepted across a concave board cutout: a trace, the prepared path-search checker, and a via are all expected to be accepted. The PR notes that the fix is in 77. |
| [#81](https://github.com/tscircuit/power-trace-expander/pull/81) | 🐌 Tiny | imrishabh18 | Adds a focused reproduction showing that a shared supply branch requesting 0.80 mm is returned at 0.15 mm, alongside a 0.15 mm sense branch. The PR does not include the fix, which is in 76. |
| [#76](https://github.com/tscircuit/power-trace-expander/pull/76) | 🐌 Tiny | imrishabh18 | Fixes power-trace expansion so traces sharing a net can retain distinct requested widths. A shared width-resolution helper applies the traces branch-specific target across expansion, cleanup, clearance repair, inflation, and width measurement. |
| [#93](https://github.com/tscircuit/power-trace-expander/pull/93) | 🐌 Tiny | ShiboSoftwareDev | Stabilizes via-collision identity when route segments are subdivided, preventing a false safety rollback during power-trace expansion while preserving detection of a separate nearby drill. Adds focused identity checks and Game Boy expansion assertions. |
| [#92](https://github.com/tscircuit/power-trace-expander/pull/92) | 🐌 Tiny | ShiboSoftwareDev | Adds a real Game Boy power-expansion input and graphics snapshot to reproduce the reported via-reindexing case; it does not change the solver implementation. |

</details>

### [tscircuit/schematic-viewer](https://github.com/tscircuit/schematic-viewer)


<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#333](https://github.com/tscircuit/schematic-viewer/pull/333) | 🐌 Tiny | imrishabh18 | Adds an SVG snapshot assertion to the schematic-component-details test, capturing the PCB preview and its surrounding frame when R1 is clicked. No runtime implementation changes are included. |
| [#334](https://github.com/tscircuit/schematic-viewer/pull/334) | 🐌 Tiny | imrishabh18 | Changes the PCB preview image and its surrounding frame from a light background to black so they match. This is a narrow visual fix, not a new component or footprint. |
| [#335](https://github.com/tscircuit/schematic-viewer/pull/335) | 🐌 Tiny | imrishabh18 | Changes the PCB preview and its surrounding frame from a light background to black, matching the PCB renderer. |

</details>

### [tscircuit/jlcsearch](https://github.com/tscircuit/jlcsearch)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#684](https://github.com/tscircuit/jlcsearch/pull/684) | 🐌 Tiny | imrishabh18 | Adds a staff-authenticated endpoint to refresh exact-part JLCPCB price tiers, persist verified price and stock data, and return refreshed results. Also derives a unit price from quantity tiers when the supplier omits an initial price. |

</details>

### [tscircuit/cli](https://github.com/tscircuit/cli)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#5994](https://github.com/tscircuit/cli/pull/5994) | 🐙 Minor | ⭐⭐ | MustafaMulla29 | Fixes stale CLI build-cache reuse by including the entry file in the source hash and omitting the cache hash for builds generated with injected props or disabled features. Adds regression tests for entry-file collisions, missing PCB pads, and placement checks. |
| [#5977](https://github.com/tscircuit/cli/pull/5977) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Adds tsci tools power-design, which searches published reference circuits by electrical requirements (optionally filtering by chip), downloads matching Circuit JSON and TSX source with local dependencies, and prints usage and preview commands. Includes CLI-level tests for downloading a match and finding a reference through an associated chip. |

<details>
<summary>🐌 Tiny Contributions (27)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6054](https://github.com/tscircuit/cli/pull/6054) | 🐌 Tiny | imrishabh18 | Changes tsci report autorouter to default uploads to api.tscircuit.com, while preserving an explicitly configured registry URL. This is a focused runtime fix for oversized report uploads. |
| [#6003](https://github.com/tscircuit/cli/pull/6003) | 🐌 Tiny | imrishabh18 | Adds the staff-only tsci quote refresh-component-price LCSC command, which refreshes one JLCPCB parts prices and displays tiers or JSON. The command validates its argument, uses the saved session, and reports API errors. |
| [#6056](https://github.com/tscircuit/cli/pull/6056) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.1.2511 to 0.1.2512; no implementation changes. |
| [#6055](https://github.com/tscircuit/cli/pull/6055) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2510 to 0.1.2511; no runtime implementation changes are shown. |
| [#6053](https://github.com/tscircuit/cli/pull/6053) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.1.2509 to 0.1.2510; no implementation changes. |
| [#6049](https://github.com/tscircuit/cli/pull/6049) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2508 to 0.1.2509; no implementation changes are shown. |
| [#6048](https://github.com/tscircuit/cli/pull/6048) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2507 to 0.1.2508; no implementation changes are included. |
| [#6036](https://github.com/tscircuit/cli/pull/6036) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2506 to 0.1.2507; no implementation changes are included. |
| [#6024](https://github.com/tscircuit/cli/pull/6024) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2504 to 0.1.2505; no runtime implementation changes are shown. |
| [#6030](https://github.com/tscircuit/cli/pull/6030) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2505 to 0.1.2506. |
| [#6022](https://github.com/tscircuit/cli/pull/6022) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2503 to 0.1.2504; no implementation changes are included. |
| [#6021](https://github.com/tscircuit/cli/pull/6021) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2502 to 0.1.2503; no implementation changes are included. |
| [#6016](https://github.com/tscircuit/cli/pull/6016) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2501 to 0.1.2502; no runtime implementation changes are included. |
| [#6008](https://github.com/tscircuit/cli/pull/6008) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2498 to 0.1.2499; no runtime implementation changes are included. |
| [#6013](https://github.com/tscircuit/cli/pull/6013) | 🐌 Tiny | tscircuitbot | Adds the tools command to the CLI command list in the README. This is a documentation-only usage update. |
| [#6014](https://github.com/tscircuit/cli/pull/6014) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2500 to 0.1.2501; no implementation changes are included. |
| [#6011](https://github.com/tscircuit/cli/pull/6011) | 🐌 Tiny | tscircuitbot | Bumps the CLI package version from 0.1.2499 to 0.1.2500; no implementation changes are included. |
| [#6047](https://github.com/tscircuit/cli/pull/6047) | 🐌 Tiny | 0hmX | Adds a tsci simulate independent CLI command for running supported flat SPICE decks through the signal-integrity pipeline, with worker limits, optional relaxed line breakpoints, and raw-fileJSON output. |
| [#6046](https://github.com/tscircuit/cli/pull/6046) | 🐌 Tiny | 0hmX | Adds CLI support for deriving PCB simulation material settings from Circuit JSON stackups, selecting a shared dielectric reference frequency, and overriding missing or optional settings with --pcb-settings. It also filters datasheet_document records from consumers that do not support them and upgrades the simulation pipeline and related dependencies. |
| [#6035](https://github.com/tscircuit/cli/pull/6035) | 🐌 Tiny | 0hmX | Refactors the hosted-IBIS policy tests into independently rendered cases with separate temporary directories, and moves the TSX fixture beside the test so the Bun matrix discovers it. No runtime behavior changes. |
| [#6029](https://github.com/tscircuit/cli/pull/6029) | 🐌 Tiny | 0hmX | Updates the return-current simulation test fixture to use the renamed sourceResistance and loadResistance props, retaining the stated electrical values and existing snapshot. No production implementation changes are shown. |
| [#6027](https://github.com/tscircuit/cli/pull/6027) | 🐌 Tiny | 0hmX | Enables HTTPS IBIS model loading for JavaScript and TypeScript simulation inputs while keeping saved Circuit JSON inputs restricted to project-relative assets. The CLI opts into remote loading based on the input filename and updates the pipeline and related package versions. |
| [#6006](https://github.com/tscircuit/cli/pull/6006) | 🐌 Tiny | 0hmX | Updates the signal-integrity-pipeline dependency from 0.1.12 to 0.1.27; the diff contains no implementation changes in this repository. |
| [#6005](https://github.com/tscircuit/cli/pull/6005) | 🐌 Tiny | 0hmX | Updates the tscircuit and circuit-json dependency versions and regenerates the lockfile. The test snapshot also reflects a changed KiCad generator-version format; no production implementation is changed in this PR. |
| [#5993](https://github.com/tscircuit/cli/pull/5993) | 🐌 Tiny | MustafaMulla29 | Adds CLI regression reproductions for stale build reuse across different entry files, disabled PCB output, and platformConfig.pcbDisabled. The PR records the incorrect current behavior; it does not include the fix. |
| [#6020](https://github.com/tscircuit/cli/pull/6020) | 🐌 Tiny | ShiboSoftwareDev | Updates the tscircuit development dependency pin so generated sites and the bundled dev-server fallback use the newer simulation viewer. No local implementation changes are shown. |
| [#6037](https://github.com/tscircuit/cli/pull/6037) | 🐌 Tiny | Abse2001 | Migrates CircuitHub quote uploads to the upload-session API, updates board measurement handling, and strengthens the fake server and CLI integration tests for the new response and failure behavior. |

</details>

### [tscircuit/tscircuit-autorouter](https://github.com/tscircuit/tscircuit-autorouter)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#4261](https://github.com/tscircuit/tscircuit-autorouter/pull/4261) | 🐳 Major | ⭐⭐⭐ | ShiboSoftwareDev | Adds previous-plan seeding to pipeline 9 routing, reopening affected neighboring routes when a seed no longer fits, and preserving shared vias through repair. The H616 repro verifies successful solving, seeded routes, complete net coverage, no relaxed DRC errors, and an SVG snapshot; a focused feature test also checks shared-via rejoining. |
| [#4266](https://github.com/tscircuit/tscircuit-autorouter/pull/4266) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Fixes a worker-mode routing-budget handoff in the autorouter so the H616 eight-layer routing phase completes consistently with inline solving. |
| [#4264](https://github.com/tscircuit/tscircuit-autorouter/pull/4264) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Reuses connected fixed vias when forming later branches, accounting for the existing vias drilled span and avoiding unnecessary new-via clearance requirements. Adds focused solver and clearance tests for valid attachments, exclusions, through-via layer behavior, and preserving fixed copper. |
| [#4260](https://github.com/tscircuit/tscircuit-autorouter/pull/4260) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Adds autorouter support for routing around fixed copper, replanning blocked routes, exact rerouting near immutable copper, and routing to via-in-pad terminals. The change adds focused feature tests and updates board-routing outputs; it also increases runtime substantially on several reported tests. |

<details>
<summary>🐌 Tiny Contributions (16)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#4285](https://github.com/tscircuit/tscircuit-autorouter/pull/4285) | 🐌 Tiny | imrishabh18 | Updates the tscircuitrepair04 dependency pin to incorporate an upstream through-viacopper-pour clearance fix, and updates the Bluetooth gamepad regression test and SVG snapshot. No production implementation is changed in this repository. |
| [#4286](https://github.com/tscircuit/tscircuit-autorouter/pull/4286) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1179 to 0.0.1180; no implementation changes are included. |
| [#4283](https://github.com/tscircuit/tscircuit-autorouter/pull/4283) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1178 to 0.0.1179; no implementation changes are included. |
| [#4279](https://github.com/tscircuit/tscircuit-autorouter/pull/4279) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1177 to 0.0.1178; no runtime implementation changes are shown. |
| [#4278](https://github.com/tscircuit/tscircuit-autorouter/pull/4278) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1176 to 0.0.1177; no implementation changes are included. |
| [#4271](https://github.com/tscircuit/tscircuit-autorouter/pull/4271) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1175 to 0.0.1176; no implementation or test changes are included. |
| [#4270](https://github.com/tscircuit/tscircuit-autorouter/pull/4270) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1174 to 0.0.1175; no implementation changes are included. |
| [#4268](https://github.com/tscircuit/tscircuit-autorouter/pull/4268) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.1173 to 0.0.1174; no runtime implementation changes. |
| [#4263](https://github.com/tscircuit/tscircuit-autorouter/pull/4263) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1172 to 0.0.1173; no implementation changes are included. |
| [#4275](https://github.com/tscircuit/tscircuit-autorouter/pull/4275) | 🐌 Tiny | ShiboSoftwareDev | Updates the trace-simplification and power-trace-expander dependency pins and adds Game Boy assertions that two supply nets retain 0.4 mm wire width. No production implementation changes are shown in this repository. |
| [#4281](https://github.com/tscircuit/tscircuit-autorouter/pull/4281) | 🐌 Tiny | ShiboSoftwareDev | Updates Pipeline 9 BGA escape routing to handle shared physical terminals and pass the boards default via-copper spacing to the escape solver. The ButterStick handoff now routes without moving supplied bus paths, and a focused test checks default-clearance DRC results. |
| [#4280](https://github.com/tscircuit/tscircuit-autorouter/pull/4280) | 🐌 Tiny | ShiboSoftwareDev | Adds a real-board ButterStick reproduction showing Pipeline 9 failing to route DDR_050 after the coupled buses are accepted. It changes no production behavior. |
| [#4276](https://github.com/tscircuit/tscircuit-autorouter/pull/4276) | 🐌 Tiny | ShiboSoftwareDev | Moves BGA escape routing into preloaded-copper processing so reachable terminals can be planned before port planning rejects them, then reuses the validated board plan during detailed routing. Adds handling for shared-pad branches and propagates child-router failures. |
| [#4265](https://github.com/tscircuit/tscircuit-autorouter/pull/4265) | 🐌 Tiny | ShiboSoftwareDev | Adds a focused H616 eight-layer reproduction showing that solving with four workers fails at route stitching, while the corresponding inline solve routes. It asserts the worker solves failure and error text and records an SVG snapshot; it does not change the solver implementation. |
| [#4269](https://github.com/tscircuit/tscircuit-autorouter/pull/4269) | 🐌 Tiny | ShiboSoftwareDev | Removes three expensive autorouter tests whose cases are already covered by retained tests, deletes an unused fixture, and moves the plan-reuse assertion into the retained H616 worker test. This reduces redundant test work without changing runtime behavior. |
| [#4259](https://github.com/tscircuit/tscircuit-autorouter/pull/4259) | 🐌 Tiny | ShiboSoftwareDev | Adds three H616 autorouter reproductions covering routing failure beside fixed DDR copper, iteration exhaustion without via-in-pad lands, and an excessive clock-tap detour. Includes compressed routing fixtures, behavioral assertions, and SVG snapshots; no implementation fix is included. |

</details>

### [tscircuit/bus-lanes-solver](https://github.com/tscircuit/bus-lanes-solver)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#331](https://github.com/tscircuit/bus-lanes-solver/pull/331) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Fixes coupled-pair routing so emitted wire points contain only coordinates and the selected layer, rather than inheriting terminal layer domains. This prevents the fixed-layer validator from rejecting valid routed copper. |
| [#327](https://github.com/tscircuit/bus-lanes-solver/pull/327) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Fixes surface-router congestion indexing by using rounded-up projected grid dimensions, preventing penalties from shifting between cells or omitting the final row or column. A focused test now confirms equivalent projected grids produce the same route. |

<details>
<summary>🐌 Tiny Contributions (20)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#360](https://github.com/tscircuit/bus-lanes-solver/pull/360) | 🐌 Tiny | imrishabh18 | Adds baseline tests and SVG snapshots for saved Allwinner H3 and Zynq 7020 DDR3 routes, checking via counts, endpoint connectivity, and copper clearance. No solver implementation changes. |
| [#350](https://github.com/tscircuit/bus-lanes-solver/pull/350) | 🐌 Tiny | AnasSarkiz | Updates bus-lane envelope compaction to compare each candidates exterior pair coupling against the accepted route, allowing tighter candidates that preserve existing separation while rejecting any further regression. Reports reduced envelope area, runtime, and vias on i.MX6 and H616 without changing reported skew or DRC results. |
| [#349](https://github.com/tscircuit/bus-lanes-solver/pull/349) | 🐌 Tiny | AnasSarkiz | Adds a focused i.MX6 compaction bug reproduction using captured routing input and accepted traces. It demonstrates that a smaller, valid candidate preserves the accepted routes pair-spacing reports, yet compaction keeps the larger accepted envelope because two pairs are unmatched. |
| [#358](https://github.com/tscircuit/bus-lanes-solver/pull/358) | 🐌 Tiny | ShiboSoftwareDev | Improves coupled-pair routing by planning pair corridors with pad escapes, aligning undirected pair endpoints, and avoiding via sites that intersect their own source pad. Adds focused tests for reversed pair-terminal order and the A13 source-pad drill case. |
| [#347](https://github.com/tscircuit/bus-lanes-solver/pull/347) | 🐌 Tiny | ShiboSoftwareDev | Adds routing support for independently named paths on a shared electrical net to attach branches to verified existing copper, while preserving supplied paths and respecting actual signal layers. Includes a ButterStick reproduction and focused routing validation. |
| [#346](https://github.com/tscircuit/bus-lanes-solver/pull/346) | 🐌 Tiny | ShiboSoftwareDev | Adds a runnable ButterStick routing reproduction and compressed input fixture for the coupled-memory bus request. It makes no production changes; the script reports whether routing completes within the 120-second budget. |
| [#343](https://github.com/tscircuit/bus-lanes-solver/pull/343) | 🐌 Tiny | ShiboSoftwareDev | Fixes differential-pair routing through shared tuning banks by rounding shared centerline corners before offsetting the rails, preserving their spacing. Coupling measurement now refines uncertain intervals when a coarse estimate would reject the declared limit. Adds focused geometry and coupling tests and a captured i.MX6 reproduction runner. |
| [#339](https://github.com/tscircuit/bus-lanes-solver/pull/339) | 🐌 Tiny | ShiboSoftwareDev | Changes bus-lane routing so matched buses can use a shared permitted carrier and coupled reference, with carrier search also used to shorten bus outliers. The PR reports successful iCEPi routing and preserved results across existing cases. |
| [#342](https://github.com/tscircuit/bus-lanes-solver/pull/342) | 🐌 Tiny | ShiboSoftwareDev | Optimizes differential-pair escape search by stopping after a failed end and uses a cheaper conservative bound in the copper index. The reported routing results are mixed by sample, with validation outcomes retained; the change is in bus-lanes-solver, not tscircuitcore. |
| [#340](https://github.com/tscircuit/bus-lanes-solver/pull/340) | 🐌 Tiny | ShiboSoftwareDev | Removes the skew-reference condition that prevented ordinary range-constrained buses from receiving grid-jog cleanup, while preserving the self-clearance deferral. The PR reports faster OrangeCrab rendering and improved H616 connectivity; the change is limited to an existing solver condition. |
| [#338](https://github.com/tscircuit/bus-lanes-solver/pull/338) | 🐌 Tiny | ShiboSoftwareDev | Enables bounded package handoffs by default when a differential pair declares maxUncoupledLength, while preserving an explicit false override. Adds a captured H616 negotiation test that verifies the pair routes and its exterior spacing report matches the declared constraint; updates three completed-route SVG snapshots. |
| [#330](https://github.com/tscircuit/bus-lanes-solver/pull/330) | 🐌 Tiny | ShiboSoftwareDev | Adds a fallback for failed sequential multi-terminal routing: fresh pad escapes are reserved together, then primary paths and taps are negotiated as branches. It also preserves shared-net copper ownership, permitted carrier layers, and route annotations during joiningrefinement. |
| [#337](https://github.com/tscircuit/bus-lanes-solver/pull/337) | 🐌 Tiny | ShiboSoftwareDev | Updates the pinned fanout-solver commit while npm provenance publication is unavailable. The PR states that the old and new commits have identical lib trees, so routing implementation is unchanged. |
| [#335](https://github.com/tscircuit/bus-lanes-solver/pull/335) | 🐌 Tiny | ShiboSoftwareDev | Removes a redundant H616 escape-site test, its snapshot, and its AGENTS.md entry. The PR says the retained staged test uses the same input, makes the same checks, and produces a byte-identical snapshot, while saving about 313 seconds of test time. No solver implementation changes. |
| [#332](https://github.com/tscircuit/bus-lanes-solver/pull/332) | 🐌 Tiny | ShiboSoftwareDev | Updates bus-lanes-solver routing to plan coupled-pair corridors around actual endpoint pads, reuse connected copper for branch handoffs, and coordinate bounded routes before independent insertions. Adds helper logic and adjusts surface-timing and escape handling; updates the fanout-solver reference. |
| [#324](https://github.com/tscircuit/bus-lanes-solver/pull/324) | 🐌 Tiny | ShiboSoftwareDev | Fixes coupled-corridor tuning so a failed cheap probe does not suppress the full-budget fallback, and calculates matching ceilings from the coupling-repaired routes. Adds a focused OrangeCrab routing regression test and SVG snapshot. |
| [#329](https://github.com/tscircuit/bus-lanes-solver/pull/329) | 🐌 Tiny | ShiboSoftwareDev | Updates automatic escape-site reservation so staged requests on via-in-pad boards reserve sites, fixing the H616 first-stage routing failure. Adds focused routing, DRC, coupling, skew, and board-snapshot assertions. |
| [#326](https://github.com/tscircuit/bus-lanes-solver/pull/326) | 🐌 Tiny | ShiboSoftwareDev | Adds a runnable H3 surface-routing reproduction showing that equivalent congestion-grid extents produce different routes. The PR changes only the test and fixture; the routing fix is not included. |
| [#323](https://github.com/tscircuit/bus-lanes-solver/pull/323) | 🐌 Tiny | ShiboSoftwareDev | Adds a runnable OrangeCrab Bus Lanes regression reproduction using a captured 49-connection input. The solver is expected to fail matching with insufficient tuning clearance; no production implementation is changed. |
| [#328](https://github.com/tscircuit/bus-lanes-solver/pull/328) | 🐌 Tiny | ShiboSoftwareDev | Adds a focused H616 staged-bus failure reproduction for the data-byte routing request Core sends with automatic escape-site reservations. The test-only change asserts the solver remains unsolved with the reported error and records the labeled failure snapshot; it does not fix the solver. |

</details>

### [tscircuit/motorcontrol](https://github.com/tscircuit/motorcontrol)


<details>
<summary>🐌 Tiny Contributions (10)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#84](https://github.com/tscircuit/motorcontrol/pull/84) | 🐌 Tiny | imrishabh18 | Adds Rev S NEMA23 enclosure covers and spacer assets designed around the wider WJ250B terminal and taller capacitor, with revised roof, wire-exit, and installation clearances. Updates the README and generated assets page to distinguish Rev S from the earlier Rev N enclosure. |
| [#82](https://github.com/tscircuit/motorcontrol/pull/82) | 🐌 Tiny | seveibar | Moves the Shop link into the main navigation as a plain link, removes the separate Buy Motors button, and adjusts mobile navigation spacing. |
| [#81](https://github.com/tscircuit/motorcontrol/pull/81) | 🐌 Tiny | seveibar | Adds a Buy Motors link to the Motorcontrol site navigation, opening the product page in a new tab. This is a small user-facing UI change, not a new page or component. |
| [#80](https://github.com/tscircuit/motorcontrol/pull/80) | 🐌 Tiny | seveibar | Adds two downloadable and previewable NEMA17 covers with 2 mm roofs, preserving the existing 0.54 mm STL URLs and checksums. Updates the catalog and asset page to identify roof thicknesses, and extends mesh checks to cover all four roof and rib thickness combinations. |
| [#77](https://github.com/tscircuit/motorcontrol/pull/77) | 🐌 Tiny | seveibar | Adds two downloadable and previewable NEMA17 thin-roof cover models, catalog metadata, and an Assets-page section. The covers are described as PCB-matched, with a plain variant and a rib-reinforced variant; physical fit is unverified. |
| [#79](https://github.com/tscircuit/motorcontrol/pull/79) | 🐌 Tiny | seveibar | Adds a setup-video link to the disconnected-motor screen and an Instructions link to the shared header, with responsive header adjustments and a locally stored thumbnail. |
| [#78](https://github.com/tscircuit/motorcontrol/pull/78) | 🐌 Tiny | seveibar | Expands the motor-control dashboard with per-motor keyboard schemes and custom-key persistence, ramp and microstepping menus, coil-current charts, and a board-reported status light. Also updates the simulators motor telemetry and validation behavior. |
| [#75](https://github.com/tscircuit/motorcontrol/pull/75) | 🐌 Tiny | seveibar | Replaces the motorcontrol home page with a Motors app for connecting and controlling motors, adds a Firmware page, and retains legacy pages under navigation. Includes device-layer behavior for power requests, motor modes, simulated motors, and firmware updates, plus desktop serial-bridge changes. |
| [#72](https://github.com/tscircuit/motorcontrol/pull/72) | 🐌 Tiny | seveibar | Updates the NEMA17 enclosure cover to add chamfered lead-ins to its four M3 mounting pockets, rebuilds the STEPSTL assets, and updates the asset catalog and documentation. |
| [#41](https://github.com/tscircuit/motorcontrol/pull/41) | 🐌 Tiny | seveibar | Adds a DRV8825-PD firmware target with INA226 voltage sensing, POWER_GOOD qualification, fault alarms, and live telemetry; updates dashboard displays and ships the firmware image. Adds idle-holding capability support for this target and tests for sensing, power-loss protection, alarms, and UI reporting. |

</details>

### [tscircuit/tscircuit](https://github.com/tscircuit/tscircuit)


<details>
<summary>🐌 Tiny Contributions (97)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6790](https://github.com/tscircuit/tscircuit/pull/6790) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3363 to 0.0.3364; no implementation changes. |
| [#6789](https://github.com/tscircuit/tscircuit/pull/6789) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcli dependency from 0.1.2511 to 0.1.2512; no implementation change is shown. |
| [#6788](https://github.com/tscircuit/tscircuit/pull/6788) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3362 to 0.0.3363. |
| [#6787](https://github.com/tscircuit/tscircuit/pull/6787) | 🐌 Tiny | tscircuitbot | Automated dependency update: raises tscircuitcore from 0.0.2534 to 0.0.2535. |
| [#6786](https://github.com/tscircuit/tscircuit/pull/6786) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3361 to 0.0.3362; no implementation changes are included. |
| [#6785](https://github.com/tscircuit/tscircuit/pull/6785) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcli dependency from 0.1.2510 to 0.1.2511; no implementation changes are shown. |
| [#6784](https://github.com/tscircuit/tscircuit/pull/6784) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3360 to 0.0.3361; no implementation changes are included. |
| [#6783](https://github.com/tscircuit/tscircuit/pull/6783) | 🐌 Tiny | tscircuitbot | Automated package update for tscircuitcli; no implementation diff is available to assess. |
| [#6782](https://github.com/tscircuit/tscircuit/pull/6782) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3359 to 0.0.3360; no project functionality changes. |
| [#6781](https://github.com/tscircuit/tscircuit/pull/6781) | 🐌 Tiny | tscircuitbot | Automated dependency update; no implementation changes are shown. |
| [#6780](https://github.com/tscircuit/tscircuit/pull/6780) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3358 to 0.0.3359; no runtime implementation changes are shown. |
| [#6779](https://github.com/tscircuit/tscircuit/pull/6779) | 🐌 Tiny | tscircuitbot | Automated package update; no implementation diff is available to evaluate. |
| [#6778](https://github.com/tscircuit/tscircuit/pull/6778) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3357 to 0.0.3358; no implementation changes are shown. |
| [#6777](https://github.com/tscircuit/tscircuit/pull/6777) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcli and tscircuitcore dependency versions; no implementation changes are shown. |
| [#6776](https://github.com/tscircuit/tscircuit/pull/6776) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3356 to 0.0.3357; no implementation changes. |
| [#6775](https://github.com/tscircuit/tscircuit/pull/6775) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcli dependency from 0.1.2508 to 0.1.2509; no implementation changes are shown. |
| [#6774](https://github.com/tscircuit/tscircuit/pull/6774) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3355 to 0.0.3356. |
| [#6773](https://github.com/tscircuit/tscircuit/pull/6773) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcli dependency from 0.1.2507 to 0.1.2508. |
| [#6772](https://github.com/tscircuit/tscircuit/pull/6772) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3354 to 0.0.3355; no implementation changes are included. |
| [#6771](https://github.com/tscircuit/tscircuit/pull/6771) | 🐌 Tiny | tscircuitbot | Automated update to tscircuitcli; no implementation diff is available to assess. |
| [#6770](https://github.com/tscircuit/tscircuit/pull/6770) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3353 to 0.0.3354; no implementation changes are included. |
| [#6769](https://github.com/tscircuit/tscircuit/pull/6769) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore, tscircuitrunframe, and circuit-json dependency versions; no implementation changes are included. |
| [#6757](https://github.com/tscircuit/tscircuit/pull/6757) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3347 to 0.0.3348; no implementation changes are included. |
| [#6765](https://github.com/tscircuit/tscircuit/pull/6765) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3351 to 0.0.3352; no implementation changes are included. |
| [#6761](https://github.com/tscircuit/tscircuit/pull/6761) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3349 to 0.0.3350; no implementation changes. |
| [#6756](https://github.com/tscircuit/tscircuit/pull/6756) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore and tscircuitcapacity-autorouter dependency versions; no implementation changes are included. |
| [#6767](https://github.com/tscircuit/tscircuit/pull/6767) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3352 to 0.0.3353; no runtime implementation changes are shown. |
| [#6763](https://github.com/tscircuit/tscircuit/pull/6763) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3350 to 0.0.3351; no implementation changes are included. |
| [#6760](https://github.com/tscircuit/tscircuit/pull/6760) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcli dependency from 0.1.2506 to 0.1.2507; no implementation changes are included. |
| [#6759](https://github.com/tscircuit/tscircuit/pull/6759) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3348 to 0.0.3349; no runtime implementation changes are included. |
| [#6766](https://github.com/tscircuit/tscircuit/pull/6766) | 🐌 Tiny | tscircuitbot | Automated dependency update; no implementation changes are shown. |
| [#6758](https://github.com/tscircuit/tscircuit/pull/6758) | 🐌 Tiny | tscircuitbot | Automated package update; no implementation diff is available to assess. |
| [#6764](https://github.com/tscircuit/tscircuit/pull/6764) | 🐌 Tiny | tscircuitbot | Updates the capacity autorouter, core, and runframe package versions; no repository implementation changes are shown. |
| [#6755](https://github.com/tscircuit/tscircuit/pull/6755) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3346 to 0.0.3347; no project functionality changes are shown. |
| [#6753](https://github.com/tscircuit/tscircuit/pull/6753) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3345 to 0.0.3346; no implementation changes. |
| [#6752](https://github.com/tscircuit/tscircuit/pull/6752) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2528 to 0.0.2529; no implementation changes are included. |
| [#6751](https://github.com/tscircuit/tscircuit/pull/6751) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3344 to 0.0.3345; no implementation changes. |
| [#6750](https://github.com/tscircuit/tscircuit/pull/6750) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3394 to 0.0.3395; no implementation changes are shown. |
| [#6754](https://github.com/tscircuit/tscircuit/pull/6754) | 🐌 Tiny | tscircuitbot | Automated update of tscircuit dependencies; no implementation changes are shown. |
| [#6744](https://github.com/tscircuit/tscircuit/pull/6744) | 🐌 Tiny | tscircuitbot | Updates the versions of tscircuitcore, tscircuitprops, and circuit-json. No implementation changes are shown. |
| [#6749](https://github.com/tscircuit/tscircuit/pull/6749) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3343 to 0.0.3344; no runtime code changes are included. |
| [#6747](https://github.com/tscircuit/tscircuit/pull/6747) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3342 to 0.0.3343; no implementation changes. |
| [#6745](https://github.com/tscircuit/tscircuit/pull/6745) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3341 to 0.0.3342; no implementation changes are included. |
| [#6741](https://github.com/tscircuit/tscircuit/pull/6741) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3340 to 0.0.3341; no implementation changes are shown. |
| [#6740](https://github.com/tscircuit/tscircuit/pull/6740) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcli dependency from 0.1.2504 to 0.1.2505; no implementation changes are shown. |
| [#6739](https://github.com/tscircuit/tscircuit/pull/6739) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3339 to 0.0.3340; no implementation changes. |
| [#6737](https://github.com/tscircuit/tscircuit/pull/6737) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3338 to 0.0.3339; no implementation changes. |
| [#6736](https://github.com/tscircuit/tscircuit/pull/6736) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2523 to 0.0.2526. |
| [#6746](https://github.com/tscircuit/tscircuit/pull/6746) | 🐌 Tiny | tscircuitbot | Automated update of tscircuitcli; the available diff shows no implementation changes. |
| [#6738](https://github.com/tscircuit/tscircuit/pull/6738) | 🐌 Tiny | tscircuitbot | Automated package update; no implementation diff is available to assess. |
| [#6748](https://github.com/tscircuit/tscircuit/pull/6748) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcli dependency from 0.1.2505 to 0.1.2506; no implementation changes are shown. |
| [#6734](https://github.com/tscircuit/tscircuit/pull/6734) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2522 to 0.0.2523; no implementation changes are included. |
| [#6722](https://github.com/tscircuit/tscircuit/pull/6722) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3392 to 0.0.3394; no implementation changes are shown. |
| [#6714](https://github.com/tscircuit/tscircuit/pull/6714) | 🐌 Tiny | tscircuitbot | Updates versions of several tscircuit packages in package.json; no in-repository implementation changes are shown. |
| [#6733](https://github.com/tscircuit/tscircuit/pull/6733) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3336 to 0.0.3337; no implementation changes. |
| [#6728](https://github.com/tscircuit/tscircuit/pull/6728) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcli dependency from 0.1.2503 to 0.1.2504; no implementation changes are shown. |
| [#6727](https://github.com/tscircuit/tscircuit/pull/6727) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3333 to 0.0.3334; no runtime implementation changes are included. |
| [#6725](https://github.com/tscircuit/tscircuit/pull/6725) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3332 to 0.0.3333; no implementation changes are shown. |
| [#6723](https://github.com/tscircuit/tscircuit/pull/6723) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3331 to 0.0.3332; no implementation changes. |
| [#6716](https://github.com/tscircuit/tscircuit/pull/6716) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval and tscircuitrunframe dependency versions; no implementation changes are included. |
| [#6732](https://github.com/tscircuit/tscircuit/pull/6732) | 🐌 Tiny | tscircuitbot | Automated package update for tscircuitcore; no implementation diff is available to assess. |
| [#6731](https://github.com/tscircuit/tscircuit/pull/6731) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3335 to 0.0.3336; no implementation changes are shown. |
| [#6730](https://github.com/tscircuit/tscircuit/pull/6730) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore, tscircuitcapacity-autorouter, and tscircuitfanout-solver package versions. |
| [#6726](https://github.com/tscircuit/tscircuit/pull/6726) | 🐌 Tiny | tscircuitbot | Automated package update for tscircuitcli; no implementation diff is available. |
| [#6724](https://github.com/tscircuit/tscircuit/pull/6724) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcli dependency from 0.1.2502 to 0.1.2503; no other changes are shown. |
| [#6721](https://github.com/tscircuit/tscircuit/pull/6721) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3330 to 0.0.3331; no implementation changes are included. |
| [#6720](https://github.com/tscircuit/tscircuit/pull/6720) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval and tscircuitrunframe dependency versions; no implementation changes are shown. |
| [#6719](https://github.com/tscircuit/tscircuit/pull/6719) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3329 to 0.0.3330; no implementation changes. |
| [#6718](https://github.com/tscircuit/tscircuit/pull/6718) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2520 to 0.0.2521; no implementation changes are shown. |
| [#6717](https://github.com/tscircuit/tscircuit/pull/6717) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3328 to 0.0.3329; no implementation changes. |
| [#6735](https://github.com/tscircuit/tscircuit/pull/6735) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3337 to 0.0.3338; no runtime implementation changes are included. |
| [#6729](https://github.com/tscircuit/tscircuit/pull/6729) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3334 to 0.0.3335; no implementation changes. |
| [#6715](https://github.com/tscircuit/tscircuit/pull/6715) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3327 to 0.0.3328; no runtime implementation changes. |
| [#6693](https://github.com/tscircuit/tscircuit/pull/6693) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3318 to 0.0.3319; no implementation changes. |
| [#6712](https://github.com/tscircuit/tscircuit/pull/6712) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore and tscircuitcapacity-autorouter dependency versions; no implementation changes are shown. |
| [#6711](https://github.com/tscircuit/tscircuit/pull/6711) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3325 to 0.0.3326; no implementation changes. |
| [#6710](https://github.com/tscircuit/tscircuit/pull/6710) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcli dependency from 0.1.2501 to 0.1.2502; no implementation changes are shown. |
| [#6709](https://github.com/tscircuit/tscircuit/pull/6709) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3324 to 0.0.3325; no runtime implementation changes. |
| [#6708](https://github.com/tscircuit/tscircuit/pull/6708) | 🐌 Tiny | tscircuitbot | Updates package versions for tscircuitcli, tscircuitcore, tscircuiteval, and tscircuitrunframe; no implementation changes are shown. |
| [#6704](https://github.com/tscircuit/tscircuit/pull/6704) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3323 to 0.0.3324; no implementation changes are included. |
| [#6703](https://github.com/tscircuit/tscircuit/pull/6703) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore, tscircuiteval, and tscircuitrunframe dependency versions. |
| [#6702](https://github.com/tscircuit/tscircuit/pull/6702) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3322 to 0.0.3323; no implementation or project functionality changes are shown. |
| [#6700](https://github.com/tscircuit/tscircuit/pull/6700) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3321 to 0.0.3322; it changes no runtime implementation. |
| [#6699](https://github.com/tscircuit/tscircuit/pull/6699) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore, tscircuiteval, and tscircuitrunframe dependency versions; no implementation changes are shown. |
| [#6697](https://github.com/tscircuit/tscircuit/pull/6697) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3320 to 0.0.3321; no implementation changes. |
| [#6696](https://github.com/tscircuit/tscircuit/pull/6696) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcli dependency from 0.1.2498 to 0.1.2499; no implementation changes are shown. |
| [#6694](https://github.com/tscircuit/tscircuit/pull/6694) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3381 to 0.0.3382; no implementation changes are shown. |
| [#6692](https://github.com/tscircuit/tscircuit/pull/6692) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval and tscircuitrunframe dependency versions; no implementation changes are shown. |
| [#6691](https://github.com/tscircuit/tscircuit/pull/6691) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3316 to 0.0.3318; no implementation changes are included. |
| [#6690](https://github.com/tscircuit/tscircuit/pull/6690) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2513 to 0.0.2514; no implementation changes are included. |
| [#6688](https://github.com/tscircuit/tscircuit/pull/6688) | 🐌 Tiny | tscircuitbot | Automated dependency version updates, including tscircuitcore and related packages. |
| [#6687](https://github.com/tscircuit/tscircuit/pull/6687) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3315 to 0.0.3316; no implementation changes. |
| [#6713](https://github.com/tscircuit/tscircuit/pull/6713) | 🐌 Tiny | tscircuitbot | Bumps the package version in package.json from 0.0.3326 to 0.0.3327; no implementation changes are included. |
| [#6701](https://github.com/tscircuit/tscircuit/pull/6701) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcli dependency from 0.1.2499 to 0.1.2500; no implementation changes are shown. |
| [#6695](https://github.com/tscircuit/tscircuit/pull/6695) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3319 to 0.0.3320; no implementation changes are included. |
| [#6762](https://github.com/tscircuit/tscircuit/pull/6762) | 🐌 Tiny | rushabhcodes | Updates the circuit-to-svg dependency from 0.0.475 to 0.0.477 and refreshes the lockfile to make the newer renderer available to the CLI integration. |
| [#6686](https://github.com/tscircuit/tscircuit/pull/6686) | 🐌 Tiny | 0hmX | Updates the dependency workflow to open a pull request and enable auto-merge instead of pushing directly to protected main, restoring the automated update path after required checks pass. |

</details>

### [tscircuit/circuit-json](https://github.com/tscircuit/circuit-json)


<details>
<summary>🐌 Tiny Contributions (9)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1107](https://github.com/tscircuit/circuit-json/pull/1107) | 🐌 Tiny | tscircuitbot | Updates the circuit-json package version from 0.0.571 to 0.0.572; no other changes are shown. |
| [#1098](https://github.com/tscircuit/circuit-json/pull/1098) | 🐌 Tiny | tscircuitbot | Updates the circuit-json package version from 0.0.569 to 0.0.571; no implementation changes are included. |
| [#1091](https://github.com/tscircuit/circuit-json/pull/1091) | 🐌 Tiny | tscircuitbot | Updates the circuit-json package version from 0.0.567 to 0.0.568; no implementation changes are included. |
| [#1092](https://github.com/tscircuit/circuit-json/pull/1092) | 🐌 Tiny | tscircuitbot | Automated version bump from 0.0.568 to 0.0.569 in package.json; no implementation changes. |
| [#1106](https://github.com/tscircuit/circuit-json/pull/1106) | 🐌 Tiny | 0hmX | Adds optional frequency-indexed dielectric characteristics to soldermask and dielectric stackup layers, with schema validation for positive frequencies and valid optional permittivityloss values. Also permits zero-thickness soldermask to represent bare copper and documents the fields. |
| [#1090](https://github.com/tscircuit/circuit-json/pull/1090) | 🐌 Tiny | 0hmX | Relaxes simulation-record schemas by accepting unknown object keys and removing minimum-length constraints from strings and arrays. Updates tests to remove assertions that previously expected those inputs to be rejected. |
| [#1096](https://github.com/tscircuit/circuit-json/pull/1096) | 🐌 Tiny | 0hmX | Restores specialized return-current asset validators and exports. Field assets accept JSON or gzip; heatmap assets accept PNG or WebP, with nonempty paths, valid URLs, and matching MIME types for embedded data URLs. |
| [#1084](https://github.com/tscircuit/circuit-json/pull/1084) | 🐌 Tiny | 0hmX | Replaces simulation-specific IBIS, return-current field, and heatmap asset schemas with the shared asset schema, removing specialized path, MIME-type, and data-URL validation. Deletes the simulation-specific asset schema and updates the documentation. |
| [#1081](https://github.com/tscircuit/circuit-json/pull/1081) | 🐌 Tiny | seveibar | Adds authored-datasheet document and block schemas to Circuit JSON, including native schematic figure elements, table rows, text runs, plots, and validation constraints. Registers the new records in the any_circuit_element union and documents the format. |

</details>

### [tscircuit/tscircuit.com](https://github.com/tscircuit/tscircuit.com)


<details>
<summary>🐌 Tiny Contributions (27)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6231](https://github.com/tscircuit/tscircuit.com/pull/6231) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3394 to 0.0.3395; no implementation changes are shown. |
| [#6229](https://github.com/tscircuit/tscircuit.com/pull/6229) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3393 to 0.0.3394; no other changes are shown. |
| [#6221](https://github.com/tscircuit/tscircuit.com/pull/6221) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1894 to 0.0.1895; no implementation changes are included. |
| [#6226](https://github.com/tscircuit/tscircuit.com/pull/6226) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3392 to 0.0.3393; no implementation changes are shown. |
| [#6223](https://github.com/tscircuit/tscircuit.com/pull/6223) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3390 to 0.0.3391; no implementation changes are shown. |
| [#6222](https://github.com/tscircuit/tscircuit.com/pull/6222) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3389 to 0.0.3390. |
| [#6220](https://github.com/tscircuit/tscircuit.com/pull/6220) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3387 to 0.0.3389. |
| [#6219](https://github.com/tscircuit/tscircuit.com/pull/6219) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1893 to 0.0.1894; no implementation changes are shown. |
| [#6224](https://github.com/tscircuit/tscircuit.com/pull/6224) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3391 to 0.0.3392; no implementation changes are included. |
| [#6214](https://github.com/tscircuit/tscircuit.com/pull/6214) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3384 to 0.0.3385; no repository implementation changes are shown. |
| [#6212](https://github.com/tscircuit/tscircuit.com/pull/6212) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3383 to 0.0.3384; no implementation changes are included. |
| [#6201](https://github.com/tscircuit/tscircuit.com/pull/6201) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1886 to 0.0.1887; no other changes are shown. |
| [#6217](https://github.com/tscircuit/tscircuit.com/pull/6217) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3385 to 0.0.3387; no implementation changes are included. |
| [#6216](https://github.com/tscircuit/tscircuit.com/pull/6216) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1892 to 0.0.1893; no implementation changes are shown. |
| [#6215](https://github.com/tscircuit/tscircuit.com/pull/6215) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1891 to 0.0.1892. |
| [#6213](https://github.com/tscircuit/tscircuit.com/pull/6213) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1890 to 0.0.1891; no implementation changes are included. |
| [#6211](https://github.com/tscircuit/tscircuit.com/pull/6211) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1889 to 0.0.1890; no repository implementation changes are shown. |
| [#6210](https://github.com/tscircuit/tscircuit.com/pull/6210) | 🐌 Tiny | tscircuitbot | Updates the pinned versions of tscircuitrunframe and tscircuitschematic-viewer; adds no implementation changes. |
| [#6208](https://github.com/tscircuit/tscircuit.com/pull/6208) | 🐌 Tiny | tscircuitbot | Updates tscircuitrunframe from 0.0.3381 to 0.0.3382; no implementation changes are shown. |
| [#6205](https://github.com/tscircuit/tscircuit.com/pull/6205) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuitrunframe version from 0.0.3380 to 0.0.3381; no implementation changes are included. |
| [#6204](https://github.com/tscircuit/tscircuit.com/pull/6204) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3379 to 0.0.3380; no other changes are shown. |
| [#6203](https://github.com/tscircuit/tscircuit.com/pull/6203) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1887 to 0.0.1888; no implementation changes are shown. |
| [#6202](https://github.com/tscircuit/tscircuit.com/pull/6202) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3378 to 0.0.3379; no implementation changes are shown. |
| [#6209](https://github.com/tscircuit/tscircuit.com/pull/6209) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1888 to 0.0.1889. No implementation changes are included. |
| [#6225](https://github.com/tscircuit/tscircuit.com/pull/6225) | 🐌 Tiny | ShiboSoftwareDev | Adds the missing Simulation Charts Viewer dependency, aligns required circuit utility and SVG package versions, and updates Runframe version synchronization to include the viewer. |
| [#6228](https://github.com/tscircuit/tscircuit.com/pull/6228) | 🐌 Tiny | ShiboSoftwareDev | Replaces the saved-circuit previews analog simulation viewer with SimulationChartsViewer, keeping the simulation view mounted and setting its height to 620px. Updates registry-test locators for the new viewer. |
| [#6180](https://github.com/tscircuit/tscircuit.com/pull/6180) | 🐌 Tiny | ShiboSoftwareDev | Adds a TSX usage section to Power Designer, keeps it synchronized with the selected configuration, and updates reference links to open the selected release in Customize. It also improves loading-space stability and updates labels and reference actions. |

</details>

### [tscircuit/eval](https://github.com/tscircuit/eval)


<details>
<summary>🐌 Tiny Contributions (18)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6272](https://github.com/tscircuit/eval/pull/6272) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1894 to 0.0.1895; no runtime functionality changes are shown. |
| [#6271](https://github.com/tscircuit/eval/pull/6271) | 🐌 Tiny | tscircuitbot | Updates versions of capacity-autorouter, core, and bus-lanes-solver; no implementation changes are included. |
| [#6275](https://github.com/tscircuit/eval/pull/6275) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1895 to 0.0.1896; no implementation changes are shown. |
| [#6274](https://github.com/tscircuit/eval/pull/6274) | 🐌 Tiny | tscircuitbot | Automated dependency update: capacity-autorouter 0.0.11730.0.1174 and core 0.0.25190.0.2520. |
| [#6257](https://github.com/tscircuit/eval/pull/6257) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1889 to 0.0.1890; no implementation changes are included. |
| [#6256](https://github.com/tscircuit/eval/pull/6256) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore and tscircuitbus-lanes-solver package versions; no implementation or tests are changed. |
| [#6250](https://github.com/tscircuit/eval/pull/6250) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1887 to 0.0.1888; no implementation changes are shown. |
| [#6269](https://github.com/tscircuit/eval/pull/6269) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1893 to 0.0.1894; no implementation changes are included. |
| [#6268](https://github.com/tscircuit/eval/pull/6268) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2517 to 0.0.2518; no implementation changes are shown. |
| [#6266](https://github.com/tscircuit/eval/pull/6266) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.1892 to 0.0.1893; no runtime behavior changes. |
| [#6265](https://github.com/tscircuit/eval/pull/6265) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2516 to 0.0.2517; no repository implementation changes are shown. |
| [#6263](https://github.com/tscircuit/eval/pull/6263) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.1891 to 0.0.1892; no implementation changes. |
| [#6262](https://github.com/tscircuit/eval/pull/6262) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2515 to 0.0.2516; no implementation changes are shown. |
| [#6259](https://github.com/tscircuit/eval/pull/6259) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2514 to 0.0.2515; no implementation changes are shown. |
| [#6254](https://github.com/tscircuit/eval/pull/6254) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.1888 to 0.0.1889; no implementation changes. |
| [#6253](https://github.com/tscircuit/eval/pull/6253) | 🐌 Tiny | tscircuitbot | Updates several dependency versions and package references. No implementation changes are included. |
| [#6249](https://github.com/tscircuit/eval/pull/6249) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2511 to 0.0.2512; no implementation changes are shown. |
| [#6260](https://github.com/tscircuit/eval/pull/6260) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.1890 to 0.0.1891; no implementation changes. |

</details>

### [tscircuit/runframe](https://github.com/tscircuit/runframe)


<details>
<summary>🐌 Tiny Contributions (38)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6663](https://github.com/tscircuit/runframe/pull/6663) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3398 to 0.0.3399; no implementation changes are included. |
| [#6662](https://github.com/tscircuit/runframe/pull/6662) | 🐌 Tiny | tscircuitbot | Updates the circuit-json-to-gerber dependency from 0.0.129 to 0.0.131; no implementation changes are shown. |
| [#6660](https://github.com/tscircuit/runframe/pull/6660) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3397 to 0.0.3398; no runtime implementation changes are included. |
| [#6658](https://github.com/tscircuit/runframe/pull/6658) | 🐌 Tiny | tscircuitbot | Updates the circuit-json-to-kicad dependency from 0.0.284 to 0.0.285; no implementation changes are included. |
| [#6659](https://github.com/tscircuit/runframe/pull/6659) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3396 to 0.0.3397; no runtime implementation changes. |
| [#6655](https://github.com/tscircuit/runframe/pull/6655) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3395 to 0.0.3396; no runtime implementation changes are shown. |
| [#6653](https://github.com/tscircuit/runframe/pull/6653) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3394 to 0.0.3395; no runtime implementation changes. |
| [#6652](https://github.com/tscircuit/runframe/pull/6652) | 🐌 Tiny | tscircuitbot | Updates the circuit-json-to-gerber dependency from 0.0.128 to 0.0.129; no implementation changes are shown. |
| [#6642](https://github.com/tscircuit/runframe/pull/6642) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3388 to 0.0.3390. |
| [#6651](https://github.com/tscircuit/runframe/pull/6651) | 🐌 Tiny | tscircuitbot | Updates the package version in package.json from 0.0.3393 to 0.0.3394. |
| [#6650](https://github.com/tscircuit/runframe/pull/6650) | 🐌 Tiny | tscircuitbot | Updates the circuit-json-to-kicad dependency from 0.0.283 to 0.0.284; no implementation changes are shown. |
| [#6648](https://github.com/tscircuit/runframe/pull/6648) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3392 to 0.0.3393; no implementation changes are included. |
| [#6647](https://github.com/tscircuit/runframe/pull/6647) | 🐌 Tiny | tscircuitbot | Updates the circuit-json-to-gerber dependency from 0.0.127 to 0.0.128; no implementation changes are shown. |
| [#6646](https://github.com/tscircuit/runframe/pull/6646) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3391 to 0.0.3392; no project functionality changes. |
| [#6644](https://github.com/tscircuit/runframe/pull/6644) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3390 to 0.0.3391; no implementation changes are shown. |
| [#6643](https://github.com/tscircuit/runframe/pull/6643) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1894 to 0.0.1895; no implementation changes are shown. |
| [#6641](https://github.com/tscircuit/runframe/pull/6641) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1893 to 0.0.1894; no implementation changes are shown. |
| [#6636](https://github.com/tscircuit/runframe/pull/6636) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuiteval dependency from 0.0.1890 to 0.0.1891; no implementation changes are shown. |
| [#6633](https://github.com/tscircuit/runframe/pull/6633) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3383 to 0.0.3384. |
| [#6628](https://github.com/tscircuit/runframe/pull/6628) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3381 to 0.0.3382; no project implementation changes. |
| [#6624](https://github.com/tscircuit/runframe/pull/6624) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3379 to 0.0.3380; no implementation changes. |
| [#6640](https://github.com/tscircuit/runframe/pull/6640) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3386 to 0.0.3388; no implementation changes are included. |
| [#6639](https://github.com/tscircuit/runframe/pull/6639) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1892 to 0.0.1893. |
| [#6638](https://github.com/tscircuit/runframe/pull/6638) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1891 to 0.0.1892. |
| [#6637](https://github.com/tscircuit/runframe/pull/6637) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3385 to 0.0.3386; no implementation changes are included. |
| [#6635](https://github.com/tscircuit/runframe/pull/6635) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3384 to 0.0.3385; no implementation changes. |
| [#6634](https://github.com/tscircuit/runframe/pull/6634) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1889 to 0.0.1890; no implementation changes are shown. |
| [#6632](https://github.com/tscircuit/runframe/pull/6632) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1888 to 0.0.1889; no other changes are shown. |
| [#6631](https://github.com/tscircuit/runframe/pull/6631) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3382 to 0.0.3383; no implementation changes are included. |
| [#6630](https://github.com/tscircuit/runframe/pull/6630) | 🐌 Tiny | tscircuitbot | Updates tscircuitschematic-viewer from 2.0.113 to 2.0.114. |
| [#6625](https://github.com/tscircuit/runframe/pull/6625) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1887 to 0.0.1888. |
| [#6623](https://github.com/tscircuit/runframe/pull/6623) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuiteval dependency from 0.0.1886 to 0.0.1887; no implementation changes are shown. |
| [#6626](https://github.com/tscircuit/runframe/pull/6626) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3380 to 0.0.3381; no runtime implementation changes. |
| [#6654](https://github.com/tscircuit/runframe/pull/6654) | 🐌 Tiny | rushabhcodes | Replaces the GitHub commit-pinned stackup viewer dependency with its published JSCDN tarball and moves it to devDependencies. No production implementation changes are shown. |
| [#6656](https://github.com/tscircuit/runframe/pull/6656) | 🐌 Tiny | rushabhcodes | Updates the pinned Altium exporter to an upstream revision containing plated-slot geometry fixes and removes the obsolete altiumts override. The PR changes only package.json; it adds no implementation or regression test in this repository. |
| [#6627](https://github.com/tscircuit/runframe/pull/6627) | 🐌 Tiny | rushabhcodes | Adds a PCB Stackup tab to RunFrames circuit preview, integrating the stackup viewer with tab controls, board selection, layervia inspection, units, and emptyerror states. Includes multi-board examples and a focused integration test. Also updates circuit-json and circuit-to-svg versions and adds the viewer dependency. |
| [#6645](https://github.com/tscircuit/runframe/pull/6645) | 🐌 Tiny | ShiboSoftwareDev | Updates the simulation charts viewer to version 0.1.4 and adjusts integration-fixture assertions for its simplified AC-results UI. No production implementation changes are shown. |
| [#6597](https://github.com/tscircuit/runframe/pull/6597) | 🐌 Tiny | ShiboSoftwareDev | Integrates tscircuitsimulation-charts-viewer into Runframes Simulation tab, separates simulation from schematic viewing, documents the updated tab API, and adds saved-result examples and integration tests. |

</details>

### [tscircuit/svg.tscircuit.com](https://github.com/tscircuit/svg.tscircuit.com)


<details>
<summary>🐌 Tiny Contributions (44)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#3099](https://github.com/tscircuit/svg.tscircuit.com/pull/3099) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3361 to 0.0.3362; no implementation changes are included. |
| [#3098](https://github.com/tscircuit/svg.tscircuit.com/pull/3098) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuit dependency from 0.0.3360 to 0.0.3361; no implementation changes are included. |
| [#3097](https://github.com/tscircuit/svg.tscircuit.com/pull/3097) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3359 to 0.0.3360; no other changes are shown. |
| [#3096](https://github.com/tscircuit/svg.tscircuit.com/pull/3096) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuit package from 0.0.3358 to 0.0.3359; no other changes are shown. |
| [#3095](https://github.com/tscircuit/svg.tscircuit.com/pull/3095) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuit package version from 0.0.3357 to 0.0.3358; no implementation changes are included. |
| [#3094](https://github.com/tscircuit/svg.tscircuit.com/pull/3094) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3356 to 0.0.3357; no implementation changes are included. |
| [#3093](https://github.com/tscircuit/svg.tscircuit.com/pull/3093) | 🐌 Tiny | tscircuitbot | Updates the tscircuit package version from 0.0.3355 to 0.0.3356; no implementation changes are shown. |
| [#3092](https://github.com/tscircuit/svg.tscircuit.com/pull/3092) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3354 to 0.0.3355; no implementation changes are included. |
| [#3091](https://github.com/tscircuit/svg.tscircuit.com/pull/3091) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuit package from 0.0.3353 to 0.0.3354; no implementation changes are included. |
| [#3090](https://github.com/tscircuit/svg.tscircuit.com/pull/3090) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuit package from 0.0.3352 to 0.0.3353. |
| [#3086](https://github.com/tscircuit/svg.tscircuit.com/pull/3086) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3348 to 0.0.3349; no project implementation changes are shown. |
| [#3089](https://github.com/tscircuit/svg.tscircuit.com/pull/3089) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3351 to 0.0.3352; no implementation changes are included. |
| [#3085](https://github.com/tscircuit/svg.tscircuit.com/pull/3085) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuit package from 0.0.3347 to 0.0.3348; no implementation changes are included. |
| [#3084](https://github.com/tscircuit/svg.tscircuit.com/pull/3084) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3346 to 0.0.3347; no implementation changes are included. |
| [#3088](https://github.com/tscircuit/svg.tscircuit.com/pull/3088) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3350 to 0.0.3351; no repository implementation changes are included. |
| [#3087](https://github.com/tscircuit/svg.tscircuit.com/pull/3087) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3349 to 0.0.3350; no implementation changes are shown. |
| [#3082](https://github.com/tscircuit/svg.tscircuit.com/pull/3082) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuit package version from 0.0.3342 to 0.0.3344; no implementation changes are shown. |
| [#3083](https://github.com/tscircuit/svg.tscircuit.com/pull/3083) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3344 to 0.0.3346; no other changes are shown. |
| [#3075](https://github.com/tscircuit/svg.tscircuit.com/pull/3075) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3336 to 0.0.3337. |
| [#3080](https://github.com/tscircuit/svg.tscircuit.com/pull/3080) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3341 to 0.0.3342; no implementation changes are included. |
| [#3079](https://github.com/tscircuit/svg.tscircuit.com/pull/3079) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuit package from 0.0.3340 to 0.0.3341; no implementation changes are shown. |
| [#3078](https://github.com/tscircuit/svg.tscircuit.com/pull/3078) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3339 to 0.0.3340. |
| [#3077](https://github.com/tscircuit/svg.tscircuit.com/pull/3077) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3338 to 0.0.3339; no implementation changes are included. |
| [#3076](https://github.com/tscircuit/svg.tscircuit.com/pull/3076) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3337 to 0.0.3338; no implementation changes are included. |
| [#3074](https://github.com/tscircuit/svg.tscircuit.com/pull/3074) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3335 to 0.0.3336; no implementation changes are shown. |
| [#3073](https://github.com/tscircuit/svg.tscircuit.com/pull/3073) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3334 to 0.0.3335; adds no implementation in this repository. |
| [#3072](https://github.com/tscircuit/svg.tscircuit.com/pull/3072) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3333 to 0.0.3334; no other changes are shown. |
| [#3071](https://github.com/tscircuit/svg.tscircuit.com/pull/3071) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3332 to 0.0.3333; no implementation changes are included. |
| [#3069](https://github.com/tscircuit/svg.tscircuit.com/pull/3069) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuit package from 0.0.3330 to 0.0.3331. |
| [#3068](https://github.com/tscircuit/svg.tscircuit.com/pull/3068) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3329 to 0.0.3330. |
| [#3067](https://github.com/tscircuit/svg.tscircuit.com/pull/3067) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuit dependency from 0.0.3327 to 0.0.3329; no implementation changes are included. |
| [#3065](https://github.com/tscircuit/svg.tscircuit.com/pull/3065) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3326 to 0.0.3327; no implementation changes are included. |
| [#3070](https://github.com/tscircuit/svg.tscircuit.com/pull/3070) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3331 to 0.0.3332; no implementation changes are included. |
| [#3063](https://github.com/tscircuit/svg.tscircuit.com/pull/3063) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuit package from 0.0.3324 to 0.0.3325; no repository implementation changes are included. |
| [#3061](https://github.com/tscircuit/svg.tscircuit.com/pull/3061) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3322 to 0.0.3323; no implementation changes are included. |
| [#3060](https://github.com/tscircuit/svg.tscircuit.com/pull/3060) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3321 to 0.0.3322; no implementation changes are shown. |
| [#3064](https://github.com/tscircuit/svg.tscircuit.com/pull/3064) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3325 to 0.0.3326; no implementation changes are included. |
| [#3062](https://github.com/tscircuit/svg.tscircuit.com/pull/3062) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3323 to 0.0.3324; no implementation changes are included. |
| [#3059](https://github.com/tscircuit/svg.tscircuit.com/pull/3059) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuit package from 0.0.3320 to 0.0.3321; no implementation changes are included. |
| [#3058](https://github.com/tscircuit/svg.tscircuit.com/pull/3058) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3319 to 0.0.3320; no implementation changes are included. |
| [#3057](https://github.com/tscircuit/svg.tscircuit.com/pull/3057) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3318 to 0.0.3319; no implementation changes are shown. |
| [#3056](https://github.com/tscircuit/svg.tscircuit.com/pull/3056) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3316 to 0.0.3318. |
| [#3055](https://github.com/tscircuit/svg.tscircuit.com/pull/3055) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3315 to 0.0.3316; no repository implementation changes are shown. |
| [#3053](https://github.com/tscircuit/svg.tscircuit.com/pull/3053) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3314 to 0.0.3315; no implementation changes are shown. |

</details>

### [tscircuit/circuit-json-to-kicad](https://github.com/tscircuit/circuit-json-to-kicad)


<details>
<summary>🐌 Tiny Contributions (8)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1001](https://github.com/tscircuit/circuit-json-to-kicad/pull/1001) | 🐌 Tiny | tscircuitbot | Bumps the package version in package.json from 0.0.285 to 0.0.287; no implementation changes are included. |
| [#997](https://github.com/tscircuit/circuit-json-to-kicad/pull/997) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.284 to 0.0.285; no implementation changes are included. |
| [#972](https://github.com/tscircuit/circuit-json-to-kicad/pull/972) | 🐌 Tiny | rushabhcodes | Changes PCB conversion to include built-in 3D model references by default, adds a separate option for rewriting user-model paths, and disables built-in references during library extraction. Converts two failing reproductions into passing tests. |
| [#971](https://github.com/tscircuit/circuit-json-to-kicad/pull/971) | 🐌 Tiny | rushabhcodes | Adds focused failing regressions for missing built-in 3D references in single-file PCB exports and for independence between built-in model inclusion and user-model path rewriting. Includes a 3D snapshot fixture; no implementation fix is included. |
| [#994](https://github.com/tscircuit/circuit-json-to-kicad/pull/994) | 🐌 Tiny | MustafaMulla29 | Adds a focused reproduction showing that standalone schematic rectangles are omitted and text sizealignment are lost in KiCad export. It does not change the exporter. |
| [#995](https://github.com/tscircuit/circuit-json-to-kicad/pull/995) | 🐌 Tiny | MustafaMulla29 | Fixes KiCad schematic export so standalone rectangles and paths are emitted, and standalone graphics and text retain their colors, font sizes, and text alignment. Inline trace text keeps its prior defaults. |
| [#992](https://github.com/tscircuit/circuit-json-to-kicad/pull/992) | 🐌 Tiny | MustafaMulla29 | Fixes KiCad PCB export failure for boards with at least 1,000 vias by scaling the via stages iteration limit to the number of vias plus its final completion step. Updates the 1,024-via regression test to verify the exported KiCad file contains every via and renders successfully. |
| [#991](https://github.com/tscircuit/circuit-json-to-kicad/pull/991) | 🐌 Tiny | MustafaMulla29 | Adds a focused reproduction for KiCad PCB export failing on a board with 1,024 vias. It asserts the via count, the Max iterations reached error, and that AddViasStage is responsible; it does not change the converter or fix the failure. |

</details>

### [tscircuit/circuit-json-schematic-placement-analysis](https://github.com/tscircuit/circuit-json-schematic-placement-analysis)


<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#503](https://github.com/tscircuit/circuit-json-schematic-placement-analysis/pull/503) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.100 to 0.0.105; no implementation changes. |
| [#501](https://github.com/tscircuit/circuit-json-schematic-placement-analysis/pull/501) | 🐌 Tiny | MustafaMulla29 | Corrects schematic net-label collision bounds for rail_up and rail_down symbols, reducing false positives for vertically separated labels and detecting overlapping side-by-side supply names. Updates affected analysis results and adds focused regression coverage. |
| [#500](https://github.com/tscircuit/circuit-json-schematic-placement-analysis/pull/500) | 🐌 Tiny | MustafaMulla29 | Adds a focused schematic-placement bug reproduction for false net-label collisions between vertically stacked supply symbols. It asserts the generated rail labels and the incorrect collisionmovement suggestion, and records the analyzed result in an SVG snapshot; it does not include a fix. |

</details>

### [tscircuit/fanout-solver](https://github.com/tscircuit/fanout-solver)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#426](https://github.com/tscircuit/fanout-solver/pull/426) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Improves dogbone via-site assignment by matching neighboring component packages together, adding collision-checked perimeter sites for elongated rectangular pads, and preserving existing midpoint preference. Adds a captured A13 regression case for paired pad escapes. |

<details>
<summary>🐌 Tiny Contributions (8)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#376](https://github.com/tscircuit/fanout-solver/pull/376) | 🐌 Tiny | tscircuitbot | Updates the package version in package.json from 0.0.93 to 0.0.104; it does not change solver implementation. |
| [#422](https://github.com/tscircuit/fanout-solver/pull/422) | 🐌 Tiny | ShiboSoftwareDev | Fixes local dogbone routing when multiple timed paths share the same physical pad: one escape site is allocated while each path retains its endpoint identity, with blind-via spans required to agree. Adds focused shared-pad routing tests. |
| [#421](https://github.com/tscircuit/fanout-solver/pull/421) | 🐌 Tiny | ShiboSoftwareDev | Adds a captured ButterStick DQS allocation reproduction for duplicate physical pad escapes; it does not change solver behavior. |
| [#414](https://github.com/tscircuit/fanout-solver/pull/414) | 🐌 Tiny | ShiboSoftwareDev | Adds a runnable reproduction of ButterSticks native multi-terminal local-fanout failure, with a captured 54-signal, 148-terminal input and a visual snapshot. It does not change production code. |
| [#417](https://github.com/tscircuit/fanout-solver/pull/417) | 🐌 Tiny | ShiboSoftwareDev | Adds an opt-in to the local dogbone API for selecting farther boundary grid sites when adjacent escapes are blocked, while preserving the existing default behavior for ordinary two-terminal requests. |
| [#416](https://github.com/tscircuit/fanout-solver/pull/416) | 🐌 Tiny | ShiboSoftwareDev | Adds a focused reproduction for ButterStick U12 clock-pad grid exhaustion when farther-grid fallback is enabled. It exercises the captured routing case and records the outcome without changing production code; the PR says the fix is in 417. |
| [#415](https://github.com/tscircuit/fanout-solver/pull/415) | 🐌 Tiny | ShiboSoftwareDev | Expands local dogbone routing to support branched signals by allocating escapes for every terminal, with legal non-adjacent boundary sites as a fallback and direction-based site preferences. Two-terminal allocation retains its existing policy. |
| [#419](https://github.com/tscircuit/fanout-solver/pull/419) | 🐌 Tiny | ShiboSoftwareDev | Adds only a comment to the release workflow; it does not change workflow behavior or published library code. |

</details>

### [tscircuit/pcb-stackup-viewer](https://github.com/tscircuit/pcb-stackup-viewer)


<details>
<summary>🐌 Tiny Contributions (6)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#9](https://github.com/tscircuit/pcb-stackup-viewer/pull/9) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1 to 0.0.2; no implementation changes are included. |
| [#8](https://github.com/tscircuit/pcb-stackup-viewer/pull/8) | 🐌 Tiny | rushabhcodes | Adds GitHub Actions workflows for format checking, tests and Cosmos site builds, and TypeScript typechecking. This is CI setup only; it does not change runtime behavior. |
| [#5](https://github.com/tscircuit/pcb-stackup-viewer/pull/5) | 🐌 Tiny | rushabhcodes | Adds a GitHub Actions workflow to validate, publish versioned packages to GitHub Packages, open automated version-bump PRs, and optionally notify upstream repositories and the release tracker. This is CIrelease automation only; it does not change viewer runtime behavior. |
| [#2](https://github.com/tscircuit/pcb-stackup-viewer/pull/2) | 🐌 Tiny | rushabhcodes | Introduces an interactive React PCB stackup viewer with panzoom, layer and via inspection, unit switching, board selection, and emptyerror states. The PR says this work was superseded by PR 1, which includes the viewer and examples. |
| [#1](https://github.com/tscircuit/pcb-stackup-viewer/pull/1) | 🐌 Tiny | rushabhcodes | Introduces a React PCB stackup viewer with interactive layer and via inspection, board selection, panzoom, unit switching, and emptyerror states. Adds illustrative fixtures, automated interaction tests, documentation, and preview setup. |
| [#4](https://github.com/tscircuit/pcb-stackup-viewer/pull/4) | 🐌 Tiny | rushabhcodes | Replaces direct iteration of querySelectorAll() results with Array.from() in stackup selection helpers, avoiding a TypeScript DOM.Iterable requirement while preserving selection and focus behavior. This is a narrow compatibility fix in the viewer, not a change to tscircuitcore. |

</details>

### [tscircuit/circuit-json-to-gerber](https://github.com/tscircuit/circuit-json-to-gerber)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#326](https://github.com/tscircuit/circuit-json-to-gerber/pull/326) | 🐙 Minor | ⭐⭐ | MustafaMulla29 | Corrects Gerber text anchoring in the boards y-up coordinate frame, including anchor offsets, knockout padding, and mirroringrotation about the anchor. This aligns Gerber text with the PCB preview across tested anchors and rotations. |
| [#317](https://github.com/tscircuit/circuit-json-to-gerber/pull/317) | 🐙 Minor | ⭐⭐ | Abse2001 | Fixes overlapping PCB cutouts being emitted as intersecting Gerber Edge.Cuts loops by merging overlapping cutout groups and emitting their union. Adds a two-board tab-routed panel regression case. |

<details>
<summary>🐌 Tiny Contributions (6)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#315](https://github.com/tscircuit/circuit-json-to-gerber/pull/315) | 🐌 Tiny | rushabhcodes | Fixes Excellon slot export by writing each slots start and end coordinates in one G85 block, preserving legacy end-only builder output and keeping round drills separate. Removes manual slot drawing from snapshot helpers so previews use the native reader. |
| [#314](https://github.com/tscircuit/circuit-json-to-gerber/pull/314) | 🐌 Tiny | rushabhcodes | Adds focused expected-failing regressions showing that exported Excellon slots are read as two drill hits, plus passing round-hole controls and visual comparisons of intended slots with independently rendered exports. Production code is unchanged; the PR reproduces the issue rather than fixing it. |
| [#325](https://github.com/tscircuit/circuit-json-to-gerber/pull/325) | 🐌 Tiny | MustafaMulla29 | Adds focused reproductions for incorrect Gerber text-anchor placement and swapped knockout-text padding. It changes no production code; the PR documents the existing failures for a separate fix. |
| [#319](https://github.com/tscircuit/circuit-json-to-gerber/pull/319) | 🐌 Tiny | mohan-bee | Adds a focused test-only reproduction showing a 2  2 mm square mounting hole exported as a round drill hit. The exporter is unchanged. |
| [#320](https://github.com/tscircuit/circuit-json-to-gerber/pull/320) | 🐌 Tiny | mohan-bee | Rectangular and square PCB holes are now emitted as Edge.Cuts geometry instead of circular Excellon drill hits, preserving their intended shape in manufacturing exports. |
| [#318](https://github.com/tscircuit/circuit-json-to-gerber/pull/318) | 🐌 Tiny | Abse2001 | Merges overlapping standalone cutouts before Gerber Edge.Cuts emission, producing unioned loops instead of intersecting loops. This is a focused runtime geometry fix, not a change to tscircuitcore. |

</details>

### [tscircuit/calculate-cell-boundaries](https://github.com/tscircuit/calculate-cell-boundaries)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#59](https://github.com/tscircuit/calculate-cell-boundaries/pull/59) | 🐌 Tiny | rushabhcodes | Updates React, React DOM, and their type packages from version 18 ranges to version 19 ranges; no implementation changes are included. |

</details>

### [tscircuit/basic-usbc-devices](https://github.com/tscircuit/basic-usbc-devices)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#17](https://github.com/tscircuit/basic-usbc-devices/pull/17) | 🐌 Tiny | rushabhcodes | Adds a compact RP2040 USB-C e-paper controller board and a route-angle cleanup phase with focused tests. The board includes its circuit definition, supplier footprints, generated PCB and schematic outputs, and documentation. |
| [#19](https://github.com/tscircuit/basic-usbc-devices/pull/19) | 🐌 Tiny | seveibar | Adds a standalone USB-C-controlled 24 V DC, 1 A SPDT relay board, with firmware, build integration, manufacturing outputs, and documentation. The existing panel is unchanged. |

</details>

### [tscircuit/props](https://github.com/tscircuit/props)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#1122](https://github.com/tscircuit/props/pull/1122) | 🐙 Minor | ⭐⭐ | 0hmX | Changes signal-integrity time props to parse plain numeric and unit-string values using circuit-jsons millisecond parser, replacing the custom seconds-based parser. Updates API documentation and the eye-diagram test expectation to reflect millisecond output. |

<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1120](https://github.com/tscircuit/props/pull/1120) | 🐌 Tiny | 0hmX | Relaxes IBIS and simulation prop schemas by allowing unknown keys and removing minimum-length constraints, including the PRBS seed lower bound. Updates generated prop documentation and removes tests that asserted the old rejection behavior. |
| [#1123](https://github.com/tscircuit/props/pull/1123) | 🐌 Tiny | 0hmX | Renames the return-current excitation properties from sourceImpedanceloadImpedance to sourceResistanceloadResistance across the props schema, types, documentation, and tests, matching their real-ohm semantics. |
| [#1121](https://github.com/tscircuit/props/pull/1121) | 🐌 Tiny | 0hmX | Replaces the return-current excitations custom current and resistance parsers with the corresponding circuit-json parsers, and removes tests that exercised only the custom parser. This changes runtime validation and parsing behavior in the props package; it does not change tscircuitcore. |

</details>

### [tscircuit/signal-integrity-pipeline](https://github.com/tscircuit/signal-integrity-pipeline)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#375](https://github.com/tscircuit/signal-integrity-pipeline/pull/375) | 🐙 Minor | ⭐⭐ | 0hmX | Preserves scale-relative coupling terms and rejects nonpassive or invalid numerical inputs instead of silently trimming modes. The tests also update expected behavior for cross-layer copper scoping and related plan visualization. |
| [#328](https://github.com/tscircuit/signal-integrity-pipeline/pull/328) | 🐙 Minor | ⭐⭐ | 0hmX | Fixes RLGC coupling screening so weak pairwise couplings are summed per wire before grouping in every solve mode. This retains neighbors whose combined contribution exceeds the screening threshold and can increase field-solve group sizes. |
| [#325](https://github.com/tscircuit/signal-integrity-pipeline/pull/325) | 🐙 Minor | ⭐⭐ | 0hmX | Replaces shifted five-pole conductor-loss fitting with a direct passive interpolation of the smooth-strip response, regenerates loss coefficients, and removes the crossover-based pole-count restriction. Adds documentation and numerical checks against analytic conductor behavior. |
| [#376](https://github.com/tscircuit/signal-integrity-pipeline/pull/376) | 🐙 Minor | ⭐⭐ | 0hmX | Updates simulation and copper-scope behavior: incompatible diffusion times in mutually coupled foil groups are rejected instead of using a half-space substitution, and the accompanying tests cover cross-layer scope retention and numerical edge cases. |
| [#382](https://github.com/tscircuit/signal-integrity-pipeline/pull/382) | 🐙 Minor | ⭐⭐ | 0hmX | Integrates changing separation along finite, noncrossing angled trace segments using refined quadrature, removes the prior length cap, and removes a large-separation cutoff in the two-plane kernel. Adds focused numerical tests and updates simulation documentation. |
| [#381](https://github.com/tscircuit/signal-integrity-pipeline/pull/381) | 🐙 Minor | ⭐⭐ | 0hmX | Expands nearby-copper selection across layer gaps and updates oblique-coupling calculations to account for changing separation and intervening reference surfaces. This is a focused signal-integrity modeling fix, not a change to tscircuitcore. |
| [#379](https://github.com/tscircuit/signal-integrity-pipeline/pull/379) | 🐙 Minor | ⭐⭐ | 0hmX | Adds explicit material permittivity characterization frequency handling for dielectric dispersion, limits simulations when the reduced fit does not cover the stimulus and reference frequencies, and updates related copper-scope and simulation behavior. |
| [#378](https://github.com/tscircuit/signal-integrity-pipeline/pull/378) | 🐙 Minor | ⭐⭐ | 0hmX | Fixes numerical validation and scaling behavior in the signal-integrity pipeline, including rejection of nonpassive matrices, column-relative pivot checks, and related simulation and copper-scope behavior. Adds focused tests for matrix scaling, passivity, and pipeline outcomes. |
| [#352](https://github.com/tscircuit/signal-integrity-pipeline/pull/352) | 🐙 Minor | ⭐⭐ | 0hmX | Fixes asymmetric shared-via field reciprocity by projecting the computed current patterns onto a shared magnetic-energy matrix, and adds coupling between same-side exterior leads. Adds a focused four-signal, seven-stitch regression case and reference calculations. |
| [#350](https://github.com/tscircuit/signal-integrity-pipeline/pull/350) | 🐙 Minor | ⭐⭐ | 0hmX | Removes weak-coupling screening and isolated-pair grouping from standard RLGC field solves, retaining neighboring conductors in joint solves and deriving pair evidence from assembled cross-section matrices. Updates solver statistics and resolution-limit test inputs accordingly. |
| [#341](https://github.com/tscircuit/signal-integrity-pipeline/pull/341) | 🐙 Minor | ⭐⭐ | 0hmX | Uses solver exit status and waveform validation, rather than log keywords, to determine whether transient solves succeeded. Adds focused tests for a valid title containing error and for a nonzero exit code despite complete waveform data. |
| [#336](https://github.com/tscircuit/signal-integrity-pipeline/pull/336) | 🐙 Minor | ⭐⭐ | 0hmX | Requires caller-supplied equivalent coax diameters when via spans lack measurable round openings, and rejects unresolved return paths before deck assembly. Adds focused validation and transition tests and updates documentation. |
| [#335](https://github.com/tscircuit/signal-integrity-pipeline/pull/335) | 🐙 Minor | ⭐⭐ | 0hmX | Tracks the zero-based indices of missed receiver bit centers and compares them across checked simulations. A focused regression test reproduces a miss shifting to another bit while miss count and voltage spread remain unchanged, and verifies the result is marked sensitive. |
| [#369](https://github.com/tscircuit/signal-integrity-pipeline/pull/369) | 🐙 Minor | ⭐⭐ | 0hmX | Fixes omitted electrostatic coupling for nearly parallel traces by using shared direction grouping in oblique routing, with a focused 4 nm-skew regression case. Also updates architecture and accuracy documentation. |
| [#353](https://github.com/tscircuit/signal-integrity-pipeline/pull/353) | 🐙 Minor | ⭐⭐ | 0hmX | Corrects multi-signal shared-via inductance calculations by projecting excitation patterns onto a common magnetic energy matrix, preserving reciprocity and consistent return currents. Enables and strengthens the asymmetric four-signal regression test, with independent reference values across multiple mesh settings. |
| [#338](https://github.com/tscircuit/signal-integrity-pipeline/pull/338) | 🐙 Minor | ⭐⭐ | 0hmX | Adds a closed-form analytical solution for the gap between exactly two return posts, replacing the surface-mesh solve for the single-return case and improving inductance accuracy while avoiding a dense solve. Documents the derivation and limits. |
| [#337](https://github.com/tscircuit/signal-integrity-pipeline/pull/337) | 🐙 Minor | ⭐⭐ | 0hmX | Stops channel deck assembly when a via has an unresolved return path, and detects discontinuity between distinct reference-plane sets even when their mean heights match. Adds a via-specific diagnostic error and updates documentation to reflect that no waveform or receiver verdict is produced. |
| [#326](https://github.com/tscircuit/signal-integrity-pipeline/pull/326) | 🐙 Minor | ⭐⭐ | 0hmX | Removes assumed via geometry and return-path estimates. Missing or irregular via openings now require declared equivalent coax diameters; unresolved reference transfers are marked and prevent runnable deck assembly, withholding receiver margins and forwarded-clock timing. |
| [#323](https://github.com/tscircuit/signal-integrity-pipeline/pull/323) | 🐙 Minor | ⭐⭐ | 0hmX | Centers subsequent forwarded-clock timing windows on the first received rising crossing, fixing interval association when clock delay straddles a bit period. Adds focused timing and 75 mm routed-channel regression coverage and updates documentation. |
| [#370](https://github.com/tscircuit/signal-integrity-pipeline/pull/370) | 🐙 Minor | ⭐⭐ | 0hmX | Fixes an angle-classification gap in oblique coupling extraction by using the same rounded direction key as the parallel sweep, restoring electrostatic coupling for nearly parallel traces that previously received none. |
| [#367](https://github.com/tscircuit/signal-integrity-pipeline/pull/367) | 🐙 Minor | ⭐⭐ | 0hmX | Adds crossing-aware integration for adjacent-layer oblique capacitance and shares direction grouping with the parallel sweep. Also adds tests for declaration-order symmetry and near-parallel coupling; the PR is described as stacked on 358, so this diff includes runtime implementation despite the description saying test only. |
| [#364](https://github.com/tscircuit/signal-integrity-pipeline/pull/364) | 🐙 Minor | ⭐⭐ | 0hmX | Prevents flat clock-midpoint plateaus from producing fabricated receiver timing or sampled-margin results, and adds risingfalling regression cases. |
| [#363](https://github.com/tscircuit/signal-integrity-pipeline/pull/363) | 🐙 Minor | ⭐⭐ | 0hmX | Fixes strobe timing so a clock plateau at the differential midpoint makes overlapping timing results ambiguous instead of inventing setup or hold time. Adds focused tests and documents the behavior. |
| [#358](https://github.com/tscircuit/signal-integrity-pipeline/pull/358) | 🐙 Minor | ⭐⭐ | 0hmX | Updates oblique trace-coupling calculations to use unrounded closest spacing, allocate available wire length before field solves, omit zero-length contributions, and integrate capacitance across crossing traces. Adds focused regression tests for precise spacing, short-angle coupling, crossing capacitance, declaration-order independence, and solve counts. Documents the approximation and measured performance change. |
| [#347](https://github.com/tscircuit/signal-integrity-pipeline/pull/347) | 🐙 Minor | ⭐⭐ | 0hmX | Adds a shared magnetic-field solve for spanning signal vias that use the same pair of ground pours, emitting signed mutual-inductance terms and accounting for exterior lead coupling. Also tightens return-path identity checks and adds focused numerical, reciprocity, current-conservation, and error assertions. |
| [#346](https://github.com/tscircuit/signal-integrity-pipeline/pull/346) | 🐙 Minor | ⭐⭐ | 0hmX | Adds a shared magnetic-field solve for signals crossing the same pair of reference pours, including signed mutual inductance and exterior-lead coupling. It also tightens return-path identification to use pour IDs and standardizes unresolved-reference diagnostics. The PR is explicitly a reproductionfix stack with no visual or circuit-board design change. |
| [#345](https://github.com/tscircuit/signal-integrity-pipeline/pull/345) | 🐙 Minor | ⭐⭐ | 0hmX | Fixes return-path validation so a ground stitch is accepted only when it lands on the specific copper pours referenced by the traces, rather than any pour with the same layer and net. Adds a focused disconnected-island regression case and reports unresolved transfers as structured supply_reference errors. |
| [#334](https://github.com/tscircuit/signal-integrity-pipeline/pull/334) | 🐙 Minor | ⭐⭐ | 0hmX | Removes the eight-stitch cutoff and solves return currents across all eligible stitches using a conjugate-gradient field solve; adds an analytic two-post case and vacuum-transit metadata and warnings. |
| [#332](https://github.com/tscircuit/signal-integrity-pipeline/pull/332) | 🐙 Minor | ⭐⭐ | 0hmX | Adds maximum pairwise voltage spread across all three checked simulation waveforms and tracks which receiver bit centers were missed. The sensitivity decision now detects between-trial disagreements and changes in the specific missed-bit indices. |
| [#330](https://github.com/tscircuit/signal-integrity-pipeline/pull/330) | 🐙 Minor | ⭐⭐ | 0hmX | Replaces shifted-table approximation of smooth trace and via-barrel skin impedance with a direct positive resistorinductor interpolation of the DC-to-skin-effect transition. Removes the crossover-based pole-count cutoff and adds conductor-resistance, branch-stamping, and pipeline assertions, plus derivation and accuracy documentation. The documented independent filament comparison remains an acknowledged limitation. |
| [#324](https://github.com/tscircuit/signal-integrity-pipeline/pull/324) | 🐙 Minor | ⭐⭐ | 0hmX | Improves return-current modeling for closely spaced vias: surface-current solving replaces uniform post-current assumptions, a single-return gap is solved analytically, all eligible return stitches are included, and edge-time warnings expose when static modeling omits transit delay. Adds focused numerical and regression tests. |
| [#320](https://github.com/tscircuit/signal-integrity-pipeline/pull/320) | 🐙 Minor | ⭐⭐ | 0hmX | Updates strobe timing analysis to allow one initial interval shift when a guided forwarded clock has no crossing in its first interval, while retaining polarity and swing-threshold checks. Adds a focused regression test and documents the alignment rule and a long-route example. |
| [#380](https://github.com/tscircuit/signal-integrity-pipeline/pull/380) | 🐙 Minor | ⭐⭐ | 0hmX | Removes artificial shunt and contact resistances from generated SPICE decks, represents copper joins with a spanning forest of ideal zero-volt sources, and adjusts solver initialization. Also updates cross-layer copper-scope behavior and related tests. |
| [#360](https://github.com/tscircuit/signal-integrity-pipeline/pull/360) | 🐙 Minor | ⭐⭐ | 0hmX | Replaces the fixed 32 mm default copper search distance with a distance derived from board outline bounds or dimensions, while preserving explicit-distance precedence. Boards without usable dimensions now require an explicit distance. Updates documentation and the channel-inspector input. |
| [#284](https://github.com/tscircuit/signal-integrity-pipeline/pull/284) | 🐙 Minor | ⭐⭐ | 0hmX | Preserves finite return-foil loss independently for uncoupled route groups with different copper thicknesses, while retaining the half-space approximation for coupled groups with conflicting return times. Adds numerical tests for transitive coupling and mixed-thickness routes, plus documentation updates. |
| [#280](https://github.com/tscircuit/signal-integrity-pipeline/pull/280) | 🐙 Minor | ⭐⭐ | 0hmX | Updates forwarded-clock timing to reject insufficient single-ended clock swings, identify affected bits, withhold after-edge timing when captures are truncated, and compare timing stability across trials. Adds focused regression tests and documentation. |
| [#267](https://github.com/tscircuit/signal-integrity-pipeline/pull/267) | 🐙 Minor | ⭐⭐ | 0hmX | Adds decision-sensitivity checks across resolution trials, including receiver margin changes and shared timing-window loss. Checked sweeps use the common timing window across trials when comparing corners. |
| [#257](https://github.com/tscircuit/signal-integrity-pipeline/pull/257) | 🐙 Minor | ⭐⭐ | 0hmX | Updates open-stub simulation to derive inductance and capacitance from consistent coaxial geometry, and changes the AC test to compare the first notch against an independent quarter-wave prediction. Documentation clarifies the models assumptions and limitations. |
| [#254](https://github.com/tscircuit/signal-integrity-pipeline/pull/254) | 🐙 Minor | ⭐⭐ | 0hmX | Preserves the roughness-related resistance increment across DC crossover shifts, fits rough-copper loss using foil conductivity, and merges partial material overrides without discarding stackup values. |
| [#252](https://github.com/tscircuit/signal-integrity-pipeline/pull/252) | 🐙 Minor | ⭐⭐ | 0hmX | Releases converter die-rail clamps when physical supplies are present, adds die-relative signal and rail probes for relevant runs, warns when explicit supply voltage differs from the IBIS reference, and rejects transient simulations with reversed die rails. Adds focused native-solver tests and accuracy documentation. |
| [#245](https://github.com/tscircuit/signal-integrity-pipeline/pull/245) | 🐙 Minor | ⭐⭐ | 0hmX | Fixes the stimulus-frequency screen so Standard uses the nine-pole loss fit when a short repeating bit pattern has a low-frequency period, while retaining the five-pole fast path for eligible short-period words. Adds documentation and repeated-word coverage. |
| [#295](https://github.com/tscircuit/signal-integrity-pipeline/pull/295) | 🐙 Minor | ⭐⭐ | 0hmX | Updates checked-sweep aggregation to use the lowest receiver center and constant-pattern margins across the three trials per vendor corner, and withholds combined margins and windows when a corner is sensitive, undersampled, mismatched, or outside the rail range. Adds focused regression coverage and documentation. |
| [#282](https://github.com/tscircuit/signal-integrity-pipeline/pull/282) | 🐙 Minor | ⭐⭐ | 0hmX | Prevents zero-crossing-only clocks from producing misleading timing or combined strobe results, and adds signed receiver-voltage margin measurements at qualified clock crossings. Resolution checks now include margin sensitivity. |
| [#264](https://github.com/tscircuit/signal-integrity-pipeline/pull/264) | 🐙 Minor | ⭐⭐ | 0hmX | Rejects differential die probes when the opposite die pad is missing, and prevents auxiliary global-ground probe copies from receiving receiver guides or margins for a different reference. Adds regression coverage and documents the measurement limits. |
| [#262](https://github.com/tscircuit/signal-integrity-pipeline/pull/262) | 🐙 Minor | ⭐⭐ | 0hmX | Preserves differential die-voltage references by pairing die pads through their source ports, and captures internal die and rail probes for explicitly selected typical IBIS runs. Adds focused tests and updates simulation documentation. |
| [#258](https://github.com/tscircuit/signal-integrity-pipeline/pull/258) | 🐙 Minor | ⭐⭐ | 0hmX | Adds a finite-reference-foil diffusion model to refined and checked channel simulations using a passive resistorinductor ladder, with a half-space fallback when reference diffusion times are nonuniform. The mixed-foil attenuation case is no longer expected to fail; the PR reports reducing its 10 MHz error from 10.66 to 0.87. |
| [#277](https://github.com/tscircuit/signal-integrity-pipeline/pull/277) | 🐙 Minor | ⭐⭐ | 0hmX | Updates return-loop inductance modeling to apply the parallel-plane spreading kernel over the shared signalreturn span while retaining filament contributions for unmatched lengths. Adds a focused boundary-continuity test and clarifies the models assumptions in documentation. |
| [#273](https://github.com/tscircuit/signal-integrity-pipeline/pull/273) | 🐙 Minor | ⭐⭐ | 0hmX | Adds an infinite-parallel-plane magnetic spreading estimate for signal transitions spanning the reference gap, preserves filament integration for partial spans, and exposes the model assumption in transition records and warnings. |
| [#276](https://github.com/tscircuit/signal-integrity-pipeline/pull/276) | 🐙 Minor | ⭐⭐ | 0hmX | Prevents ground-only vias from being treated as valid return stitches when a transition references a power plane. Such transitions now use the disclosed fallback distance estimate and emit a warning; a focused six-layer test checks the estimate is unaffected by ground-via distance. |
| [#266](https://github.com/tscircuit/signal-integrity-pipeline/pull/266) | 🐙 Minor | ⭐⭐ | 0hmX | Adds delay-aligned receiver opening measurements and intersects all valid openings across comparable simulation corners. Preserves the existing unshifted sampling-window result and documents the new measurements and their limits. |
| [#256](https://github.com/tscircuit/signal-integrity-pipeline/pull/256) | 🐙 Minor | ⭐⭐ | 0hmX | Restricts physical feed impedance and SUPPLY probes to identified positive-difference DC rails, preserving square-wave and other ineligible sources as ideal. Adds a duplicate-probe error and documents the eligibility rules. |
| [#234](https://github.com/tscircuit/signal-integrity-pipeline/pull/234) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Fixes oblique coupling over-counting by allotting each wire only its remaining faced length, after accounting for coupled sections and nearer encounters. The tuned-pair regression is enabled as a passing test, and the PCB snapshot is updated. |

<details>
<summary>🐌 Tiny Contributions (101)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#386](https://github.com/tscircuit/signal-integrity-pipeline/pull/386) | 🐌 Tiny | 0hmX | Adds an opt-in solver for flat linear SPICE decks that partitions electrically independent components, runs jobs concurrently within the runner limit, and merges sampled voltage vectors. It also supports native binary waveform parsing and optional lossless-line breakpoint relaxation; routed IBIS simulations retain their existing coupled solve. |
| [#377](https://github.com/tscircuit/signal-integrity-pipeline/pull/377) | 🐌 Tiny | 0hmX | The visible diff updates and adds automated tests for copper-scope selection, simulation behavior, and numerical edge cases. It does not show production implementation changes; the PRs stated imported-board behavior is not demonstrated in the provided diff. |
| [#374](https://github.com/tscircuit/signal-integrity-pipeline/pull/374) | 🐌 Tiny | 0hmX | Adds an opt-in reference-edge distance limit for copper extraction. Without permission, uncovered traces produce a structured stackup error; permitted approximation is recorded and warned about, and via ends no longer provide missing reference heights. |
| [#344](https://github.com/tscircuit/signal-integrity-pipeline/pull/344) | 🐌 Tiny | 0hmX | Adds angular sinecosine current modes to the multi-stitch return-via solve, improving modeled current fractions and inductance while leaving the single-return solution unchanged. Also adds shared-field and return-path tests and documents model assumptions and limitations. |
| [#343](https://github.com/tscircuit/signal-integrity-pipeline/pull/343) | 🐌 Tiny | 0hmX | Adds focused simulation tests comparing rotated and shared-return-via results against independent numerical references, plus clearer structured error assertions and README guidance. No production implementation changes. |
| [#331](https://github.com/tscircuit/signal-integrity-pipeline/pull/331) | 🐌 Tiny | 0hmX | Refined and checked RLGC solves now include all scoped wires in each parallel section in a joint field solve, deriving reported mutuals from that matrix. Standard mode retains its screening heuristic; cross-section drawings can show weaker links. |
| [#318](https://github.com/tscircuit/signal-integrity-pipeline/pull/318) | 🐌 Tiny | 0hmX | Refactors the via return-loop integral into a shared helper and gives the serialized via-field cache key a named type. The PR states that arithmetic, units, serialization, and public exports are unchanged. |
| [#384](https://github.com/tscircuit/signal-integrity-pipeline/pull/384) | 🐌 Tiny | 0hmX | Refactors the check-modules script by moving its helpers, including the Tarjan traversal, out of the CLI entry point while preserving the entry point and reported behavior. No rule or scan-scope changes are described. |
| [#361](https://github.com/tscircuit/signal-integrity-pipeline/pull/361) | 🐌 Tiny | 0hmX | Fixes Workbench copper-distance handling by reading and writing the standard nearby_copper_inclusion_distance field and rejecting legacy workbench_scope_distance_mm declarations with a diagnostic. Adds focused regression tests; this is a narrow behavior fix, not a broad algorithmic change. |
| [#359](https://github.com/tscircuit/signal-integrity-pipeline/pull/359) | 🐌 Tiny | 0hmX | Changes the default copper-scope search distance from a fixed 32 mm to the board diagonal when no distance is specified, and documents the behavior. Adds a rendered-board test comparing implicit, explicit 32 mm, and diagonal search distances. |
| [#348](https://github.com/tscircuit/signal-integrity-pipeline/pull/348) | 🐌 Tiny | 0hmX | Adds an optional, caller-specified series RLC die-bypass branch across selected shared package rails, with validation for selectors, duplicate rail pairs, and unsupported package paths. Omitting the option preserves existing behavior. |
| [#316](https://github.com/tscircuit/signal-integrity-pipeline/pull/316) | 🐌 Tiny | 0hmX | Enables the existing opt-in native signal-integrity tests in the Bun CI step by setting SI_NATIVE_TESTS1; no production implementation changes are included. |
| [#383](https://github.com/tscircuit/signal-integrity-pipeline/pull/383) | 🐌 Tiny | 0hmX | Removes the two-plane kernels fixed 200-spacing cutoff and scales the hyperbolic expression to avoid overflow, allowing representable field terms to be evaluated at larger separations. Adds a focused analytic decay and underflow test and documents the derivation and limits. |
| [#366](https://github.com/tscircuit/signal-integrity-pipeline/pull/366) | 🐌 Tiny | 0hmX | Updates arrival-window detection to mark a first midpoint crossing ambiguous if it stalls, reverses before reaching the target logic band, or fails to reach it during capture. The original midpoint time is retained for a unique crossing; later pulses are not searched for a replacement. |
| [#365](https://github.com/tscircuit/signal-integrity-pipeline/pull/365) | 🐌 Tiny | 0hmX | Updates arrival-window detection to reject midpoint plateaus, reversals, and captures that never reach the target logic band, while retaining valid aligned openings. Adds focused waveform tests and documents the behavior. |
| [#362](https://github.com/tscircuit/signal-integrity-pipeline/pull/362) | 🐌 Tiny | 0hmX | Uses nearby_copper_inclusion_distance consistently for Workbench edits, copper preview, export, and planning. Legacy exports with the private Workbench key now fail with a structured simulation_scope diagnostic, requiring an explicit migration. |
| [#351](https://github.com/tscircuit/signal-integrity-pipeline/pull/351) | 🐌 Tiny | 0hmX | Checked simulations now require caller-supplied finite, nonnegative voltage and timing limits instead of fixed sensitivity thresholds. The limits are validated, captured, used in resolution checks, and documented; standard and refined modes retain their API. |
| [#342](https://github.com/tscircuit/signal-integrity-pipeline/pull/342) | 🐌 Tiny | 0hmX | Standardizes channel-planning failures as structured diagnostics with stable codes and affected-record or option subjects, while retaining validation rules and updating migration guidance. |
| [#319](https://github.com/tscircuit/signal-integrity-pipeline/pull/319) | 🐌 Tiny | 0hmX | Splits the DDR strobe simulation into independent typical- and minimum-corner tests, extracting shared setup and receiver-window assertions. The slow-run test also validates overlap delays and die timing from assembly evidence. No production implementation changes. |
| [#315](https://github.com/tscircuit/signal-integrity-pipeline/pull/315) | 🐌 Tiny | 0hmX | Refactors existing strobe-timing cases into separate focused tests and shares their input fixture. This improves failure isolation and reporting but does not change runtime behavior or add new timing coverage. |
| [#387](https://github.com/tscircuit/signal-integrity-pipeline/pull/387) | 🐌 Tiny | 0hmX | Adds native binary ngspice waveform transport for independent jobs using base64-encoded doubles, with shared header validation and checks for exact row size and finite samples. Routed simulations and non-native runners retain ASCII handling. The reported benchmark shows lower local runtime and close numerical agreement, but this is a targeted performance improvement rather than a broad algorithmic change. |
| [#371](https://github.com/tscircuit/signal-integrity-pipeline/pull/371) | 🐌 Tiny | 0hmX | Adds structured via_diameter_required and via_diameter_unexpected diagnostics, identifying the affected via and span while preserving accepted geometry and successful solve output. Updates documentation and tests to verify the diagnostic codes and subjects. |
| [#368](https://github.com/tscircuit/signal-integrity-pipeline/pull/368) | 🐌 Tiny | 0hmX | Adds an integrated electrostatic capacitance estimate for traces crossing on adjacent layers, sampling separation along the shorter crossing trace. It also aligns oblique direction grouping and adds coverage for crossing order independence and a near-parallel angle-gap case. The model remains an explicitly limited approximation; the PR reports that its numerical sensitivity check is not physical validation. |
| [#356](https://github.com/tscircuit/signal-integrity-pipeline/pull/356) | 🐌 Tiny | 0hmX | Extends strobeBudget to accept multiple data probes sharing a strobe, intersecting their timing limits and reporting the limiting lane for setup, hold, and voltage. Adds finite-value validation and two-eight-lane synthetic fixtures, tests, and documentation. |
| [#355](https://github.com/tscircuit/signal-integrity-pipeline/pull/355) | 🐌 Tiny | 0hmX | Adds ordered timing-input hashes to channel results and requires matching hashes when combining strobe budgets. Supports evaluating multiple data probes together for a shared clock, reports the limiting proberun and minimum data margin, and rejects non-finite strobe measurements. Adds focused budget tests and documentation. |
| [#354](https://github.com/tscircuit/signal-integrity-pipeline/pull/354) | 🐌 Tiny | 0hmX | Adds a regression reproduction for combining DDR strobe budgets from PRBS runs with different seeds, alongside multi-lane budget support, timing-input compatibility checks, finite-value validation, and limiting-lane results. This is not a test-only PR: it changes production behavior. |
| [#349](https://github.com/tscircuit/signal-integrity-pipeline/pull/349) | 🐌 Tiny | 0hmX | Adds and exports strobeBudget, which computes setup and hold slack and a feasible shared clock-shift interval across selected probes and captures. It checks timing-input coverage, resolution and rail conditions, and reports limiting probes. Adds focused unit and simulation-backed tests plus usage documentation. |
| [#340](https://github.com/tscircuit/signal-integrity-pipeline/pull/340) | 🐌 Tiny | 0hmX | Exposes copied upstream board errorwarning records through RoutedPipelineSolver.boardIssues, surfaces them in the workbench, and wraps IBIS converter errors in structured diagnostics that preserve upstream codes and subjects. Documentation and focused tests describe the new caller-facing behavior. |
| [#333](https://github.com/tscircuit/signal-integrity-pipeline/pull/333) | 🐌 Tiny | 0hmX | Removes the conductor-crossover cutoff for selecting the reduced five-pole loss fit. Pole count now depends on stimulus bandwidth, while the smooth conductor transition is interpolated directly; the change also removes the crossover-rate calculation and documents a continuous error bound. |
| [#329](https://github.com/tscircuit/signal-integrity-pipeline/pull/329) | 🐌 Tiny | 0hmX | Adds documentation distinguishing package-rail modeling from power-aware IBIS support, including current selection behavior, evidence requirements, and limits of a six-file vendor inventory. No runtime behavior changes. |
| [#317](https://github.com/tscircuit/signal-integrity-pipeline/pull/317) | 🐌 Tiny | 0hmX | Refactors the routed-pipeline tests by moving the drawing assertion and input helper into fixture modules; their implementations and test behavior remain unchanged. |
| [#357](https://github.com/tscircuit/signal-integrity-pipeline/pull/357) | 🐌 Tiny | 0hmX | Adds limiting channelprobe attribution for setup, hold, and voltage minima in shared strobe budgets, exposes the minimum data margin, and rejects nonfinite minima. Documentation describes the measurements and their limits. |
| [#321](https://github.com/tscircuit/signal-integrity-pipeline/pull/321) | 🐌 Tiny | 0hmX | Adds minimum, maximum, and within-capture peak-to-peak forwarded-clock delay statistics, combines them across trials, and flags checked runs when the statistics vary beyond the configured bit-period threshold. Also documents the measurements and their limits. |
| [#388](https://github.com/tscircuit/signal-integrity-pipeline/pull/388) | 🐌 Tiny | 0hmX | Adds an explicit relaxLineBreakpoints option to independent transient solves. When enabled, generated decks append REL2 to lossless T-line elements; the default remains unchanged, and the result reports the selected setting. Documentation describes the numerical tradeoffs and measured performance on two decks. |
| [#385](https://github.com/tscircuit/signal-integrity-pipeline/pull/385) | 🐌 Tiny | 0hmX | Adds focused tests for strobe-budget outcomes and copper-connectivity-based return-path stitching. It changes tests only; production behavior is unchanged. |
| [#372](https://github.com/tscircuit/signal-integrity-pipeline/pull/372) | 🐌 Tiny | 0hmX | Adds same-side exterior-lead magnetic coupling to shared-gap inductance calculations, including unequal lead lengths, and documents the models assumptions and limits. |
| [#339](https://github.com/tscircuit/signal-integrity-pipeline/pull/339) | 🐌 Tiny | 0hmX | Adds a runtime-exported Diagnostic type with validated conversion from JSON or errors, carries structured diagnostics across the HTTP solver boundary, and uses exact diagnostic subject IDs for workbench navigation. Also exposes generated diagnostic domaincode lists for validation. |
| [#289](https://github.com/tscircuit/signal-integrity-pipeline/pull/289) | 🐌 Tiny | 0hmX | Pins tscircuitibis-to-spice to an upstream commit that supports parallel package connections. This PR changes no implementation in this repository. |
| [#285](https://github.com/tscircuit/signal-integrity-pipeline/pull/285) | 🐌 Tiny | 0hmX | Allows explicit zero resistance and inductance in the supply feed, keeping the board-side supply ideal while releasing die biases so package impedance can be isolated. Positive shunt capacitance still requires nonzero series impedance. Adds focused supply-feed assertions and documents the behavior and its limitations. |
| [#281](https://github.com/tscircuit/signal-integrity-pipeline/pull/281) | 🐌 Tiny | 0hmX | Adds differential receiver-margin guides and differential-swing qualification for forwarded clocks, including pin and die measurements. Adds focused measurement and resolution-check tests, an optional vendor-model integration test, and documentation for a synthetic DDR strobe example. |
| [#269](https://github.com/tscircuit/signal-integrity-pipeline/pull/269) | 🐌 Tiny | 0hmX | Adds an axisymmetric finite-element electrostatic reference script and documents its capacitance comparison with the existing coax model. It does not change production behavior. |
| [#268](https://github.com/tscircuit/signal-integrity-pipeline/pull/268) | 🐌 Tiny | 0hmX | Adds an opt-in native regression test and extends the two-trace example to model a synthetic 400 Mbps DDR3 coupon. Documents the nine-trial sampling-window results and the limits of the experiment; production API is unchanged. |
| [#259](https://github.com/tscircuit/signal-integrity-pipeline/pull/259) | 🐌 Tiny | 0hmX | Adds receiver-margin measurements to routed channel simulations, including interpolated bit-center headroom and continuous out-of-band time for constant patterns, and writes them to measurements.json. |
| [#247](https://github.com/tscircuit/signal-integrity-pipeline/pull/247) | 🐌 Tiny | 0hmX | Adds a parallel ground-stitch return-inductance solve with reported current fractions, models signal-barrel skin loss using passive stages, and includes retained supply-source edges when choosing simulation timestep and resolution. |
| [#244](https://github.com/tscircuit/signal-integrity-pipeline/pull/244) | 🐌 Tiny | 0hmX | Adds a focused compile-only reproduction for a repeated 10 MHz data pattern that is estimated at 25 MHz by a longest-run heuristic, resulting in a five-pole loss fit. No runtime implementation changes are included. |
| [#241](https://github.com/tscircuit/signal-integrity-pipeline/pull/241) | 🐌 Tiny | 0hmX | Adds a focused test reproducing a mismatch between declared transient simulation tolerances and the tolerances in the generated ngspice deck. No runtime implementation changes. |
| [#292](https://github.com/tscircuit/signal-integrity-pipeline/pull/292) | 🐌 Tiny | 0hmX | Pins tscircuitibis-to-spice to a newer upstream commit that supports scheduling transitions in verified quiet waveform regions. The PR changes no implementation or tests in this repository. |
| [#291](https://github.com/tscircuit/signal-integrity-pipeline/pull/291) | 🐌 Tiny | 0hmX | Preserves explicitly mapped parallel power and ground package balls as separate physical branches when compiling IBIS package-fed rails. Adds a native-solver test for branch counts and measured railtiming behavior, plus documentation of modeling assumptions and limits. |
| [#290](https://github.com/tscircuit/signal-integrity-pipeline/pull/290) | 🐌 Tiny | 0hmX | Uses the IBIS converters native package-rail option for supply-fed simulations and removes the post-conversion VDIE rewrite. This changes generated decks and supply-fed results; inferred ideal die supply remains the default. |
| [#287](https://github.com/tscircuit/signal-integrity-pipeline/pull/287) | 🐌 Tiny | 0hmX | Fixes rail-range derivation so explicit IBIS pullup or pulldown references are incorporated independently instead of disabling the voltage check. Adds focused coverage for default references, an explicit zero pulldown, and an explicit pullup overriding the default range. |
| [#275](https://github.com/tscircuit/signal-integrity-pipeline/pull/275) | 🐌 Tiny | 0hmX | Optimizes RLGC boundary-matrix factorization and free-kernel evaluation to reduce computation while preserving numerical results. |
| [#274](https://github.com/tscircuit/signal-integrity-pipeline/pull/274) | 🐌 Tiny | 0hmX | Adds timing-window loss to the numerical sensitivity screen, allowing aligned trials with unequal complete-bit counts to retain their shared window. A loss exceeding 1 of the bit period now flags sensitivity. |
| [#271](https://github.com/tscircuit/signal-integrity-pipeline/pull/271) | 🐌 Tiny | 0hmX | Prevents a later same-direction command from being mistaken for a long receiver delay after a dropped pulse. The result flags the arrival as ambiguous and withholds aligned timing windows. |
| [#265](https://github.com/tscircuit/signal-integrity-pipeline/pull/265) | 🐌 Tiny | 0hmX | Adds an optional independent full-vector Maxwell reference solver, recorded comparison results, and a Bun regression checking coupled-microstrip phase delays against those results. Production output is unchanged. |
| [#263](https://github.com/tscircuit/signal-integrity-pipeline/pull/263) | 🐌 Tiny | 0hmX | Adds a per-receiver sampling-window measurement: the widest continuous bit phase meeting both logic thresholds across complete captured bits. Documents its assumptions and limits, and adds focused synthetic waveform tests. |
| [#261](https://github.com/tscircuit/signal-integrity-pipeline/pull/261) | 🐌 Tiny | 0hmX | Adds aggregate weak-pair screening for refined RLGC solves, retaining pairs when otherwise-discarded coupling strengths could reach the per-wire threshold. Includes a reproduction and a focused fix, plus documentation updates. |
| [#253](https://github.com/tscircuit/signal-integrity-pipeline/pull/253) | 🐌 Tiny | 0hmX | Updates via-transition modeling to integrate unequal signal and return-post spans, account for dielectric permittivity across each span, subtract pad area over antipads, and represent open stubs with four lossy pi sections. |
| [#251](https://github.com/tscircuit/signal-integrity-pipeline/pull/251) | 🐌 Tiny | 0hmX | Adds an optional board-wide IBIS corner selection that affects model conversion, reference voltages, inferred supplies, edge timing, and waveform simulation. Also reports the circuits actual stackup and warns when estimated edge bandwidth exceeds the loss-fit range. |
| [#250](https://github.com/tscircuit/signal-integrity-pipeline/pull/250) | 🐌 Tiny | 0hmX | Adds a checked simulation accuracy mode that runs refined, half-time-step, and denser-spatial trials, compares probe waveforms, and reports stable, sensitive, or undersampled results with artifacts. Includes focused tests for trial separation, sparse captures, and narrow-peak interpolation. |
| [#249](https://github.com/tscircuit/signal-integrity-pipeline/pull/249) | 🐌 Tiny | 0hmX | Adds optional RMS copper-foil roughness modeling: fits nonnegative Foster weights to HammerstadJensen loss and applies them to routed AC elements while preserving the DC network. Validates the input and documents the models assumptions and limits. |
| [#248](https://github.com/tscircuit/signal-integrity-pipeline/pull/248) | 🐌 Tiny | 0hmX | Adds optional per-source supply-feed impedance modeling to the signal-integrity pipeline, including series resistanceinductance, board-side capacitance, released IBIS die biases, supply-voltage probes, and documentation. |
| [#246](https://github.com/tscircuit/signal-integrity-pipeline/pull/246) | 🐌 Tiny | 0hmX | Adds two synthetic regression reproductions: one shows that adding a symmetric ground stitch leaves estimated loop inductance unchanged; the other checks that a retained 50 ps supply fall time is faster than the edge used for mesh planning. No runtime implementation changes. |
| [#240](https://github.com/tscircuit/signal-integrity-pipeline/pull/240) | 🐌 Tiny | 0hmX | Adds opt-in direct HTTPS .ibs loading to the Node adapter, with URL validation, public-address checks, redirect, size, timeout, and per-board limits. Local-file containment remains in place; the solver continues to consume supplied bytes rather than download files. |
| [#294](https://github.com/tscircuit/signal-integrity-pipeline/pull/294) | 🐌 Tiny | 0hmX | Adds warnings to the experiment plan when parallel package balls match multiple selected power references on the same board net, identifying the omitted ball and candidate references. The ambiguous branches remain excluded from the electrical model. |
| [#293](https://github.com/tscircuit/signal-integrity-pipeline/pull/293) | 🐌 Tiny | 0hmX | Adds a focused minimum-corner regression for the 9 mA differential strobe case, asserting measured overlap delays, die timing, rail range, and clockdata timing. No production implementation changes are shown; the PR is test, fixture, and documentation work. |
| [#288](https://github.com/tscircuit/signal-integrity-pipeline/pull/288) | 🐌 Tiny | 0hmX | Documents a synthetic comparison of single versus parallel package powerreturn connections for an 800 Mbps signal-integrity case, including measured rail excursions, assumptions, limitations, and reproduction steps. No runtime behavior changes. |
| [#286](https://github.com/tscircuit/signal-integrity-pipeline/pull/286) | 🐌 Tiny | 0hmX | Adds IBIS-derived voltage envelopes for eligible die rails, records rail excursions in measurements, and suppresses combined timing windows and corner margins when a channel exceeds its modeled range. Per-run diagnostics and voltage extrema remain available. Includes documentation and focused tests. |
| [#279](https://github.com/tscircuit/signal-integrity-pipeline/pull/279) | 🐌 Tiny | 0hmX | Adds optional forwarded-clock timing measurements to receiver data lanes. It detects observed clock crossings and reports minimum valid data time before and after edges, withholding minima when edges are ambiguous or data is missed. Includes native-solver and targeted synthetic tests, documentation, and an example-board option. |
| [#272](https://github.com/tscircuit/signal-integrity-pipeline/pull/272) | 🐌 Tiny | 0hmX | Extends via-field capacitance solving in standard mode and across eligible through-vias with multiple measured plane openings. Detects irregularshared openings, excludes them from the concentric solve, and emits a warning. Adds focused tests and updates reference documentation. |
| [#270](https://github.com/tscircuit/signal-integrity-pipeline/pull/270) | 🐌 Tiny | 0hmX | Adds an axisymmetric finite-volume electrostatic solve for eligible through-vias in refined and checked simulations, including both end pads and plane-opening fringing. Other vias and standard output retain the existing estimates. Adds focused capacitance regression coverage and accuracy documentation. |
| [#260](https://github.com/tscircuit/signal-integrity-pipeline/pull/260) | 🐌 Tiny | 0hmX | Adds a sequential three-corner IBIS sweep API that retains each inspection and reports comparable probe voltage and margin extremes with their originating corner. Documents usage and comparison limitations. |
| [#255](https://github.com/tscircuit/signal-integrity-pipeline/pull/255) | 🐌 Tiny | 0hmX | Adds per-probe voltage extrema, swing and receiver-threshold crossing measurements to routed simulation results; records modeling inputs in the plan manifest and tightens validation of resolution-check grids and differences. |
| [#242](https://github.com/tscircuit/signal-integrity-pipeline/pull/242) | 🐌 Tiny | 0hmX | Adds a board-level standardrefined accuracy setting for routed simulations, coordinating field panels, ladder density, transient step size, loss poles, and ngspice tolerances. Also fixes generated plans to use the tolerances declared for the experiment and records effective solver settings and pole count in evidence. |
| [#278](https://github.com/tscircuit/signal-integrity-pipeline/pull/278) | 🐌 Tiny | 0hmX | Updates through-via capacitance calculations to use the dielectric permittivity of each laminate slice, while retaining span-average permittivity in foil clearances. Also prevents mesh guides near physical boundaries from creating near-zero-width cells. |
| [#232](https://github.com/tscircuit/signal-integrity-pipeline/pull/232) | 🐌 Tiny | 0hmX | Reorganizes board implementation code into focused modules, updates imports and barrels, and enables the one-export-per-file lint rule across src. The PR says function and class bodies were only moved and exports remain unchanged. |
| [#211](https://github.com/tscircuit/signal-integrity-pipeline/pull/211) | 🐌 Tiny | 0hmX | Adds bounded concurrency for independent routed transient simulations, with shared nativeHTTP process queues, failure ordering, and cancellation of queued or running work. The PR reports measured speedups while preserving deck and capture hashes. |
| [#228](https://github.com/tscircuit/signal-integrity-pipeline/pull/228) | 🐌 Tiny | 0hmX | Adds and enforces a one-exported-callable-per-file lint rule in selected modules, splitting implementations into separate files while preserving module exports and moving function and class bodies unchanged. This is a maintainability and tooling change, not a runtime behavior change. |
| [#225](https://github.com/tscircuit/signal-integrity-pipeline/pull/225) | 🐌 Tiny | 0hmX | Refactors signal-integrity pipeline data flow so netlist compilation and network assembly operate on routed experiments, with netlist and deck outputs separated from experiment timing. Updates callers and tests to the new model; no broad user-facing capability or algorithm improvement is demonstrated. |
| [#224](https://github.com/tscircuit/signal-integrity-pipeline/pull/224) | 🐌 Tiny | 0hmX | Refactors routed-experiment data flow so copper extraction and field solving consume the shared experiment and attach results in sequence. Updates copper-extraction tests to the revised inputoutput model; no board or visual change is shown. |
| [#223](https://github.com/tscircuit/signal-integrity-pipeline/pull/223) | 🐌 Tiny | 0hmX | Refactors routed-experiment planning to use shared Board and Experiment domain models. Stage 1 returns experiments with the board, and the root solver reads them in planning order while collecting the manifest separately. This is an architecturalruntime refactor, not a demonstrated algorithm or user-facing capability improvement. |
| [#218](https://github.com/tscircuit/signal-integrity-pipeline/pull/218) | 🐌 Tiny | 0hmX | Caches each queried vias plated outline during pad-contact extraction, avoiding repeated geometry construction and intersection work. The PR reports faster extraction while preserving simulation outputs. |
| [#209](https://github.com/tscircuit/signal-integrity-pipeline/pull/209) | 🐌 Tiny | 0hmX | Adds configurable error-bounded thinning of IBIS pullup and pulldown switching breakpoints before ngspice deck assembly, preserving edge anchors and allowing zero tolerance to retain all knots. |
| [#231](https://github.com/tscircuit/signal-integrity-pipeline/pull/231) | 🐌 Tiny | 0hmX | Refactors pipeline modules into smaller one-export-per-file units, updates internal imports and documentation, and relocates routed transient-stage tests without changing function bodies or public exports. |
| [#227](https://github.com/tscircuit/signal-integrity-pipeline/pull/227) | 🐌 Tiny | 0hmX | Refactors routed pipeline stages to pass shared experiment records forward, attach transient captures to experiments, and expose stage artifacts separately instead of joining stage outputs by index. Existing visual and pipeline tests are adapted to the new API. |
| [#220](https://github.com/tscircuit/signal-integrity-pipeline/pull/220) | 🐌 Tiny | 0hmX | Optimizes oblique wire-pair screening by precomputing copper bounds and filtering disjoint or out-of-range pairs before exact closest-point calculations. Adds a focused cutoff regression test. |
| [#219](https://github.com/tscircuit/signal-integrity-pipeline/pull/219) | 🐌 Tiny | 0hmX | Adds cached per-ring bounding-box checks to skip cutout edges that cannot intersect a wire, while preserving the existing crossing calculation. The PR reports faster copper extraction and a large speedup on an 8,004-vertex cutout case. |
| [#216](https://github.com/tscircuit/signal-integrity-pipeline/pull/216) | 🐌 Tiny | 0hmX | Adds a stage-scoped, bounded cache so routed channel simulations can reuse exact cross-section solves when mesh resolution, geometry, and materials match. The change also releases cached resources on completion or failure and preserves construction and stepping of supplied solver subclasses. |
| [#215](https://github.com/tscircuit/signal-integrity-pipeline/pull/215) | 🐌 Tiny | 0hmX | Optimizes copper-pour plan-shape generation by using declared island rings when their clearances are valid, falling back to the prior grouping for misplaced or boundary-crossing clearances. Adds a regression test for misplaced rings and asserts the cropped shapes bounds, holes, and area. |
| [#217](https://github.com/tscircuit/signal-integrity-pipeline/pull/217) | 🐌 Tiny | 0hmX | Optimizes dielectric-loss SPICE realization by sharing one RC state per route node and relaxation pole, with signed mutual-current sources. Adds AC equivalence and common-mode tests and updates pinned routed-deck hashes. |
| [#229](https://github.com/tscircuit/signal-integrity-pipeline/pull/229) | 🐌 Tiny | 0hmX | Refactors extraction, buffers, and RLGC modules by moving existing functions and classes into one-export-per-file modules, updating imports, exports, tests, and ESLint scope. The PR describes function and class bodies as unchanged; no intended behavior change is demonstrated. |
| [#221](https://github.com/tscircuit/signal-integrity-pipeline/pull/221) | 🐌 Tiny | 0hmX | Caches SHA-256 digests for captured IBIS source maps and reuses them during model loading and simulation-plan generation. Caller-owned mutable maps still have their bytes hashed directly. Reported timing improvements are narrow performance gains; the change does not alter simulation outputs. |
| [#214](https://github.com/tscircuit/signal-integrity-pipeline/pull/214) | 🐌 Tiny | 0hmX | Optimizes two-plane RLGC field calculations by precomputing each panels quadrature offsets, heights, and sine values for reuse across matrix interactions, and evaluating the analytic direct term only when needed. The reported DDR3 stripline solve time improves while serialized matrices and diagnostics remain unchanged. |
| [#213](https://github.com/tscircuit/signal-integrity-pipeline/pull/213) | 🐌 Tiny | 0hmX | Resolves five lint errors in test files by sorting imports and documenting why a fixtures array-index key is stable. No fixture behavior or output changes. |
| [#212](https://github.com/tscircuit/signal-integrity-pipeline/pull/212) | 🐌 Tiny | 0hmX | Adds adaptive selection of a five-pole causal-loss model for routed transient ladders when edge bandwidth, stimulus frequency, and conductor crossover stay within qualified bounds; otherwise retains the nine-pole model. Adds focused qualification and routing tests, updates pinned deck expectations, and documents the policy. |
| [#230](https://github.com/tscircuit/signal-integrity-pipeline/pull/230) | 🐌 Tiny | 0hmX | Refactors the simulation module into concern-specific files and enables the one-export-per-file lint rule, without changing function or class behavior. Updates imports and relocates focused tests. |
| [#210](https://github.com/tscircuit/signal-integrity-pipeline/pull/210) | 🐌 Tiny | 0hmX | Parses ngspice ASCII sample fields directly into their declared vectors, avoiding whole-capture token and number arrays while preserving accepted whitespace handling. The PR reports faster parsing in benchmark runs. |
| [#311](https://github.com/tscircuit/signal-integrity-pipeline/pull/311) | 🐌 Tiny | ShiboSoftwareDev | Removes the 3,072-panel cap so cross-section meshing builds every planned panel, allowing the DDR byte and dense-cut regions to run at full resolution. The change retains other mesh guards and documents the resulting quadratic memory growth. |
| [#310](https://github.com/tscircuit/signal-integrity-pipeline/pull/310) | 🐌 Tiny | ShiboSoftwareDev | Adds two routed DDR3 cross-section fixtures and focused tests reproducing panel-limit failures in RLGC mesh generation. It does not change runtime implementation or fix the failures. |
| [#238](https://github.com/tscircuit/signal-integrity-pipeline/pull/238) | 🐌 Tiny | ShiboSoftwareDev | Refactors oblique-coupling helpers into separate simulation modules. The PR says routeOblique retains the same collection, allocation, and emission order; no behavior change is claimed. |
| [#237](https://github.com/tscircuit/signal-integrity-pipeline/pull/237) | 🐌 Tiny | ShiboSoftwareDev | Restores the missing type-only NearestRouteNode import in route-oblique.ts, resolving a TypeScript compile error without changing coupling logic. |
| [#233](https://github.com/tscircuit/signal-integrity-pipeline/pull/233) | 🐌 Tiny | ShiboSoftwareDev | Adds a focused, expected-failing reproduction for excessive oblique capacitance on a length-tuned differential pair. The test builds a reproducible meander fixture and checks both per-wire overcharging and total PN coupling against a fully parallel bound; it does not change production code. |

</details>

### [tscircuit/emi-check](https://github.com/tscircuit/emi-check)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#2](https://github.com/tscircuit/emi-check/pull/2) | 🐙 Minor | ⭐⭐ | 0hmX | Adds a TypeScript library and Bun CLI that analyze routed circuit boards for modeled radiated-EMI risks, rank clock nets, and generate JSON and SVG reports. The analysis includes layout findings, harmonic-field estimates, standards comparisons, and optional exploratory checks. |

<details>
<summary>🐌 Tiny Contributions (16)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#14](https://github.com/tscircuit/emi-check/pull/14) | 🐌 Tiny | 0hmX | Adds a gated regression reproduction for the planner accepting a TSX board without an explicit dielectric model and potentially replacing C1 with the excitation port. It does not include the fix. |
| [#13](https://github.com/tscircuit/emi-check/pull/13) | 🐌 Tiny | 0hmX | Updates the Bun test workflow to install the README planner and openEMS engine, then run tests with their environment variables scoped to the test step. This is a CI improvement; it does not change runtime implementation. |
| [#16](https://github.com/tscircuit/emi-check/pull/16) | 🐌 Tiny | 0hmX | Adds a focused reproduction for a missing-stackup error that should be consistent between the EMI CLI and API. It does not change runtime implementation or fix the behavior. |
| [#11](https://github.com/tscircuit/emi-check/pull/11) | 🐌 Tiny | 0hmX | Refactors the existing openEMS simulation, summary, and field-peak functions into separate modules while preserving their exports through srcopenems.ts. The function bodies are unchanged, so this is organizational maintenance rather than a behavioral fix or feature. |
| [#20](https://github.com/tscircuit/emi-check/pull/20) | 🐌 Tiny | 0hmX | Mechanically splits existing EMI error, simulation, material-checking, and summary helpers into single-function modules while preserving public imports and behavior. No functional change is shown. |
| [#17](https://github.com/tscircuit/emi-check/pull/17) | 🐌 Tiny | 0hmX | Adds exported typed EMI errors, validates linked PCB stackups and material consistency before planning, and reports structured failures through the API and CLIs. Also updates the pinned planner preview and documents error handling. |
| [#15](https://github.com/tscircuit/emi-check/pull/15) | 🐌 Tiny | 0hmX | Makes EMI jobs require explicit physical models, component declarations, exact fieldport frequency matches, and caller-provided mesh-comparison criteria. It preflights all selected sources and rejects planners that do not confirm the requested model, and replaces the unsupported NEMA17 example with a documented synthetic fixture. |
| [#12](https://github.com/tscircuit/emi-check/pull/12) | 🐌 Tiny | 0hmX | Refactors openEMS tests into isolated, named cases for solver step limits, decay reporting, non-finite values, missing H-field data, and truncated field volumes. Production code is unchanged. |
| [#9](https://github.com/tscircuit/emi-check/pull/9) | 🐌 Tiny | 0hmX | Adds mesh-convergence comparison for completed openEMS runs, sampling complex EH fields on a shared physical grid and comparing complex impedance. Also adds optional connectivity auditing during simulation and exports the comparison API. |
| [#8](https://github.com/tscircuit/emi-check/pull/8) | 🐌 Tiny | 0hmX | Replaces heuristic EMI analysis with openEMS as the sole simulation backend, making full-board FDTD the default CLI workflow and reducing the library API to simulateEmi. This is a substantial runtime change, but the provided diff does not demonstrate focused regression assertions for the new behavior. |
| [#7](https://github.com/tscircuit/emi-check/pull/7) | 🐌 Tiny | 0hmX | Adds an experimental Bun CLI and openEMS integration for planning and running local, full-board, and automatically selected near-field simulations, with per-source reports, field peak analysis, and solver-warning checks. The existing synchronous analytical path is unchanged. |
| [#3](https://github.com/tscircuit/emi-check/pull/3) | 🐌 Tiny | 0hmX | Refactors EMI analysis into a staged, step-able solver pipeline while keeping analyze() as the report-producing entry point. The stated benefit is groundwork for a future solver debugger; visualizations and debugger pages are not included. |
| [#6](https://github.com/tscircuit/emi-check/pull/6) | 🐌 Tiny | 0hmX | Adds stage-specific graphics to the radiated-emission pipeline solver debugger, showing analysis results and search progress over a shared board backdrop. Updates visualization snapshots and disables text labels in the SVG renderer. |
| [#5](https://github.com/tscircuit/emi-check/pull/5) | 🐌 Tiny | 0hmX | Adds an automated reproduction showing that each radiated-emission pipeline stage and the active pipeline visualization render blank output on a bridged-split board. It does not implement a fix. |
| [#4](https://github.com/tscircuit/emi-check/pull/4) | 🐌 Tiny | 0hmX | Adds an inline narrated solver walkthrough video and a README section explaining the nine pipeline stages and how to step the solver. No runtime code changes. |
| [#1](https://github.com/tscircuit/emi-check/pull/1) | 🐌 Tiny | 0hmX | Adds a runnable, test-backed reproduction of PCB clock and signal-integrity geometry cases, including a 25 MHz clock crossing a split ground plane. It does not implement EMI or return-path checks. |

</details>

### [tscircuit/core](https://github.com/tscircuit/core)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#6133](https://github.com/tscircuit/core/pull/6133) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Adds optional datasheet-based courtyard validation to supplier-footprint warnings. It resolves a reference footprint via the parts engine, aligns it against the local footprint using numbered pad positions, and warns when the local courtyard fails to contain the reference. Providers without datasheet lookup retain existing checks. |
| [#6174](https://github.com/tscircuit/core/pull/6174) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Passes the owning boards outline to the copper-pour solver when boardEdgeMargin is explicitly set, fixing partial-pour connectivity while preserving the edge margin. |
| [#6085](https://github.com/tscircuit/core/pull/6085) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Updates routed-trace ownership so a pin-to-net termination tap is assigned to its own source trace rather than a trunk it touches. Adds a focused test covering tap ownership and confirming that copper reaching both trunk ports remains trunk-owned. |

<details>
<summary>🐌 Tiny Contributions (25)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6219](https://github.com/tscircuit/core/pull/6219) | 🐌 Tiny | 0hmX | Updates the JLCPCB manufacturing-specs and circuit-json dependency versions so catalog stackups include soldermask layers and dielectric characteristics. Adds focused assertions for preset layer contents and imported-stackup preservation; no production implementation changes are shown. |
| [#6191](https://github.com/tscircuit/core/pull/6191) | 🐌 Tiny | 0hmX | Updates signal-integrity numeric time handling to treat values as milliseconds, matching the updated props parsing convention. The test input is adjusted from seconds to milliseconds; no dependency bump is included in the diff. |
| [#6198](https://github.com/tscircuit/core/pull/6198) | 🐌 Tiny | 0hmX | Updates the circuit-json dependency from 0.0.567 to 0.0.570; no implementation changes are included. |
| [#6192](https://github.com/tscircuit/core/pull/6192) | 🐌 Tiny | 0hmX | Updates the return-current excitation integration to use the renamed sourceResistance and loadResistance props, including the runtime mapping, fixture, and documentation, and bumps tscircuitprops to 0.0.754. |
| [#6188](https://github.com/tscircuit/core/pull/6188) | 🐌 Tiny | 0hmX | Changes IBIS model asset construction to pass hosted URLs through as both the URL and project-relative path, while retaining the existing normalization of local paths. Removes the prior schema validation and the test asserting rejection. The PR notes that hosted URLs still fail Circuit JSON validation until a dependent release is adopted. |
| [#6229](https://github.com/tscircuit/core/pull/6229) | 🐌 Tiny | AnasSarkiz | Updates the pinned bus-lanes solver from 0.0.85 to 0.0.86; the routing improvement is provided by the upstream dependency, with two AM3352 SVG snapshots also changed. |
| [#6147](https://github.com/tscircuit/core/pull/6147) | 🐌 Tiny | MustafaMulla29 | Fixes schematic trace cleanup so pins with their own netlabels no longer leave disconnected trace stubs that appear as a slanted wire. Adds a focused regression assertion and updates the schematic snapshot. |
| [#6146](https://github.com/tscircuit/core/pull/6146) | 🐌 Tiny | MustafaMulla29 | Adds a focused reproduction for a schematic-trace bug: two pins on the same net, each with its own pin-mounted label, leave two disconnected trace stubs that render as a slanted wire. No runtime fix is included. |
| [#6220](https://github.com/tscircuit/core/pull/6220) | 🐌 Tiny | ShiboSoftwareDev | Updates the bus-lanes solver and benchmark pins, and preserves coupling and curve indices when Core reverses a routed trace. The PR reports a completed six-pair A13 routing comparison and adds a focused route-index reversal test. |
| [#6209](https://github.com/tscircuit/core/pull/6209) | 🐌 Tiny | ShiboSoftwareDev | Updates two published solver dependency versions and pins the DDR benchmark request to a merged commit. No production implementation changes are included. |
| [#6205](https://github.com/tscircuit/core/pull/6205) | 🐌 Tiny | ShiboSoftwareDev | Updates the pinned bus-lanes solver and capacity autorouter packages to published versions. The PR describes improved H616 clock-path preservation and routing results, but the repository diff contains no implementation changes. |
| [#6210](https://github.com/tscircuit/core/pull/6210) | 🐌 Tiny | ShiboSoftwareDev | Updates two routing dependency versions and the benchmark package commit. The PR reports improved ButterStick routing results from the published packages, but the diff contains no implementation changes in this repository. |
| [#6200](https://github.com/tscircuit/core/pull/6200) | 🐌 Tiny | ShiboSoftwareDev | Updates the pinned bus-lanes-solver and DDR benchmark dependencies. The supplied diff shows no Core implementation change; the routing snapshot path alone does not demonstrate an assertion. |
| [#6193](https://github.com/tscircuit/core/pull/6193) | 🐌 Tiny | ShiboSoftwareDev | Pins the DDR benchmark dependency to a commit that adds the Glider coupled-pair benchmark. The Core PR changes no production implementation; the reported routing results come from the benchmark and linked checks. |
| [#6182](https://github.com/tscircuit/core/pull/6182) | 🐌 Tiny | ShiboSoftwareDev | Updates tscircuitcapacity-autorouter from 0.0.1173 to 0.0.1174. The PR description says the upstream release fixes a worker-versus-inline routing discrepancy; this repository contains only the dependency version change. |
| [#6157](https://github.com/tscircuit/core/pull/6157) | 🐌 Tiny | ShiboSoftwareDev | Updates Bus Lanes, autorouter, and Fanout dependency versions and refreshes two routing snapshots. Routing implementation remains in the solver packages; no implementation changes are shown in Core. |
| [#6189](https://github.com/tscircuit/core/pull/6189) | 🐌 Tiny | ShiboSoftwareDev | Updates the pinned DDR benchmark dependency to a commit that adds OrangeCrab timing and coupling requests. No implementation changes are made in this repository. |
| [#6137](https://github.com/tscircuit/core/pull/6137) | 🐌 Tiny | ShiboSoftwareDev | Integrates the native DDR-routing fixes by passing bus-stage context and solver options into the existing routing solvers, and updates package pins. Adds an explicit trace-count assertion to the H3 later-phase-failure reproduction; routing algorithms remain in the upstream solvers. |
| [#6172](https://github.com/tscircuit/core/pull/6172) | 🐌 Tiny | ShiboSoftwareDev | Fixes polygon obstacle generation so the final partial scanline is sampled within the polygon and emitted at its actual height, preventing the router from missing the polygons edge. Adds focused obstacle-height and edge-coverage assertions and updates affected visual artifacts. |
| [#6171](https://github.com/tscircuit/core/pull/6171) | 🐌 Tiny | ShiboSoftwareDev | Adds a focused reproduction showing that routing obstacles for a polygon pad stop at 0.8000 mm although the pad extends to 0.8475 mm. It adds no runtime fix. |
| [#6141](https://github.com/tscircuit/core/pull/6141) | 🐌 Tiny | ShiboSoftwareDev | Updates the Bus Lanes solver dependency from 0.0.74 to 0.0.75; no implementation changes are included in this repository diff. |
| [#6173](https://github.com/tscircuit/core/pull/6173) | 🐌 Tiny | ShiboSoftwareDev | Adds a focused reproduction for a partial copper pour whose explicit board-edge margin shrinks its left edge, leaving an overlapping testpoint disconnected. The PR adds a test and PCB snapshot, but does not change the implementation. |
| [#5988](https://github.com/tscircuit/core/pull/5988) | 🐌 Tiny | ShiboSoftwareDev | Adds routed-path terminal expansion for later autorouting phases: when an earlier-phase trace joins both terminals of a differential-pair path and already joins the nets retained terminal, both terminals are declared on the trace and the other terminal is offered to the nets remaining taps. Paths still requested in the current phase are unchanged. |
| [#5987](https://github.com/tscircuit/core/pull/5987) | 🐌 Tiny | ShiboSoftwareDev | Adds a focused autorouting reproduction for a clock-pair termination resistor routed back toward the driver instead of joining the pair near the receiver. It adds no runtime fix. |
| [#6151](https://github.com/tscircuit/core/pull/6151) | 🐌 Tiny | ShiboSoftwareDev | Updates autorouter and bus-lanes dependencies and adds an H616 eight-layer board fixture with routing snapshots. The PR reports that the board routes successfully with the released versions; no production implementation change in this repository is shown. |

</details>

### [tscircuit/circuit-to-svg](https://github.com/tscircuit/circuit-to-svg)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1044](https://github.com/tscircuit/circuit-to-svg/pull/1044) | 🐌 Tiny | 0hmX | Updates return-current heatmap validation to use the current heatmap schema, avoiding an import-time failure with newer circuit-json versions. Validates PNGWebP type and asset fields before resolving external assets; adds external-asset rendering and rejection tests. |
| [#1040](https://github.com/tscircuit/circuit-to-svg/pull/1040) | 🐌 Tiny | seveibar | Updates system-diagram SVG styling with bold titles, tighter spacing and padding, and authored component fills; adds focused coverage and refreshed visual snapshots. Also adds a PR package-preview workflow and switches to a Circuit JSON preview dependency. |

</details>

### [tscircuit/docs](https://github.com/tscircuit/docs)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1077](https://github.com/tscircuit/docs/pull/1077) | 🐌 Tiny | 0hmX | Updates both return-current documentation examples and the property table to use sourceResistance and loadResistance instead of the renamed impedance properties. This is a documentation-only change. |
| [#1076](https://github.com/tscircuit/docs/pull/1076) | 🐌 Tiny | ShiboSoftwareDev | Adds a guide to using Power Designer in the browser and a CLI reference for tsci tools power-design. |

</details>

### [tscircuit/jlcpcb-manufacturing-specs](https://github.com/tscircuit/jlcpcb-manufacturing-specs)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#16](https://github.com/tscircuit/jlcpcb-manufacturing-specs/pull/16) | 🐌 Tiny | 0hmX | Adds optional JLCPCB soldermask layers to covered stackup presets, using calculator-derived thickness and permittivity values while preserving nominal board thickness. Updates stackup tests to identify copper layers independently of position and documents the approximation. |

</details>

### [tscircuit/ibis-to-spice](https://github.com/tscircuit/ibis-to-spice)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#25](https://github.com/tscircuit/ibis-to-spice/pull/25) | 🐌 Tiny | 0hmX | Refactors existing switching-tail and edge-capture helpers into separate modules, preserving their behavior and updating the generated distribution. This is organizational maintenance rather than a runtime behavior change. |
| [#21](https://github.com/tscircuit/ibis-to-spice/pull/21) | 🐌 Tiny | 0hmX | Allows a new switching edge to begin during a verified idle prefix of the previous edges settling tail, while preserving measured timing and rejecting active overlap. Adds overlap metadata and a focused regression test. |

</details>

### [tscircuit/tscircuit-pullrequest-deterministic-checks](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks)


<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#23](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/23) | 🐌 Tiny | 0hmX | Refactors AST-check helper functions from ast-checks.ts into single-function modules under libutils, so the runners source hashing includes those helpers. The PR reports that all 12 function bodies remain byte-for-byte identical. |
| [#24](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/24) | 🐌 Tiny | 0hmX | Recognizes default imports from Nodes assert modules in deterministic test checks, extending shallow-test and direct-literal assertion detection while excluding shadowed receivers. Adds focused tests and README guidance. |
| [#22](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/22) | 🐌 Tiny | 0hmX | Adds a file-wide one-top-level-function error for changed source files and an advisory warning for consecutive direct equality assertions using the same function with different literal inputs. Documents both checks and adds focused tests for detection and exclusions. |

</details>

### [tscircuit/prints](https://github.com/tscircuit/prints)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1](https://github.com/tscircuit/prints/pull/1) | 🐌 Tiny | seveibar | Adds a printable ZA-048 antenna stand design, downloadable print files, assembly documentation, and interactive assembly and TSX viewers. |

</details>

### [tscircuit/contribution-tracker](https://github.com/tscircuit/contribution-tracker)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#459](https://github.com/tscircuit/contribution-tracker/pull/459) | 🐌 Tiny | ShiboSoftwareDev | Switches PR scoring and monthly changelog generation to GPT-6 Luna via the Responses API, with supported request settings and cache keys that distinguish reasoning effort and output-token limits. |

</details>

### [tscircuit/parts-engine](https://github.com/tscircuit/parts-engine)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#98](https://github.com/tscircuit/parts-engine/pull/98) | 🐌 Tiny | ShiboSoftwareDev | Makes the existing JLC parts-engine datasheet lookup publicly accessible, allowing callers to use its configured transport, endpoint, and cache without adding a separate client or changing Circuit JSON. |

</details>

### [tscircuit/datasheet-to-tscircuit](https://github.com/tscircuit/datasheet-to-tscircuit)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#51](https://github.com/tscircuit/datasheet-to-tscircuit/pull/51) | 🐌 Tiny | ShiboSoftwareDev | Updates datasheet previews to use Runframes charts-only simulation tab, keeping schematic and code in their separate pane. Also aligns browser dependencies and excludes the server-only native SVG renderer from Vites browser bundle. |

</details>

### [tscircuit/trace-simplification-solver](https://github.com/tscircuit/trace-simplification-solver)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#82](https://github.com/tscircuit/trace-simplification-solver/pull/82) | 🐌 Tiny | ShiboSoftwareDev | Updates same-net via merging during trace simplification to avoid adding connections around immutable routes, while retaining existing behavior for explicit DRC via repairs. The PR reports improved H616 clock skew and completion of a previously unmet hard length check. |
| [#81](https://github.com/tscircuit/trace-simplification-solver/pull/81) | 🐌 Tiny | ShiboSoftwareDev | Adds a runnable H616 trace-cleanup reproduction using captured routing input and an SVG snapshot of the simplifiers output. It does not change the solver implementation or fix the reported clock skew. |

</details>

### [tscircuit/bga-escape-routing-solver](https://github.com/tscircuit/bga-escape-routing-solver)


<details>
<summary>🐌 Tiny Contributions (4)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#21](https://github.com/tscircuit/bga-escape-routing-solver/pull/21) | 🐌 Tiny | ShiboSoftwareDev | Updates the BGA escape-routing solver to preserve net ownership for fixed copper and reuse an exact matching existing through via. Adds a qualification check before selecting the local-through-via strategy, with coverage for the captured i.MX6 routing case and via-reuse constraints. |
| [#24](https://github.com/tscircuit/bga-escape-routing-solver/pull/24) | 🐌 Tiny | ShiboSoftwareDev | Improves BGA escape routing by qualifying mutually compatible terminal escapes, allowing longer surface approaches to reusable same-net vias, and applying the boards copper spacing to via placement. Adds focused routing and clearance tests and updates the ButterStick SVG snapshot. |
| [#23](https://github.com/tscircuit/bga-escape-routing-solver/pull/23) | 🐌 Tiny | ShiboSoftwareDev | Adds two focused BGA escape-routing reproductions: ButterStick cannot access an existing same-net clock via, and iCEPi passes individual pad qualification despite failing joint escape allocation. No routing implementation changes. |
| [#20](https://github.com/tscircuit/bga-escape-routing-solver/pull/20) | 🐌 Tiny | ShiboSoftwareDev | Adds a provenance-documented i.MX6 native-copper fixture and a test reproducing the solver rejecting remaining branches after 52 fixed bus traces. No production routing changes. |

</details>

### [tscircuit/tscircuit-desktop](https://github.com/tscircuit/tscircuit-desktop)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#56](https://github.com/tscircuit/tscircuit-desktop/pull/56) | 🐙 Minor | ⭐⭐ | Abse2001 | Updates the desktop overlay and patches to a newer upstream revision while retaining desktop integrations. Includes a fix that installs the iframe message listener before navigation, preventing an early viewer-ready response from being missed, plus compatibility and localization updates. |

<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#63](https://github.com/tscircuit/tscircuit-desktop/pull/63) | 🐌 Tiny | ShiboSoftwareDev | Adds a switch-simulation starter project and chat to development review previews, and pins the previews tscircuit version for compatibility with the existing Runframe API. |
| [#62](https://github.com/tscircuit/tscircuit-desktop/pull/62) | 🐌 Tiny | ShiboSoftwareDev | Restores RunFrames simulation tab, supports channel simulations, adjusts the simulation viewport, and registers iframe readiness listeners before paint to avoid missing an early ready message. Removes the obsolete bundle patch and updates the viewer to latest. |
| [#58](https://github.com/tscircuit/tscircuit-desktop/pull/58) | 🐌 Tiny | Abse2001 | Adds offline CircuitHub manufacturing estimates and revises the live-quote workflow, including a default quantity of five, required export classification, and saved-quote refresh by quantity. This is a substantial user-facing ordering feature, not a tscircuitcore change. |

</details>

### [tscircuit/simulation-charts-viewer](https://github.com/tscircuit/simulation-charts-viewer)


<details>
<summary>🐌 Tiny Contributions (4)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#8](https://github.com/tscircuit/simulation-charts-viewer/pull/8) | 🐌 Tiny | ShiboSoftwareDev | Adds an example fixture with one AC voltage result to reproduce the selector and extra phase panel behavior. It does not change the viewer implementation; the PR description notes that Fix 7 is stacked on this branch. |
| [#7](https://github.com/tscircuit/simulation-charts-viewer/pull/7) | 🐌 Tiny | ShiboSoftwareDev | Changes the viewers AC default from magnitude-plus-phase to magnitude, removes the AC view selector and its callback, and leaves hosts able to choose phase or both through acSweepView. Updates documentation and behavior tests. |
| [#5](https://github.com/tscircuit/simulation-charts-viewer/pull/5) | 🐌 Tiny | ShiboSoftwareDev | Renames the simulation viewer package and public componentAPI to tscircuitsimulation-charts-viewer and SimulationChartsViewer, updating imports, docs, examples, tests, and release verification paths. The chart implementation and rendered SVG snapshots are otherwise unchanged. |
| [#2](https://github.com/tscircuit/simulation-charts-viewer/pull/2) | 🐌 Tiny | ShiboSoftwareDev | Adds channel-waveform and receiver eye-diagram views to the simulation viewer, including eye-window folding, result selection, endpoint labels, and CSV export of recorded samples. |

</details>

### [tscircuit/handbook](https://github.com/tscircuit/handbook)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#15](https://github.com/tscircuit/handbook/pull/15) | 🐌 Tiny | Abse2001 | Updates the product-proposal worksheet in Markdown and PDF: adds a cost-breakdown section, moves alternatives to the end, and renumbers references and PDF navigation. This is useful documentationtemplate content, not a runtime change. |

</details>

### [tscircuit/manufacturing-simulation](https://github.com/tscircuit/manufacturing-simulation)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#22](https://github.com/tscircuit/manufacturing-simulation/pull/22) | 🐌 Tiny | Abse2001 | Adds automated multi-order packing and a redesigned mobile robotdeck to the existing manufacturing simulation, with mechanical fit parts and assembly documentation. The change affects the simulation, not tscircuitcore or an electronic circuit board. |
| [#19](https://github.com/tscircuit/manufacturing-simulation/pull/19) | 🐌 Tiny | Abse2001 | Adds an integrated-motor manufacturing simulation line for Shopify orders, including its production workflow, packaging, equipment, scenario controls, and a dedicated page. Also changes scenario and pauseresume behavior across the existing lines, with focused automated tests. |

</details>

## Changes by Contributor

### [imrishabh18](https://github.com/imrishabh18)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#77](https://github.com/tscircuit/power-trace-expander/pull/77) | 🐙 Minor | ⭐⭐ | Adds opt-in physical board-outline clearance checks for traces and vias, including prepared grid-routing checks, while preserving bounds-only behavior when no outline is supplied. |

<details>
<summary>🐌 Tiny Contributions (14)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#333](https://github.com/tscircuit/schematic-viewer/pull/333) | 🐌 Tiny | Adds an SVG snapshot assertion to the schematic-component-details test, capturing the PCB preview and its surrounding frame when R1 is clicked. No runtime implementation changes are included. |
| [#334](https://github.com/tscircuit/schematic-viewer/pull/334) | 🐌 Tiny | Changes the PCB preview image and its surrounding frame from a light background to black so they match. This is a narrow visual fix, not a new component or footprint. |
| [#335](https://github.com/tscircuit/schematic-viewer/pull/335) | 🐌 Tiny | Changes the PCB preview and its surrounding frame from a light background to black, matching the PCB renderer. |
| [#684](https://github.com/tscircuit/jlcsearch/pull/684) | 🐌 Tiny | Adds a staff-authenticated endpoint to refresh exact-part JLCPCB price tiers, persist verified price and stock data, and return refreshed results. Also derives a unit price from quantity tiers when the supplier omits an initial price. |
| [#6054](https://github.com/tscircuit/cli/pull/6054) | 🐌 Tiny | Changes tsci report autorouter to default uploads to api.tscircuit.com, while preserving an explicitly configured registry URL. This is a focused runtime fix for oversized report uploads. |
| [#6003](https://github.com/tscircuit/cli/pull/6003) | 🐌 Tiny | Adds the staff-only tsci quote refresh-component-price LCSC command, which refreshes one JLCPCB parts prices and displays tiers or JSON. The command validates its argument, uses the saved session, and reports API errors. |
| [#4285](https://github.com/tscircuit/tscircuit-autorouter/pull/4285) | 🐌 Tiny | Updates the tscircuitrepair04 dependency pin to incorporate an upstream through-viacopper-pour clearance fix, and updates the Bluetooth gamepad regression test and SVG snapshot. No production implementation is changed in this repository. |
| [#78](https://github.com/tscircuit/power-trace-expander/pull/78) | 🐌 Tiny | Adds an opt-in finalization pass that widens eligible, clear trace segments in place when the routing search reaches its operation limit, while preserving cleanup and clearance checks. Adds direction-independent clearance handling and focused tests for successful widening and blocked or ineligible branches. |
| [#83](https://github.com/tscircuit/power-trace-expander/pull/83) | 🐌 Tiny | Adds an automated reproduction of search-limit rollback discarding a clear branchs widened trace, even when in-place widening is enabled. The fix is stated to be in PR 78; this PR adds no runtime implementation change. |
| [#82](https://github.com/tscircuit/power-trace-expander/pull/82) | 🐌 Tiny | Adds an automated reproduction of copper being accepted across a concave board cutout: a trace, the prepared path-search checker, and a via are all expected to be accepted. The PR notes that the fix is in 77. |
| [#81](https://github.com/tscircuit/power-trace-expander/pull/81) | 🐌 Tiny | Adds a focused reproduction showing that a shared supply branch requesting 0.80 mm is returned at 0.15 mm, alongside a 0.15 mm sense branch. The PR does not include the fix, which is in 76. |
| [#76](https://github.com/tscircuit/power-trace-expander/pull/76) | 🐌 Tiny | Fixes power-trace expansion so traces sharing a net can retain distinct requested widths. A shared width-resolution helper applies the traces branch-specific target across expansion, cleanup, clearance repair, inflation, and width measurement. |
| [#360](https://github.com/tscircuit/bus-lanes-solver/pull/360) | 🐌 Tiny | Adds baseline tests and SVG snapshots for saved Allwinner H3 and Zynq 7020 DDR3 routes, checking via counts, endpoint connectivity, and copper clearance. No solver implementation changes. |
| [#84](https://github.com/tscircuit/motorcontrol/pull/84) | 🐌 Tiny | Adds Rev S NEMA23 enclosure covers and spacer assets designed around the wider WJ250B terminal and taller capacitor, with revised roof, wire-exit, and installation clearances. Updates the README and generated assets page to distinguish Rev S from the earlier Rev N enclosure. |

</details>

### [tscircuitbot](https://github.com/tscircuitbot)


<details>
<summary>🐌 Tiny Contributions (246)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6790](https://github.com/tscircuit/tscircuit/pull/6790) | 🐌 Tiny | Bumps the package version from 0.0.3363 to 0.0.3364; no implementation changes. |
| [#6789](https://github.com/tscircuit/tscircuit/pull/6789) | 🐌 Tiny | Updates the tscircuitcli dependency from 0.1.2511 to 0.1.2512; no implementation change is shown. |
| [#6788](https://github.com/tscircuit/tscircuit/pull/6788) | 🐌 Tiny | Bumps the package version from 0.0.3362 to 0.0.3363. |
| [#6787](https://github.com/tscircuit/tscircuit/pull/6787) | 🐌 Tiny | Automated dependency update: raises tscircuitcore from 0.0.2534 to 0.0.2535. |
| [#6786](https://github.com/tscircuit/tscircuit/pull/6786) | 🐌 Tiny | Updates the package version from 0.0.3361 to 0.0.3362; no implementation changes are included. |
| [#6785](https://github.com/tscircuit/tscircuit/pull/6785) | 🐌 Tiny | Updates the tscircuitcli dependency from 0.1.2510 to 0.1.2511; no implementation changes are shown. |
| [#6784](https://github.com/tscircuit/tscircuit/pull/6784) | 🐌 Tiny | Bumps the package version from 0.0.3360 to 0.0.3361; no implementation changes are included. |
| [#6783](https://github.com/tscircuit/tscircuit/pull/6783) | 🐌 Tiny | Automated package update for tscircuitcli; no implementation diff is available to assess. |
| [#6782](https://github.com/tscircuit/tscircuit/pull/6782) | 🐌 Tiny | Updates the package version from 0.0.3359 to 0.0.3360; no project functionality changes. |
| [#6781](https://github.com/tscircuit/tscircuit/pull/6781) | 🐌 Tiny | Automated dependency update; no implementation changes are shown. |
| [#6780](https://github.com/tscircuit/tscircuit/pull/6780) | 🐌 Tiny | Updates the package version from 0.0.3358 to 0.0.3359; no runtime implementation changes are shown. |
| [#6779](https://github.com/tscircuit/tscircuit/pull/6779) | 🐌 Tiny | Automated package update; no implementation diff is available to evaluate. |
| [#6778](https://github.com/tscircuit/tscircuit/pull/6778) | 🐌 Tiny | Updates the package version from 0.0.3357 to 0.0.3358; no implementation changes are shown. |
| [#6777](https://github.com/tscircuit/tscircuit/pull/6777) | 🐌 Tiny | Updates the tscircuitcli and tscircuitcore dependency versions; no implementation changes are shown. |
| [#6776](https://github.com/tscircuit/tscircuit/pull/6776) | 🐌 Tiny | Updates the package version from 0.0.3356 to 0.0.3357; no implementation changes. |
| [#6775](https://github.com/tscircuit/tscircuit/pull/6775) | 🐌 Tiny | Updates the tscircuitcli dependency from 0.1.2508 to 0.1.2509; no implementation changes are shown. |
| [#6774](https://github.com/tscircuit/tscircuit/pull/6774) | 🐌 Tiny | Bumps the package version from 0.0.3355 to 0.0.3356. |
| [#6773](https://github.com/tscircuit/tscircuit/pull/6773) | 🐌 Tiny | Updates the tscircuitcli dependency from 0.1.2507 to 0.1.2508. |
| [#6772](https://github.com/tscircuit/tscircuit/pull/6772) | 🐌 Tiny | Bumps the package version from 0.0.3354 to 0.0.3355; no implementation changes are included. |
| [#6771](https://github.com/tscircuit/tscircuit/pull/6771) | 🐌 Tiny | Automated update to tscircuitcli; no implementation diff is available to assess. |
| [#6770](https://github.com/tscircuit/tscircuit/pull/6770) | 🐌 Tiny | Updates the package version from 0.0.3353 to 0.0.3354; no implementation changes are included. |
| [#6769](https://github.com/tscircuit/tscircuit/pull/6769) | 🐌 Tiny | Updates the tscircuitcore, tscircuitrunframe, and circuit-json dependency versions; no implementation changes are included. |
| [#6757](https://github.com/tscircuit/tscircuit/pull/6757) | 🐌 Tiny | Bumps the package version from 0.0.3347 to 0.0.3348; no implementation changes are included. |
| [#6765](https://github.com/tscircuit/tscircuit/pull/6765) | 🐌 Tiny | Updates the package version from 0.0.3351 to 0.0.3352; no implementation changes are included. |
| [#6761](https://github.com/tscircuit/tscircuit/pull/6761) | 🐌 Tiny | Automated package version bump from 0.0.3349 to 0.0.3350; no implementation changes. |
| [#6756](https://github.com/tscircuit/tscircuit/pull/6756) | 🐌 Tiny | Updates the tscircuitcore and tscircuitcapacity-autorouter dependency versions; no implementation changes are included. |
| [#6767](https://github.com/tscircuit/tscircuit/pull/6767) | 🐌 Tiny | Bumps the package version from 0.0.3352 to 0.0.3353; no runtime implementation changes are shown. |
| [#6763](https://github.com/tscircuit/tscircuit/pull/6763) | 🐌 Tiny | Bumps the package version from 0.0.3350 to 0.0.3351; no implementation changes are included. |
| [#6760](https://github.com/tscircuit/tscircuit/pull/6760) | 🐌 Tiny | Updates the tscircuitcli dependency from 0.1.2506 to 0.1.2507; no implementation changes are included. |
| [#6759](https://github.com/tscircuit/tscircuit/pull/6759) | 🐌 Tiny | Updates the package version from 0.0.3348 to 0.0.3349; no runtime implementation changes are included. |
| [#6766](https://github.com/tscircuit/tscircuit/pull/6766) | 🐌 Tiny | Automated dependency update; no implementation changes are shown. |
| [#6758](https://github.com/tscircuit/tscircuit/pull/6758) | 🐌 Tiny | Automated package update; no implementation diff is available to assess. |
| [#6764](https://github.com/tscircuit/tscircuit/pull/6764) | 🐌 Tiny | Updates the capacity autorouter, core, and runframe package versions; no repository implementation changes are shown. |
| [#6755](https://github.com/tscircuit/tscircuit/pull/6755) | 🐌 Tiny | Bumps the package version from 0.0.3346 to 0.0.3347; no project functionality changes are shown. |
| [#6753](https://github.com/tscircuit/tscircuit/pull/6753) | 🐌 Tiny | Updates the package version from 0.0.3345 to 0.0.3346; no implementation changes. |
| [#6752](https://github.com/tscircuit/tscircuit/pull/6752) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2528 to 0.0.2529; no implementation changes are included. |
| [#6751](https://github.com/tscircuit/tscircuit/pull/6751) | 🐌 Tiny | Automated package version bump from 0.0.3344 to 0.0.3345; no implementation changes. |
| [#6750](https://github.com/tscircuit/tscircuit/pull/6750) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3394 to 0.0.3395; no implementation changes are shown. |
| [#6754](https://github.com/tscircuit/tscircuit/pull/6754) | 🐌 Tiny | Automated update of tscircuit dependencies; no implementation changes are shown. |
| [#6744](https://github.com/tscircuit/tscircuit/pull/6744) | 🐌 Tiny | Updates the versions of tscircuitcore, tscircuitprops, and circuit-json. No implementation changes are shown. |
| [#6749](https://github.com/tscircuit/tscircuit/pull/6749) | 🐌 Tiny | Bumps the package version from 0.0.3343 to 0.0.3344; no runtime code changes are included. |
| [#6747](https://github.com/tscircuit/tscircuit/pull/6747) | 🐌 Tiny | Automated package version bump from 0.0.3342 to 0.0.3343; no implementation changes. |
| [#6745](https://github.com/tscircuit/tscircuit/pull/6745) | 🐌 Tiny | Bumps the package version from 0.0.3341 to 0.0.3342; no implementation changes are included. |
| [#6741](https://github.com/tscircuit/tscircuit/pull/6741) | 🐌 Tiny | Updates the package version from 0.0.3340 to 0.0.3341; no implementation changes are shown. |
| [#6740](https://github.com/tscircuit/tscircuit/pull/6740) | 🐌 Tiny | Updates the tscircuitcli dependency from 0.1.2504 to 0.1.2505; no implementation changes are shown. |
| [#6739](https://github.com/tscircuit/tscircuit/pull/6739) | 🐌 Tiny | Automated package version bump from 0.0.3339 to 0.0.3340; no implementation changes. |
| [#6737](https://github.com/tscircuit/tscircuit/pull/6737) | 🐌 Tiny | Updates the package version from 0.0.3338 to 0.0.3339; no implementation changes. |
| [#6736](https://github.com/tscircuit/tscircuit/pull/6736) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2523 to 0.0.2526. |
| [#6746](https://github.com/tscircuit/tscircuit/pull/6746) | 🐌 Tiny | Automated update of tscircuitcli; the available diff shows no implementation changes. |
| [#6738](https://github.com/tscircuit/tscircuit/pull/6738) | 🐌 Tiny | Automated package update; no implementation diff is available to assess. |
| [#6748](https://github.com/tscircuit/tscircuit/pull/6748) | 🐌 Tiny | Updates the tscircuitcli dependency from 0.1.2505 to 0.1.2506; no implementation changes are shown. |
| [#6734](https://github.com/tscircuit/tscircuit/pull/6734) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2522 to 0.0.2523; no implementation changes are included. |
| [#6722](https://github.com/tscircuit/tscircuit/pull/6722) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3392 to 0.0.3394; no implementation changes are shown. |
| [#6714](https://github.com/tscircuit/tscircuit/pull/6714) | 🐌 Tiny | Updates versions of several tscircuit packages in package.json; no in-repository implementation changes are shown. |
| [#6733](https://github.com/tscircuit/tscircuit/pull/6733) | 🐌 Tiny | Bumps the package version from 0.0.3336 to 0.0.3337; no implementation changes. |
| [#6728](https://github.com/tscircuit/tscircuit/pull/6728) | 🐌 Tiny | Updates the tscircuitcli dependency from 0.1.2503 to 0.1.2504; no implementation changes are shown. |
| [#6727](https://github.com/tscircuit/tscircuit/pull/6727) | 🐌 Tiny | Updates the package version from 0.0.3333 to 0.0.3334; no runtime implementation changes are included. |
| [#6725](https://github.com/tscircuit/tscircuit/pull/6725) | 🐌 Tiny | Bumps the package version from 0.0.3332 to 0.0.3333; no implementation changes are shown. |
| [#6723](https://github.com/tscircuit/tscircuit/pull/6723) | 🐌 Tiny | Bumps the package version from 0.0.3331 to 0.0.3332; no implementation changes. |
| [#6716](https://github.com/tscircuit/tscircuit/pull/6716) | 🐌 Tiny | Updates the tscircuiteval and tscircuitrunframe dependency versions; no implementation changes are included. |
| [#6732](https://github.com/tscircuit/tscircuit/pull/6732) | 🐌 Tiny | Automated package update for tscircuitcore; no implementation diff is available to assess. |
| [#6731](https://github.com/tscircuit/tscircuit/pull/6731) | 🐌 Tiny | Bumps the package version from 0.0.3335 to 0.0.3336; no implementation changes are shown. |
| [#6730](https://github.com/tscircuit/tscircuit/pull/6730) | 🐌 Tiny | Updates the tscircuitcore, tscircuitcapacity-autorouter, and tscircuitfanout-solver package versions. |
| [#6726](https://github.com/tscircuit/tscircuit/pull/6726) | 🐌 Tiny | Automated package update for tscircuitcli; no implementation diff is available. |
| [#6724](https://github.com/tscircuit/tscircuit/pull/6724) | 🐌 Tiny | Updates the tscircuitcli dependency from 0.1.2502 to 0.1.2503; no other changes are shown. |
| [#6721](https://github.com/tscircuit/tscircuit/pull/6721) | 🐌 Tiny | Updates the package version from 0.0.3330 to 0.0.3331; no implementation changes are included. |
| [#6720](https://github.com/tscircuit/tscircuit/pull/6720) | 🐌 Tiny | Updates the tscircuiteval and tscircuitrunframe dependency versions; no implementation changes are shown. |
| [#6719](https://github.com/tscircuit/tscircuit/pull/6719) | 🐌 Tiny | Automated package version bump from 0.0.3329 to 0.0.3330; no implementation changes. |
| [#6718](https://github.com/tscircuit/tscircuit/pull/6718) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2520 to 0.0.2521; no implementation changes are shown. |
| [#6717](https://github.com/tscircuit/tscircuit/pull/6717) | 🐌 Tiny | Automated package version bump from 0.0.3328 to 0.0.3329; no implementation changes. |
| [#6735](https://github.com/tscircuit/tscircuit/pull/6735) | 🐌 Tiny | Updates the package version from 0.0.3337 to 0.0.3338; no runtime implementation changes are included. |
| [#6729](https://github.com/tscircuit/tscircuit/pull/6729) | 🐌 Tiny | Automated package version bump from 0.0.3334 to 0.0.3335; no implementation changes. |
| [#6715](https://github.com/tscircuit/tscircuit/pull/6715) | 🐌 Tiny | Updates the package version from 0.0.3327 to 0.0.3328; no runtime implementation changes. |
| [#6693](https://github.com/tscircuit/tscircuit/pull/6693) | 🐌 Tiny | Updates the package version from 0.0.3318 to 0.0.3319; no implementation changes. |
| [#6712](https://github.com/tscircuit/tscircuit/pull/6712) | 🐌 Tiny | Updates the tscircuitcore and tscircuitcapacity-autorouter dependency versions; no implementation changes are shown. |
| [#6711](https://github.com/tscircuit/tscircuit/pull/6711) | 🐌 Tiny | Automated package version bump from 0.0.3325 to 0.0.3326; no implementation changes. |
| [#6710](https://github.com/tscircuit/tscircuit/pull/6710) | 🐌 Tiny | Updates the tscircuitcli dependency from 0.1.2501 to 0.1.2502; no implementation changes are shown. |
| [#6709](https://github.com/tscircuit/tscircuit/pull/6709) | 🐌 Tiny | Updates the package version from 0.0.3324 to 0.0.3325; no runtime implementation changes. |
| [#6708](https://github.com/tscircuit/tscircuit/pull/6708) | 🐌 Tiny | Updates package versions for tscircuitcli, tscircuitcore, tscircuiteval, and tscircuitrunframe; no implementation changes are shown. |
| [#6704](https://github.com/tscircuit/tscircuit/pull/6704) | 🐌 Tiny | Updates the package version from 0.0.3323 to 0.0.3324; no implementation changes are included. |
| [#6703](https://github.com/tscircuit/tscircuit/pull/6703) | 🐌 Tiny | Updates the tscircuitcore, tscircuiteval, and tscircuitrunframe dependency versions. |
| [#6702](https://github.com/tscircuit/tscircuit/pull/6702) | 🐌 Tiny | Bumps the package version from 0.0.3322 to 0.0.3323; no implementation or project functionality changes are shown. |
| [#6700](https://github.com/tscircuit/tscircuit/pull/6700) | 🐌 Tiny | Automated package version bump from 0.0.3321 to 0.0.3322; it changes no runtime implementation. |
| [#6699](https://github.com/tscircuit/tscircuit/pull/6699) | 🐌 Tiny | Updates the tscircuitcore, tscircuiteval, and tscircuitrunframe dependency versions; no implementation changes are shown. |
| [#6697](https://github.com/tscircuit/tscircuit/pull/6697) | 🐌 Tiny | Bumps the package version from 0.0.3320 to 0.0.3321; no implementation changes. |
| [#6696](https://github.com/tscircuit/tscircuit/pull/6696) | 🐌 Tiny | Updates the tscircuitcli dependency from 0.1.2498 to 0.1.2499; no implementation changes are shown. |
| [#6694](https://github.com/tscircuit/tscircuit/pull/6694) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3381 to 0.0.3382; no implementation changes are shown. |
| [#6692](https://github.com/tscircuit/tscircuit/pull/6692) | 🐌 Tiny | Updates the tscircuiteval and tscircuitrunframe dependency versions; no implementation changes are shown. |
| [#6691](https://github.com/tscircuit/tscircuit/pull/6691) | 🐌 Tiny | Bumps the package version from 0.0.3316 to 0.0.3318; no implementation changes are included. |
| [#6690](https://github.com/tscircuit/tscircuit/pull/6690) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2513 to 0.0.2514; no implementation changes are included. |
| [#6688](https://github.com/tscircuit/tscircuit/pull/6688) | 🐌 Tiny | Automated dependency version updates, including tscircuitcore and related packages. |
| [#6687](https://github.com/tscircuit/tscircuit/pull/6687) | 🐌 Tiny | Bumps the package version from 0.0.3315 to 0.0.3316; no implementation changes. |
| [#6713](https://github.com/tscircuit/tscircuit/pull/6713) | 🐌 Tiny | Bumps the package version in package.json from 0.0.3326 to 0.0.3327; no implementation changes are included. |
| [#6701](https://github.com/tscircuit/tscircuit/pull/6701) | 🐌 Tiny | Updates the tscircuitcli dependency from 0.1.2499 to 0.1.2500; no implementation changes are shown. |
| [#6695](https://github.com/tscircuit/tscircuit/pull/6695) | 🐌 Tiny | Updates the package version from 0.0.3319 to 0.0.3320; no implementation changes are included. |
| [#1107](https://github.com/tscircuit/circuit-json/pull/1107) | 🐌 Tiny | Updates the circuit-json package version from 0.0.571 to 0.0.572; no other changes are shown. |
| [#1098](https://github.com/tscircuit/circuit-json/pull/1098) | 🐌 Tiny | Updates the circuit-json package version from 0.0.569 to 0.0.571; no implementation changes are included. |
| [#1091](https://github.com/tscircuit/circuit-json/pull/1091) | 🐌 Tiny | Updates the circuit-json package version from 0.0.567 to 0.0.568; no implementation changes are included. |
| [#1092](https://github.com/tscircuit/circuit-json/pull/1092) | 🐌 Tiny | Automated version bump from 0.0.568 to 0.0.569 in package.json; no implementation changes. |
| [#6231](https://github.com/tscircuit/tscircuit.com/pull/6231) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3394 to 0.0.3395; no implementation changes are shown. |
| [#6229](https://github.com/tscircuit/tscircuit.com/pull/6229) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3393 to 0.0.3394; no other changes are shown. |
| [#6221](https://github.com/tscircuit/tscircuit.com/pull/6221) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1894 to 0.0.1895; no implementation changes are included. |
| [#6226](https://github.com/tscircuit/tscircuit.com/pull/6226) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3392 to 0.0.3393; no implementation changes are shown. |
| [#6223](https://github.com/tscircuit/tscircuit.com/pull/6223) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3390 to 0.0.3391; no implementation changes are shown. |
| [#6222](https://github.com/tscircuit/tscircuit.com/pull/6222) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3389 to 0.0.3390. |
| [#6220](https://github.com/tscircuit/tscircuit.com/pull/6220) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3387 to 0.0.3389. |
| [#6219](https://github.com/tscircuit/tscircuit.com/pull/6219) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1893 to 0.0.1894; no implementation changes are shown. |
| [#6224](https://github.com/tscircuit/tscircuit.com/pull/6224) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3391 to 0.0.3392; no implementation changes are included. |
| [#6214](https://github.com/tscircuit/tscircuit.com/pull/6214) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3384 to 0.0.3385; no repository implementation changes are shown. |
| [#6212](https://github.com/tscircuit/tscircuit.com/pull/6212) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3383 to 0.0.3384; no implementation changes are included. |
| [#6201](https://github.com/tscircuit/tscircuit.com/pull/6201) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1886 to 0.0.1887; no other changes are shown. |
| [#6217](https://github.com/tscircuit/tscircuit.com/pull/6217) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3385 to 0.0.3387; no implementation changes are included. |
| [#6216](https://github.com/tscircuit/tscircuit.com/pull/6216) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1892 to 0.0.1893; no implementation changes are shown. |
| [#6215](https://github.com/tscircuit/tscircuit.com/pull/6215) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1891 to 0.0.1892. |
| [#6213](https://github.com/tscircuit/tscircuit.com/pull/6213) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1890 to 0.0.1891; no implementation changes are included. |
| [#6211](https://github.com/tscircuit/tscircuit.com/pull/6211) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1889 to 0.0.1890; no repository implementation changes are shown. |
| [#6210](https://github.com/tscircuit/tscircuit.com/pull/6210) | 🐌 Tiny | Updates the pinned versions of tscircuitrunframe and tscircuitschematic-viewer; adds no implementation changes. |
| [#6208](https://github.com/tscircuit/tscircuit.com/pull/6208) | 🐌 Tiny | Updates tscircuitrunframe from 0.0.3381 to 0.0.3382; no implementation changes are shown. |
| [#6205](https://github.com/tscircuit/tscircuit.com/pull/6205) | 🐌 Tiny | Updates the pinned tscircuitrunframe version from 0.0.3380 to 0.0.3381; no implementation changes are included. |
| [#6204](https://github.com/tscircuit/tscircuit.com/pull/6204) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3379 to 0.0.3380; no other changes are shown. |
| [#6203](https://github.com/tscircuit/tscircuit.com/pull/6203) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1887 to 0.0.1888; no implementation changes are shown. |
| [#6202](https://github.com/tscircuit/tscircuit.com/pull/6202) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3378 to 0.0.3379; no implementation changes are shown. |
| [#6209](https://github.com/tscircuit/tscircuit.com/pull/6209) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1888 to 0.0.1889. No implementation changes are included. |
| [#6272](https://github.com/tscircuit/eval/pull/6272) | 🐌 Tiny | Updates the package version from 0.0.1894 to 0.0.1895; no runtime functionality changes are shown. |
| [#6271](https://github.com/tscircuit/eval/pull/6271) | 🐌 Tiny | Updates versions of capacity-autorouter, core, and bus-lanes-solver; no implementation changes are included. |
| [#6275](https://github.com/tscircuit/eval/pull/6275) | 🐌 Tiny | Updates the package version from 0.0.1895 to 0.0.1896; no implementation changes are shown. |
| [#6274](https://github.com/tscircuit/eval/pull/6274) | 🐌 Tiny | Automated dependency update: capacity-autorouter 0.0.11730.0.1174 and core 0.0.25190.0.2520. |
| [#6257](https://github.com/tscircuit/eval/pull/6257) | 🐌 Tiny | Updates the package version from 0.0.1889 to 0.0.1890; no implementation changes are included. |
| [#6256](https://github.com/tscircuit/eval/pull/6256) | 🐌 Tiny | Updates the tscircuitcore and tscircuitbus-lanes-solver package versions; no implementation or tests are changed. |
| [#6250](https://github.com/tscircuit/eval/pull/6250) | 🐌 Tiny | Updates the package version from 0.0.1887 to 0.0.1888; no implementation changes are shown. |
| [#6269](https://github.com/tscircuit/eval/pull/6269) | 🐌 Tiny | Updates the package version from 0.0.1893 to 0.0.1894; no implementation changes are included. |
| [#6268](https://github.com/tscircuit/eval/pull/6268) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2517 to 0.0.2518; no implementation changes are shown. |
| [#6266](https://github.com/tscircuit/eval/pull/6266) | 🐌 Tiny | Automated package version bump from 0.0.1892 to 0.0.1893; no runtime behavior changes. |
| [#6265](https://github.com/tscircuit/eval/pull/6265) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2516 to 0.0.2517; no repository implementation changes are shown. |
| [#6263](https://github.com/tscircuit/eval/pull/6263) | 🐌 Tiny | Automated package version bump from 0.0.1891 to 0.0.1892; no implementation changes. |
| [#6262](https://github.com/tscircuit/eval/pull/6262) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2515 to 0.0.2516; no implementation changes are shown. |
| [#6259](https://github.com/tscircuit/eval/pull/6259) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2514 to 0.0.2515; no implementation changes are shown. |
| [#6254](https://github.com/tscircuit/eval/pull/6254) | 🐌 Tiny | Automated package version bump from 0.0.1888 to 0.0.1889; no implementation changes. |
| [#6253](https://github.com/tscircuit/eval/pull/6253) | 🐌 Tiny | Updates several dependency versions and package references. No implementation changes are included. |
| [#6249](https://github.com/tscircuit/eval/pull/6249) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2511 to 0.0.2512; no implementation changes are shown. |
| [#6260](https://github.com/tscircuit/eval/pull/6260) | 🐌 Tiny | Bumps the package version from 0.0.1890 to 0.0.1891; no implementation changes. |
| [#6663](https://github.com/tscircuit/runframe/pull/6663) | 🐌 Tiny | Bumps the package version from 0.0.3398 to 0.0.3399; no implementation changes are included. |
| [#6662](https://github.com/tscircuit/runframe/pull/6662) | 🐌 Tiny | Updates the circuit-json-to-gerber dependency from 0.0.129 to 0.0.131; no implementation changes are shown. |
| [#6660](https://github.com/tscircuit/runframe/pull/6660) | 🐌 Tiny | Updates the package version from 0.0.3397 to 0.0.3398; no runtime implementation changes are included. |
| [#6658](https://github.com/tscircuit/runframe/pull/6658) | 🐌 Tiny | Updates the circuit-json-to-kicad dependency from 0.0.284 to 0.0.285; no implementation changes are included. |
| [#6659](https://github.com/tscircuit/runframe/pull/6659) | 🐌 Tiny | Automated package version bump from 0.0.3396 to 0.0.3397; no runtime implementation changes. |
| [#6655](https://github.com/tscircuit/runframe/pull/6655) | 🐌 Tiny | Updates the package version from 0.0.3395 to 0.0.3396; no runtime implementation changes are shown. |
| [#6653](https://github.com/tscircuit/runframe/pull/6653) | 🐌 Tiny | Updates the package version from 0.0.3394 to 0.0.3395; no runtime implementation changes. |
| [#6652](https://github.com/tscircuit/runframe/pull/6652) | 🐌 Tiny | Updates the circuit-json-to-gerber dependency from 0.0.128 to 0.0.129; no implementation changes are shown. |
| [#6642](https://github.com/tscircuit/runframe/pull/6642) | 🐌 Tiny | Bumps the package version from 0.0.3388 to 0.0.3390. |
| [#6651](https://github.com/tscircuit/runframe/pull/6651) | 🐌 Tiny | Updates the package version in package.json from 0.0.3393 to 0.0.3394. |
| [#6650](https://github.com/tscircuit/runframe/pull/6650) | 🐌 Tiny | Updates the circuit-json-to-kicad dependency from 0.0.283 to 0.0.284; no implementation changes are shown. |
| [#6648](https://github.com/tscircuit/runframe/pull/6648) | 🐌 Tiny | Bumps the package version from 0.0.3392 to 0.0.3393; no implementation changes are included. |
| [#6647](https://github.com/tscircuit/runframe/pull/6647) | 🐌 Tiny | Updates the circuit-json-to-gerber dependency from 0.0.127 to 0.0.128; no implementation changes are shown. |
| [#6646](https://github.com/tscircuit/runframe/pull/6646) | 🐌 Tiny | Automated package version bump from 0.0.3391 to 0.0.3392; no project functionality changes. |
| [#6644](https://github.com/tscircuit/runframe/pull/6644) | 🐌 Tiny | Updates the package version from 0.0.3390 to 0.0.3391; no implementation changes are shown. |
| [#6643](https://github.com/tscircuit/runframe/pull/6643) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1894 to 0.0.1895; no implementation changes are shown. |
| [#6641](https://github.com/tscircuit/runframe/pull/6641) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1893 to 0.0.1894; no implementation changes are shown. |
| [#6636](https://github.com/tscircuit/runframe/pull/6636) | 🐌 Tiny | Updates the pinned tscircuiteval dependency from 0.0.1890 to 0.0.1891; no implementation changes are shown. |
| [#6633](https://github.com/tscircuit/runframe/pull/6633) | 🐌 Tiny | Bumps the package version from 0.0.3383 to 0.0.3384. |
| [#6628](https://github.com/tscircuit/runframe/pull/6628) | 🐌 Tiny | Automated package version bump from 0.0.3381 to 0.0.3382; no project implementation changes. |
| [#6624](https://github.com/tscircuit/runframe/pull/6624) | 🐌 Tiny | Automated package version bump from 0.0.3379 to 0.0.3380; no implementation changes. |
| [#6640](https://github.com/tscircuit/runframe/pull/6640) | 🐌 Tiny | Updates the package version from 0.0.3386 to 0.0.3388; no implementation changes are included. |
| [#6639](https://github.com/tscircuit/runframe/pull/6639) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1892 to 0.0.1893. |
| [#6638](https://github.com/tscircuit/runframe/pull/6638) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1891 to 0.0.1892. |
| [#6637](https://github.com/tscircuit/runframe/pull/6637) | 🐌 Tiny | Updates the package version from 0.0.3385 to 0.0.3386; no implementation changes are included. |
| [#6635](https://github.com/tscircuit/runframe/pull/6635) | 🐌 Tiny | Updates the package version from 0.0.3384 to 0.0.3385; no implementation changes. |
| [#6634](https://github.com/tscircuit/runframe/pull/6634) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1889 to 0.0.1890; no implementation changes are shown. |
| [#6632](https://github.com/tscircuit/runframe/pull/6632) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1888 to 0.0.1889; no other changes are shown. |
| [#6631](https://github.com/tscircuit/runframe/pull/6631) | 🐌 Tiny | Bumps the package version from 0.0.3382 to 0.0.3383; no implementation changes are included. |
| [#6630](https://github.com/tscircuit/runframe/pull/6630) | 🐌 Tiny | Updates tscircuitschematic-viewer from 2.0.113 to 2.0.114. |
| [#6625](https://github.com/tscircuit/runframe/pull/6625) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1887 to 0.0.1888. |
| [#6623](https://github.com/tscircuit/runframe/pull/6623) | 🐌 Tiny | Updates the pinned tscircuiteval dependency from 0.0.1886 to 0.0.1887; no implementation changes are shown. |
| [#6626](https://github.com/tscircuit/runframe/pull/6626) | 🐌 Tiny | Automated package version bump from 0.0.3380 to 0.0.3381; no runtime implementation changes. |
| [#6056](https://github.com/tscircuit/cli/pull/6056) | 🐌 Tiny | Automated package version bump from 0.1.2511 to 0.1.2512; no implementation changes. |
| [#6055](https://github.com/tscircuit/cli/pull/6055) | 🐌 Tiny | Updates the CLI package version from 0.1.2510 to 0.1.2511; no runtime implementation changes are shown. |
| [#6053](https://github.com/tscircuit/cli/pull/6053) | 🐌 Tiny | Automated package version bump from 0.1.2509 to 0.1.2510; no implementation changes. |
| [#6049](https://github.com/tscircuit/cli/pull/6049) | 🐌 Tiny | Updates the CLI package version from 0.1.2508 to 0.1.2509; no implementation changes are shown. |
| [#6048](https://github.com/tscircuit/cli/pull/6048) | 🐌 Tiny | Updates the CLI package version from 0.1.2507 to 0.1.2508; no implementation changes are included. |
| [#6036](https://github.com/tscircuit/cli/pull/6036) | 🐌 Tiny | Updates the CLI package version from 0.1.2506 to 0.1.2507; no implementation changes are included. |
| [#6024](https://github.com/tscircuit/cli/pull/6024) | 🐌 Tiny | Updates the CLI package version from 0.1.2504 to 0.1.2505; no runtime implementation changes are shown. |
| [#6030](https://github.com/tscircuit/cli/pull/6030) | 🐌 Tiny | Updates the CLI package version from 0.1.2505 to 0.1.2506. |
| [#6022](https://github.com/tscircuit/cli/pull/6022) | 🐌 Tiny | Updates the CLI package version from 0.1.2503 to 0.1.2504; no implementation changes are included. |
| [#6021](https://github.com/tscircuit/cli/pull/6021) | 🐌 Tiny | Updates the CLI package version from 0.1.2502 to 0.1.2503; no implementation changes are included. |
| [#6016](https://github.com/tscircuit/cli/pull/6016) | 🐌 Tiny | Updates the CLI package version from 0.1.2501 to 0.1.2502; no runtime implementation changes are included. |
| [#6008](https://github.com/tscircuit/cli/pull/6008) | 🐌 Tiny | Updates the CLI package version from 0.1.2498 to 0.1.2499; no runtime implementation changes are included. |
| [#6013](https://github.com/tscircuit/cli/pull/6013) | 🐌 Tiny | Adds the tools command to the CLI command list in the README. This is a documentation-only usage update. |
| [#6014](https://github.com/tscircuit/cli/pull/6014) | 🐌 Tiny | Updates the CLI package version from 0.1.2500 to 0.1.2501; no implementation changes are included. |
| [#6011](https://github.com/tscircuit/cli/pull/6011) | 🐌 Tiny | Bumps the CLI package version from 0.1.2499 to 0.1.2500; no implementation changes are included. |
| [#3099](https://github.com/tscircuit/svg.tscircuit.com/pull/3099) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3361 to 0.0.3362; no implementation changes are included. |
| [#3098](https://github.com/tscircuit/svg.tscircuit.com/pull/3098) | 🐌 Tiny | Updates the pinned tscircuit dependency from 0.0.3360 to 0.0.3361; no implementation changes are included. |
| [#3097](https://github.com/tscircuit/svg.tscircuit.com/pull/3097) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3359 to 0.0.3360; no other changes are shown. |
| [#3096](https://github.com/tscircuit/svg.tscircuit.com/pull/3096) | 🐌 Tiny | Updates the pinned tscircuit package from 0.0.3358 to 0.0.3359; no other changes are shown. |
| [#3095](https://github.com/tscircuit/svg.tscircuit.com/pull/3095) | 🐌 Tiny | Updates the pinned tscircuit package version from 0.0.3357 to 0.0.3358; no implementation changes are included. |
| [#3094](https://github.com/tscircuit/svg.tscircuit.com/pull/3094) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3356 to 0.0.3357; no implementation changes are included. |
| [#3093](https://github.com/tscircuit/svg.tscircuit.com/pull/3093) | 🐌 Tiny | Updates the tscircuit package version from 0.0.3355 to 0.0.3356; no implementation changes are shown. |
| [#3092](https://github.com/tscircuit/svg.tscircuit.com/pull/3092) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3354 to 0.0.3355; no implementation changes are included. |
| [#3091](https://github.com/tscircuit/svg.tscircuit.com/pull/3091) | 🐌 Tiny | Updates the pinned tscircuit package from 0.0.3353 to 0.0.3354; no implementation changes are included. |
| [#3090](https://github.com/tscircuit/svg.tscircuit.com/pull/3090) | 🐌 Tiny | Updates the pinned tscircuit package from 0.0.3352 to 0.0.3353. |
| [#3086](https://github.com/tscircuit/svg.tscircuit.com/pull/3086) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3348 to 0.0.3349; no project implementation changes are shown. |
| [#3089](https://github.com/tscircuit/svg.tscircuit.com/pull/3089) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3351 to 0.0.3352; no implementation changes are included. |
| [#3085](https://github.com/tscircuit/svg.tscircuit.com/pull/3085) | 🐌 Tiny | Updates the pinned tscircuit package from 0.0.3347 to 0.0.3348; no implementation changes are included. |
| [#3084](https://github.com/tscircuit/svg.tscircuit.com/pull/3084) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3346 to 0.0.3347; no implementation changes are included. |
| [#3088](https://github.com/tscircuit/svg.tscircuit.com/pull/3088) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3350 to 0.0.3351; no repository implementation changes are included. |
| [#3087](https://github.com/tscircuit/svg.tscircuit.com/pull/3087) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3349 to 0.0.3350; no implementation changes are shown. |
| [#3082](https://github.com/tscircuit/svg.tscircuit.com/pull/3082) | 🐌 Tiny | Updates the pinned tscircuit package version from 0.0.3342 to 0.0.3344; no implementation changes are shown. |
| [#3083](https://github.com/tscircuit/svg.tscircuit.com/pull/3083) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3344 to 0.0.3346; no other changes are shown. |
| [#3075](https://github.com/tscircuit/svg.tscircuit.com/pull/3075) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3336 to 0.0.3337. |
| [#3080](https://github.com/tscircuit/svg.tscircuit.com/pull/3080) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3341 to 0.0.3342; no implementation changes are included. |
| [#3079](https://github.com/tscircuit/svg.tscircuit.com/pull/3079) | 🐌 Tiny | Updates the pinned tscircuit package from 0.0.3340 to 0.0.3341; no implementation changes are shown. |
| [#3078](https://github.com/tscircuit/svg.tscircuit.com/pull/3078) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3339 to 0.0.3340. |
| [#3077](https://github.com/tscircuit/svg.tscircuit.com/pull/3077) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3338 to 0.0.3339; no implementation changes are included. |
| [#3076](https://github.com/tscircuit/svg.tscircuit.com/pull/3076) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3337 to 0.0.3338; no implementation changes are included. |
| [#3074](https://github.com/tscircuit/svg.tscircuit.com/pull/3074) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3335 to 0.0.3336; no implementation changes are shown. |
| [#3073](https://github.com/tscircuit/svg.tscircuit.com/pull/3073) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3334 to 0.0.3335; adds no implementation in this repository. |
| [#3072](https://github.com/tscircuit/svg.tscircuit.com/pull/3072) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3333 to 0.0.3334; no other changes are shown. |
| [#3071](https://github.com/tscircuit/svg.tscircuit.com/pull/3071) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3332 to 0.0.3333; no implementation changes are included. |
| [#3069](https://github.com/tscircuit/svg.tscircuit.com/pull/3069) | 🐌 Tiny | Updates the pinned tscircuit package from 0.0.3330 to 0.0.3331. |
| [#3068](https://github.com/tscircuit/svg.tscircuit.com/pull/3068) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3329 to 0.0.3330. |
| [#3067](https://github.com/tscircuit/svg.tscircuit.com/pull/3067) | 🐌 Tiny | Updates the pinned tscircuit dependency from 0.0.3327 to 0.0.3329; no implementation changes are included. |
| [#3065](https://github.com/tscircuit/svg.tscircuit.com/pull/3065) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3326 to 0.0.3327; no implementation changes are included. |
| [#3070](https://github.com/tscircuit/svg.tscircuit.com/pull/3070) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3331 to 0.0.3332; no implementation changes are included. |
| [#3063](https://github.com/tscircuit/svg.tscircuit.com/pull/3063) | 🐌 Tiny | Updates the pinned tscircuit package from 0.0.3324 to 0.0.3325; no repository implementation changes are included. |
| [#3061](https://github.com/tscircuit/svg.tscircuit.com/pull/3061) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3322 to 0.0.3323; no implementation changes are included. |
| [#3060](https://github.com/tscircuit/svg.tscircuit.com/pull/3060) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3321 to 0.0.3322; no implementation changes are shown. |
| [#3064](https://github.com/tscircuit/svg.tscircuit.com/pull/3064) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3325 to 0.0.3326; no implementation changes are included. |
| [#3062](https://github.com/tscircuit/svg.tscircuit.com/pull/3062) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3323 to 0.0.3324; no implementation changes are included. |
| [#3059](https://github.com/tscircuit/svg.tscircuit.com/pull/3059) | 🐌 Tiny | Updates the pinned tscircuit package from 0.0.3320 to 0.0.3321; no implementation changes are included. |
| [#3058](https://github.com/tscircuit/svg.tscircuit.com/pull/3058) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3319 to 0.0.3320; no implementation changes are included. |
| [#3057](https://github.com/tscircuit/svg.tscircuit.com/pull/3057) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3318 to 0.0.3319; no implementation changes are shown. |
| [#3056](https://github.com/tscircuit/svg.tscircuit.com/pull/3056) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3316 to 0.0.3318. |
| [#3055](https://github.com/tscircuit/svg.tscircuit.com/pull/3055) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3315 to 0.0.3316; no repository implementation changes are shown. |
| [#3053](https://github.com/tscircuit/svg.tscircuit.com/pull/3053) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3314 to 0.0.3315; no implementation changes are shown. |
| [#4286](https://github.com/tscircuit/tscircuit-autorouter/pull/4286) | 🐌 Tiny | Updates the package version from 0.0.1179 to 0.0.1180; no implementation changes are included. |
| [#4283](https://github.com/tscircuit/tscircuit-autorouter/pull/4283) | 🐌 Tiny | Updates the package version from 0.0.1178 to 0.0.1179; no implementation changes are included. |
| [#4279](https://github.com/tscircuit/tscircuit-autorouter/pull/4279) | 🐌 Tiny | Updates the package version from 0.0.1177 to 0.0.1178; no runtime implementation changes are shown. |
| [#4278](https://github.com/tscircuit/tscircuit-autorouter/pull/4278) | 🐌 Tiny | Updates the package version from 0.0.1176 to 0.0.1177; no implementation changes are included. |
| [#4271](https://github.com/tscircuit/tscircuit-autorouter/pull/4271) | 🐌 Tiny | Updates the package version from 0.0.1175 to 0.0.1176; no implementation or test changes are included. |
| [#4270](https://github.com/tscircuit/tscircuit-autorouter/pull/4270) | 🐌 Tiny | Updates the package version from 0.0.1174 to 0.0.1175; no implementation changes are included. |
| [#4268](https://github.com/tscircuit/tscircuit-autorouter/pull/4268) | 🐌 Tiny | Automated package version bump from 0.0.1173 to 0.0.1174; no runtime implementation changes. |
| [#4263](https://github.com/tscircuit/tscircuit-autorouter/pull/4263) | 🐌 Tiny | Updates the package version from 0.0.1172 to 0.0.1173; no implementation changes are included. |
| [#1001](https://github.com/tscircuit/circuit-json-to-kicad/pull/1001) | 🐌 Tiny | Bumps the package version in package.json from 0.0.285 to 0.0.287; no implementation changes are included. |
| [#997](https://github.com/tscircuit/circuit-json-to-kicad/pull/997) | 🐌 Tiny | Bumps the package version from 0.0.284 to 0.0.285; no implementation changes are included. |
| [#503](https://github.com/tscircuit/circuit-json-schematic-placement-analysis/pull/503) | 🐌 Tiny | Automated package version bump from 0.0.100 to 0.0.105; no implementation changes. |
| [#376](https://github.com/tscircuit/fanout-solver/pull/376) | 🐌 Tiny | Updates the package version in package.json from 0.0.93 to 0.0.104; it does not change solver implementation. |
| [#9](https://github.com/tscircuit/pcb-stackup-viewer/pull/9) | 🐌 Tiny | Updates the package version from 0.0.1 to 0.0.2; no implementation changes are included. |

</details>

### [rushabhcodes](https://github.com/rushabhcodes)


<details>
<summary>🐌 Tiny Contributions (15)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6762](https://github.com/tscircuit/tscircuit/pull/6762) | 🐌 Tiny | Updates the circuit-to-svg dependency from 0.0.475 to 0.0.477 and refreshes the lockfile to make the newer renderer available to the CLI integration. |
| [#315](https://github.com/tscircuit/circuit-json-to-gerber/pull/315) | 🐌 Tiny | Fixes Excellon slot export by writing each slots start and end coordinates in one G85 block, preserving legacy end-only builder output and keeping round drills separate. Removes manual slot drawing from snapshot helpers so previews use the native reader. |
| [#314](https://github.com/tscircuit/circuit-json-to-gerber/pull/314) | 🐌 Tiny | Adds focused expected-failing regressions showing that exported Excellon slots are read as two drill hits, plus passing round-hole controls and visual comparisons of intended slots with independently rendered exports. Production code is unchanged; the PR reproduces the issue rather than fixing it. |
| [#6654](https://github.com/tscircuit/runframe/pull/6654) | 🐌 Tiny | Replaces the GitHub commit-pinned stackup viewer dependency with its published JSCDN tarball and moves it to devDependencies. No production implementation changes are shown. |
| [#6656](https://github.com/tscircuit/runframe/pull/6656) | 🐌 Tiny | Updates the pinned Altium exporter to an upstream revision containing plated-slot geometry fixes and removes the obsolete altiumts override. The PR changes only package.json; it adds no implementation or regression test in this repository. |
| [#6627](https://github.com/tscircuit/runframe/pull/6627) | 🐌 Tiny | Adds a PCB Stackup tab to RunFrames circuit preview, integrating the stackup viewer with tab controls, board selection, layervia inspection, units, and emptyerror states. Includes multi-board examples and a focused integration test. Also updates circuit-json and circuit-to-svg versions and adds the viewer dependency. |
| [#59](https://github.com/tscircuit/calculate-cell-boundaries/pull/59) | 🐌 Tiny | Updates React, React DOM, and their type packages from version 18 ranges to version 19 ranges; no implementation changes are included. |
| [#972](https://github.com/tscircuit/circuit-json-to-kicad/pull/972) | 🐌 Tiny | Changes PCB conversion to include built-in 3D model references by default, adds a separate option for rewriting user-model paths, and disables built-in references during library extraction. Converts two failing reproductions into passing tests. |
| [#971](https://github.com/tscircuit/circuit-json-to-kicad/pull/971) | 🐌 Tiny | Adds focused failing regressions for missing built-in 3D references in single-file PCB exports and for independence between built-in model inclusion and user-model path rewriting. Includes a 3D snapshot fixture; no implementation fix is included. |
| [#17](https://github.com/tscircuit/basic-usbc-devices/pull/17) | 🐌 Tiny | Adds a compact RP2040 USB-C e-paper controller board and a route-angle cleanup phase with focused tests. The board includes its circuit definition, supplier footprints, generated PCB and schematic outputs, and documentation. |
| [#8](https://github.com/tscircuit/pcb-stackup-viewer/pull/8) | 🐌 Tiny | Adds GitHub Actions workflows for format checking, tests and Cosmos site builds, and TypeScript typechecking. This is CI setup only; it does not change runtime behavior. |
| [#5](https://github.com/tscircuit/pcb-stackup-viewer/pull/5) | 🐌 Tiny | Adds a GitHub Actions workflow to validate, publish versioned packages to GitHub Packages, open automated version-bump PRs, and optionally notify upstream repositories and the release tracker. This is CIrelease automation only; it does not change viewer runtime behavior. |
| [#2](https://github.com/tscircuit/pcb-stackup-viewer/pull/2) | 🐌 Tiny | Introduces an interactive React PCB stackup viewer with panzoom, layer and via inspection, unit switching, board selection, and emptyerror states. The PR says this work was superseded by PR 1, which includes the viewer and examples. |
| [#1](https://github.com/tscircuit/pcb-stackup-viewer/pull/1) | 🐌 Tiny | Introduces a React PCB stackup viewer with interactive layer and via inspection, board selection, panzoom, unit switching, and emptyerror states. Adds illustrative fixtures, automated interaction tests, documentation, and preview setup. |
| [#4](https://github.com/tscircuit/pcb-stackup-viewer/pull/4) | 🐌 Tiny | Replaces direct iteration of querySelectorAll() results with Array.from() in stackup selection helpers, avoiding a TypeScript DOM.Iterable requirement while preserving selection and focus behavior. This is a narrow compatibility fix in the viewer, not a change to tscircuitcore. |

</details>

### [0hmX](https://github.com/0hmX)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#1122](https://github.com/tscircuit/props/pull/1122) | 🐙 Minor | ⭐⭐ | Changes signal-integrity time props to parse plain numeric and unit-string values using circuit-jsons millisecond parser, replacing the custom seconds-based parser. Updates API documentation and the eye-diagram test expectation to reflect millisecond output. |
| [#375](https://github.com/tscircuit/signal-integrity-pipeline/pull/375) | 🐙 Minor | ⭐⭐ | Preserves scale-relative coupling terms and rejects nonpassive or invalid numerical inputs instead of silently trimming modes. The tests also update expected behavior for cross-layer copper scoping and related plan visualization. |
| [#328](https://github.com/tscircuit/signal-integrity-pipeline/pull/328) | 🐙 Minor | ⭐⭐ | Fixes RLGC coupling screening so weak pairwise couplings are summed per wire before grouping in every solve mode. This retains neighbors whose combined contribution exceeds the screening threshold and can increase field-solve group sizes. |
| [#325](https://github.com/tscircuit/signal-integrity-pipeline/pull/325) | 🐙 Minor | ⭐⭐ | Replaces shifted five-pole conductor-loss fitting with a direct passive interpolation of the smooth-strip response, regenerates loss coefficients, and removes the crossover-based pole-count restriction. Adds documentation and numerical checks against analytic conductor behavior. |
| [#376](https://github.com/tscircuit/signal-integrity-pipeline/pull/376) | 🐙 Minor | ⭐⭐ | Updates simulation and copper-scope behavior: incompatible diffusion times in mutually coupled foil groups are rejected instead of using a half-space substitution, and the accompanying tests cover cross-layer scope retention and numerical edge cases. |
| [#382](https://github.com/tscircuit/signal-integrity-pipeline/pull/382) | 🐙 Minor | ⭐⭐ | Integrates changing separation along finite, noncrossing angled trace segments using refined quadrature, removes the prior length cap, and removes a large-separation cutoff in the two-plane kernel. Adds focused numerical tests and updates simulation documentation. |
| [#381](https://github.com/tscircuit/signal-integrity-pipeline/pull/381) | 🐙 Minor | ⭐⭐ | Expands nearby-copper selection across layer gaps and updates oblique-coupling calculations to account for changing separation and intervening reference surfaces. This is a focused signal-integrity modeling fix, not a change to tscircuitcore. |
| [#379](https://github.com/tscircuit/signal-integrity-pipeline/pull/379) | 🐙 Minor | ⭐⭐ | Adds explicit material permittivity characterization frequency handling for dielectric dispersion, limits simulations when the reduced fit does not cover the stimulus and reference frequencies, and updates related copper-scope and simulation behavior. |
| [#378](https://github.com/tscircuit/signal-integrity-pipeline/pull/378) | 🐙 Minor | ⭐⭐ | Fixes numerical validation and scaling behavior in the signal-integrity pipeline, including rejection of nonpassive matrices, column-relative pivot checks, and related simulation and copper-scope behavior. Adds focused tests for matrix scaling, passivity, and pipeline outcomes. |
| [#352](https://github.com/tscircuit/signal-integrity-pipeline/pull/352) | 🐙 Minor | ⭐⭐ | Fixes asymmetric shared-via field reciprocity by projecting the computed current patterns onto a shared magnetic-energy matrix, and adds coupling between same-side exterior leads. Adds a focused four-signal, seven-stitch regression case and reference calculations. |
| [#350](https://github.com/tscircuit/signal-integrity-pipeline/pull/350) | 🐙 Minor | ⭐⭐ | Removes weak-coupling screening and isolated-pair grouping from standard RLGC field solves, retaining neighboring conductors in joint solves and deriving pair evidence from assembled cross-section matrices. Updates solver statistics and resolution-limit test inputs accordingly. |
| [#341](https://github.com/tscircuit/signal-integrity-pipeline/pull/341) | 🐙 Minor | ⭐⭐ | Uses solver exit status and waveform validation, rather than log keywords, to determine whether transient solves succeeded. Adds focused tests for a valid title containing error and for a nonzero exit code despite complete waveform data. |
| [#336](https://github.com/tscircuit/signal-integrity-pipeline/pull/336) | 🐙 Minor | ⭐⭐ | Requires caller-supplied equivalent coax diameters when via spans lack measurable round openings, and rejects unresolved return paths before deck assembly. Adds focused validation and transition tests and updates documentation. |
| [#335](https://github.com/tscircuit/signal-integrity-pipeline/pull/335) | 🐙 Minor | ⭐⭐ | Tracks the zero-based indices of missed receiver bit centers and compares them across checked simulations. A focused regression test reproduces a miss shifting to another bit while miss count and voltage spread remain unchanged, and verifies the result is marked sensitive. |
| [#369](https://github.com/tscircuit/signal-integrity-pipeline/pull/369) | 🐙 Minor | ⭐⭐ | Fixes omitted electrostatic coupling for nearly parallel traces by using shared direction grouping in oblique routing, with a focused 4 nm-skew regression case. Also updates architecture and accuracy documentation. |
| [#353](https://github.com/tscircuit/signal-integrity-pipeline/pull/353) | 🐙 Minor | ⭐⭐ | Corrects multi-signal shared-via inductance calculations by projecting excitation patterns onto a common magnetic energy matrix, preserving reciprocity and consistent return currents. Enables and strengthens the asymmetric four-signal regression test, with independent reference values across multiple mesh settings. |
| [#338](https://github.com/tscircuit/signal-integrity-pipeline/pull/338) | 🐙 Minor | ⭐⭐ | Adds a closed-form analytical solution for the gap between exactly two return posts, replacing the surface-mesh solve for the single-return case and improving inductance accuracy while avoiding a dense solve. Documents the derivation and limits. |
| [#337](https://github.com/tscircuit/signal-integrity-pipeline/pull/337) | 🐙 Minor | ⭐⭐ | Stops channel deck assembly when a via has an unresolved return path, and detects discontinuity between distinct reference-plane sets even when their mean heights match. Adds a via-specific diagnostic error and updates documentation to reflect that no waveform or receiver verdict is produced. |
| [#326](https://github.com/tscircuit/signal-integrity-pipeline/pull/326) | 🐙 Minor | ⭐⭐ | Removes assumed via geometry and return-path estimates. Missing or irregular via openings now require declared equivalent coax diameters; unresolved reference transfers are marked and prevent runnable deck assembly, withholding receiver margins and forwarded-clock timing. |
| [#323](https://github.com/tscircuit/signal-integrity-pipeline/pull/323) | 🐙 Minor | ⭐⭐ | Centers subsequent forwarded-clock timing windows on the first received rising crossing, fixing interval association when clock delay straddles a bit period. Adds focused timing and 75 mm routed-channel regression coverage and updates documentation. |
| [#370](https://github.com/tscircuit/signal-integrity-pipeline/pull/370) | 🐙 Minor | ⭐⭐ | Fixes an angle-classification gap in oblique coupling extraction by using the same rounded direction key as the parallel sweep, restoring electrostatic coupling for nearly parallel traces that previously received none. |
| [#367](https://github.com/tscircuit/signal-integrity-pipeline/pull/367) | 🐙 Minor | ⭐⭐ | Adds crossing-aware integration for adjacent-layer oblique capacitance and shares direction grouping with the parallel sweep. Also adds tests for declaration-order symmetry and near-parallel coupling; the PR is described as stacked on 358, so this diff includes runtime implementation despite the description saying test only. |
| [#364](https://github.com/tscircuit/signal-integrity-pipeline/pull/364) | 🐙 Minor | ⭐⭐ | Prevents flat clock-midpoint plateaus from producing fabricated receiver timing or sampled-margin results, and adds risingfalling regression cases. |
| [#363](https://github.com/tscircuit/signal-integrity-pipeline/pull/363) | 🐙 Minor | ⭐⭐ | Fixes strobe timing so a clock plateau at the differential midpoint makes overlapping timing results ambiguous instead of inventing setup or hold time. Adds focused tests and documents the behavior. |
| [#358](https://github.com/tscircuit/signal-integrity-pipeline/pull/358) | 🐙 Minor | ⭐⭐ | Updates oblique trace-coupling calculations to use unrounded closest spacing, allocate available wire length before field solves, omit zero-length contributions, and integrate capacitance across crossing traces. Adds focused regression tests for precise spacing, short-angle coupling, crossing capacitance, declaration-order independence, and solve counts. Documents the approximation and measured performance change. |
| [#347](https://github.com/tscircuit/signal-integrity-pipeline/pull/347) | 🐙 Minor | ⭐⭐ | Adds a shared magnetic-field solve for spanning signal vias that use the same pair of ground pours, emitting signed mutual-inductance terms and accounting for exterior lead coupling. Also tightens return-path identity checks and adds focused numerical, reciprocity, current-conservation, and error assertions. |
| [#346](https://github.com/tscircuit/signal-integrity-pipeline/pull/346) | 🐙 Minor | ⭐⭐ | Adds a shared magnetic-field solve for signals crossing the same pair of reference pours, including signed mutual inductance and exterior-lead coupling. It also tightens return-path identification to use pour IDs and standardizes unresolved-reference diagnostics. The PR is explicitly a reproductionfix stack with no visual or circuit-board design change. |
| [#345](https://github.com/tscircuit/signal-integrity-pipeline/pull/345) | 🐙 Minor | ⭐⭐ | Fixes return-path validation so a ground stitch is accepted only when it lands on the specific copper pours referenced by the traces, rather than any pour with the same layer and net. Adds a focused disconnected-island regression case and reports unresolved transfers as structured supply_reference errors. |
| [#334](https://github.com/tscircuit/signal-integrity-pipeline/pull/334) | 🐙 Minor | ⭐⭐ | Removes the eight-stitch cutoff and solves return currents across all eligible stitches using a conjugate-gradient field solve; adds an analytic two-post case and vacuum-transit metadata and warnings. |
| [#332](https://github.com/tscircuit/signal-integrity-pipeline/pull/332) | 🐙 Minor | ⭐⭐ | Adds maximum pairwise voltage spread across all three checked simulation waveforms and tracks which receiver bit centers were missed. The sensitivity decision now detects between-trial disagreements and changes in the specific missed-bit indices. |
| [#330](https://github.com/tscircuit/signal-integrity-pipeline/pull/330) | 🐙 Minor | ⭐⭐ | Replaces shifted-table approximation of smooth trace and via-barrel skin impedance with a direct positive resistorinductor interpolation of the DC-to-skin-effect transition. Removes the crossover-based pole-count cutoff and adds conductor-resistance, branch-stamping, and pipeline assertions, plus derivation and accuracy documentation. The documented independent filament comparison remains an acknowledged limitation. |
| [#324](https://github.com/tscircuit/signal-integrity-pipeline/pull/324) | 🐙 Minor | ⭐⭐ | Improves return-current modeling for closely spaced vias: surface-current solving replaces uniform post-current assumptions, a single-return gap is solved analytically, all eligible return stitches are included, and edge-time warnings expose when static modeling omits transit delay. Adds focused numerical and regression tests. |
| [#320](https://github.com/tscircuit/signal-integrity-pipeline/pull/320) | 🐙 Minor | ⭐⭐ | Updates strobe timing analysis to allow one initial interval shift when a guided forwarded clock has no crossing in its first interval, while retaining polarity and swing-threshold checks. Adds a focused regression test and documents the alignment rule and a long-route example. |
| [#380](https://github.com/tscircuit/signal-integrity-pipeline/pull/380) | 🐙 Minor | ⭐⭐ | Removes artificial shunt and contact resistances from generated SPICE decks, represents copper joins with a spanning forest of ideal zero-volt sources, and adjusts solver initialization. Also updates cross-layer copper-scope behavior and related tests. |
| [#360](https://github.com/tscircuit/signal-integrity-pipeline/pull/360) | 🐙 Minor | ⭐⭐ | Replaces the fixed 32 mm default copper search distance with a distance derived from board outline bounds or dimensions, while preserving explicit-distance precedence. Boards without usable dimensions now require an explicit distance. Updates documentation and the channel-inspector input. |
| [#284](https://github.com/tscircuit/signal-integrity-pipeline/pull/284) | 🐙 Minor | ⭐⭐ | Preserves finite return-foil loss independently for uncoupled route groups with different copper thicknesses, while retaining the half-space approximation for coupled groups with conflicting return times. Adds numerical tests for transitive coupling and mixed-thickness routes, plus documentation updates. |
| [#280](https://github.com/tscircuit/signal-integrity-pipeline/pull/280) | 🐙 Minor | ⭐⭐ | Updates forwarded-clock timing to reject insufficient single-ended clock swings, identify affected bits, withhold after-edge timing when captures are truncated, and compare timing stability across trials. Adds focused regression tests and documentation. |
| [#267](https://github.com/tscircuit/signal-integrity-pipeline/pull/267) | 🐙 Minor | ⭐⭐ | Adds decision-sensitivity checks across resolution trials, including receiver margin changes and shared timing-window loss. Checked sweeps use the common timing window across trials when comparing corners. |
| [#257](https://github.com/tscircuit/signal-integrity-pipeline/pull/257) | 🐙 Minor | ⭐⭐ | Updates open-stub simulation to derive inductance and capacitance from consistent coaxial geometry, and changes the AC test to compare the first notch against an independent quarter-wave prediction. Documentation clarifies the models assumptions and limitations. |
| [#254](https://github.com/tscircuit/signal-integrity-pipeline/pull/254) | 🐙 Minor | ⭐⭐ | Preserves the roughness-related resistance increment across DC crossover shifts, fits rough-copper loss using foil conductivity, and merges partial material overrides without discarding stackup values. |
| [#252](https://github.com/tscircuit/signal-integrity-pipeline/pull/252) | 🐙 Minor | ⭐⭐ | Releases converter die-rail clamps when physical supplies are present, adds die-relative signal and rail probes for relevant runs, warns when explicit supply voltage differs from the IBIS reference, and rejects transient simulations with reversed die rails. Adds focused native-solver tests and accuracy documentation. |
| [#245](https://github.com/tscircuit/signal-integrity-pipeline/pull/245) | 🐙 Minor | ⭐⭐ | Fixes the stimulus-frequency screen so Standard uses the nine-pole loss fit when a short repeating bit pattern has a low-frequency period, while retaining the five-pole fast path for eligible short-period words. Adds documentation and repeated-word coverage. |
| [#295](https://github.com/tscircuit/signal-integrity-pipeline/pull/295) | 🐙 Minor | ⭐⭐ | Updates checked-sweep aggregation to use the lowest receiver center and constant-pattern margins across the three trials per vendor corner, and withholds combined margins and windows when a corner is sensitive, undersampled, mismatched, or outside the rail range. Adds focused regression coverage and documentation. |
| [#282](https://github.com/tscircuit/signal-integrity-pipeline/pull/282) | 🐙 Minor | ⭐⭐ | Prevents zero-crossing-only clocks from producing misleading timing or combined strobe results, and adds signed receiver-voltage margin measurements at qualified clock crossings. Resolution checks now include margin sensitivity. |
| [#264](https://github.com/tscircuit/signal-integrity-pipeline/pull/264) | 🐙 Minor | ⭐⭐ | Rejects differential die probes when the opposite die pad is missing, and prevents auxiliary global-ground probe copies from receiving receiver guides or margins for a different reference. Adds regression coverage and documents the measurement limits. |
| [#262](https://github.com/tscircuit/signal-integrity-pipeline/pull/262) | 🐙 Minor | ⭐⭐ | Preserves differential die-voltage references by pairing die pads through their source ports, and captures internal die and rail probes for explicitly selected typical IBIS runs. Adds focused tests and updates simulation documentation. |
| [#258](https://github.com/tscircuit/signal-integrity-pipeline/pull/258) | 🐙 Minor | ⭐⭐ | Adds a finite-reference-foil diffusion model to refined and checked channel simulations using a passive resistorinductor ladder, with a half-space fallback when reference diffusion times are nonuniform. The mixed-foil attenuation case is no longer expected to fail; the PR reports reducing its 10 MHz error from 10.66 to 0.87. |
| [#277](https://github.com/tscircuit/signal-integrity-pipeline/pull/277) | 🐙 Minor | ⭐⭐ | Updates return-loop inductance modeling to apply the parallel-plane spreading kernel over the shared signalreturn span while retaining filament contributions for unmatched lengths. Adds a focused boundary-continuity test and clarifies the models assumptions in documentation. |
| [#273](https://github.com/tscircuit/signal-integrity-pipeline/pull/273) | 🐙 Minor | ⭐⭐ | Adds an infinite-parallel-plane magnetic spreading estimate for signal transitions spanning the reference gap, preserves filament integration for partial spans, and exposes the model assumption in transition records and warnings. |
| [#276](https://github.com/tscircuit/signal-integrity-pipeline/pull/276) | 🐙 Minor | ⭐⭐ | Prevents ground-only vias from being treated as valid return stitches when a transition references a power plane. Such transitions now use the disclosed fallback distance estimate and emit a warning; a focused six-layer test checks the estimate is unaffected by ground-via distance. |
| [#266](https://github.com/tscircuit/signal-integrity-pipeline/pull/266) | 🐙 Minor | ⭐⭐ | Adds delay-aligned receiver opening measurements and intersects all valid openings across comparable simulation corners. Preserves the existing unshifted sampling-window result and documents the new measurements and their limits. |
| [#256](https://github.com/tscircuit/signal-integrity-pipeline/pull/256) | 🐙 Minor | ⭐⭐ | Restricts physical feed impedance and SUPPLY probes to identified positive-difference DC rails, preserving square-wave and other ineligible sources as ideal. Adds a duplicate-probe error and documents the eligibility rules. |
| [#2](https://github.com/tscircuit/emi-check/pull/2) | 🐙 Minor | ⭐⭐ | Adds a TypeScript library and Bun CLI that analyze routed circuit boards for modeled radiated-EMI risks, rank clock nets, and generate JSON and SVG reports. The analysis includes layout findings, harmonic-field estimates, standards comparisons, and optional exploratory checks. |

<details>
<summary>🐌 Tiny Contributions (140)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6686](https://github.com/tscircuit/tscircuit/pull/6686) | 🐌 Tiny | Updates the dependency workflow to open a pull request and enable auto-merge instead of pushing directly to protected main, restoring the automated update path after required checks pass. |
| [#1106](https://github.com/tscircuit/circuit-json/pull/1106) | 🐌 Tiny | Adds optional frequency-indexed dielectric characteristics to soldermask and dielectric stackup layers, with schema validation for positive frequencies and valid optional permittivityloss values. Also permits zero-thickness soldermask to represent bare copper and documents the fields. |
| [#1090](https://github.com/tscircuit/circuit-json/pull/1090) | 🐌 Tiny | Relaxes simulation-record schemas by accepting unknown object keys and removing minimum-length constraints from strings and arrays. Updates tests to remove assertions that previously expected those inputs to be rejected. |
| [#1096](https://github.com/tscircuit/circuit-json/pull/1096) | 🐌 Tiny | Restores specialized return-current asset validators and exports. Field assets accept JSON or gzip; heatmap assets accept PNG or WebP, with nonempty paths, valid URLs, and matching MIME types for embedded data URLs. |
| [#1084](https://github.com/tscircuit/circuit-json/pull/1084) | 🐌 Tiny | Replaces simulation-specific IBIS, return-current field, and heatmap asset schemas with the shared asset schema, removing specialized path, MIME-type, and data-URL validation. Deletes the simulation-specific asset schema and updates the documentation. |
| [#1120](https://github.com/tscircuit/props/pull/1120) | 🐌 Tiny | Relaxes IBIS and simulation prop schemas by allowing unknown keys and removing minimum-length constraints, including the PRBS seed lower bound. Updates generated prop documentation and removes tests that asserted the old rejection behavior. |
| [#1123](https://github.com/tscircuit/props/pull/1123) | 🐌 Tiny | Renames the return-current excitation properties from sourceImpedanceloadImpedance to sourceResistanceloadResistance across the props schema, types, documentation, and tests, matching their real-ohm semantics. |
| [#1121](https://github.com/tscircuit/props/pull/1121) | 🐌 Tiny | Replaces the return-current excitations custom current and resistance parsers with the corresponding circuit-json parsers, and removes tests that exercised only the custom parser. This changes runtime validation and parsing behavior in the props package; it does not change tscircuitcore. |
| [#6219](https://github.com/tscircuit/core/pull/6219) | 🐌 Tiny | Updates the JLCPCB manufacturing-specs and circuit-json dependency versions so catalog stackups include soldermask layers and dielectric characteristics. Adds focused assertions for preset layer contents and imported-stackup preservation; no production implementation changes are shown. |
| [#6191](https://github.com/tscircuit/core/pull/6191) | 🐌 Tiny | Updates signal-integrity numeric time handling to treat values as milliseconds, matching the updated props parsing convention. The test input is adjusted from seconds to milliseconds; no dependency bump is included in the diff. |
| [#6198](https://github.com/tscircuit/core/pull/6198) | 🐌 Tiny | Updates the circuit-json dependency from 0.0.567 to 0.0.570; no implementation changes are included. |
| [#6192](https://github.com/tscircuit/core/pull/6192) | 🐌 Tiny | Updates the return-current excitation integration to use the renamed sourceResistance and loadResistance props, including the runtime mapping, fixture, and documentation, and bumps tscircuitprops to 0.0.754. |
| [#6188](https://github.com/tscircuit/core/pull/6188) | 🐌 Tiny | Changes IBIS model asset construction to pass hosted URLs through as both the URL and project-relative path, while retaining the existing normalization of local paths. Removes the prior schema validation and the test asserting rejection. The PR notes that hosted URLs still fail Circuit JSON validation until a dependent release is adopted. |
| [#1044](https://github.com/tscircuit/circuit-to-svg/pull/1044) | 🐌 Tiny | Updates return-current heatmap validation to use the current heatmap schema, avoiding an import-time failure with newer circuit-json versions. Validates PNGWebP type and asset fields before resolving external assets; adds external-asset rendering and rejection tests. |
| [#6047](https://github.com/tscircuit/cli/pull/6047) | 🐌 Tiny | Adds a tsci simulate independent CLI command for running supported flat SPICE decks through the signal-integrity pipeline, with worker limits, optional relaxed line breakpoints, and raw-fileJSON output. |
| [#6046](https://github.com/tscircuit/cli/pull/6046) | 🐌 Tiny | Adds CLI support for deriving PCB simulation material settings from Circuit JSON stackups, selecting a shared dielectric reference frequency, and overriding missing or optional settings with --pcb-settings. It also filters datasheet_document records from consumers that do not support them and upgrades the simulation pipeline and related dependencies. |
| [#6035](https://github.com/tscircuit/cli/pull/6035) | 🐌 Tiny | Refactors the hosted-IBIS policy tests into independently rendered cases with separate temporary directories, and moves the TSX fixture beside the test so the Bun matrix discovers it. No runtime behavior changes. |
| [#6029](https://github.com/tscircuit/cli/pull/6029) | 🐌 Tiny | Updates the return-current simulation test fixture to use the renamed sourceResistance and loadResistance props, retaining the stated electrical values and existing snapshot. No production implementation changes are shown. |
| [#6027](https://github.com/tscircuit/cli/pull/6027) | 🐌 Tiny | Enables HTTPS IBIS model loading for JavaScript and TypeScript simulation inputs while keeping saved Circuit JSON inputs restricted to project-relative assets. The CLI opts into remote loading based on the input filename and updates the pipeline and related package versions. |
| [#6006](https://github.com/tscircuit/cli/pull/6006) | 🐌 Tiny | Updates the signal-integrity-pipeline dependency from 0.1.12 to 0.1.27; the diff contains no implementation changes in this repository. |
| [#6005](https://github.com/tscircuit/cli/pull/6005) | 🐌 Tiny | Updates the tscircuit and circuit-json dependency versions and regenerates the lockfile. The test snapshot also reflects a changed KiCad generator-version format; no production implementation is changed in this PR. |
| [#1077](https://github.com/tscircuit/docs/pull/1077) | 🐌 Tiny | Updates both return-current documentation examples and the property table to use sourceResistance and loadResistance instead of the renamed impedance properties. This is a documentation-only change. |
| [#16](https://github.com/tscircuit/jlcpcb-manufacturing-specs/pull/16) | 🐌 Tiny | Adds optional JLCPCB soldermask layers to covered stackup presets, using calculator-derived thickness and permittivity values while preserving nominal board thickness. Updates stackup tests to identify copper layers independently of position and documents the approximation. |
| [#25](https://github.com/tscircuit/ibis-to-spice/pull/25) | 🐌 Tiny | Refactors existing switching-tail and edge-capture helpers into separate modules, preserving their behavior and updating the generated distribution. This is organizational maintenance rather than a runtime behavior change. |
| [#21](https://github.com/tscircuit/ibis-to-spice/pull/21) | 🐌 Tiny | Allows a new switching edge to begin during a verified idle prefix of the previous edges settling tail, while preserving measured timing and rejecting active overlap. Adds overlap metadata and a focused regression test. |
| [#386](https://github.com/tscircuit/signal-integrity-pipeline/pull/386) | 🐌 Tiny | Adds an opt-in solver for flat linear SPICE decks that partitions electrically independent components, runs jobs concurrently within the runner limit, and merges sampled voltage vectors. It also supports native binary waveform parsing and optional lossless-line breakpoint relaxation; routed IBIS simulations retain their existing coupled solve. |
| [#377](https://github.com/tscircuit/signal-integrity-pipeline/pull/377) | 🐌 Tiny | The visible diff updates and adds automated tests for copper-scope selection, simulation behavior, and numerical edge cases. It does not show production implementation changes; the PRs stated imported-board behavior is not demonstrated in the provided diff. |
| [#374](https://github.com/tscircuit/signal-integrity-pipeline/pull/374) | 🐌 Tiny | Adds an opt-in reference-edge distance limit for copper extraction. Without permission, uncovered traces produce a structured stackup error; permitted approximation is recorded and warned about, and via ends no longer provide missing reference heights. |
| [#344](https://github.com/tscircuit/signal-integrity-pipeline/pull/344) | 🐌 Tiny | Adds angular sinecosine current modes to the multi-stitch return-via solve, improving modeled current fractions and inductance while leaving the single-return solution unchanged. Also adds shared-field and return-path tests and documents model assumptions and limitations. |
| [#343](https://github.com/tscircuit/signal-integrity-pipeline/pull/343) | 🐌 Tiny | Adds focused simulation tests comparing rotated and shared-return-via results against independent numerical references, plus clearer structured error assertions and README guidance. No production implementation changes. |
| [#331](https://github.com/tscircuit/signal-integrity-pipeline/pull/331) | 🐌 Tiny | Refined and checked RLGC solves now include all scoped wires in each parallel section in a joint field solve, deriving reported mutuals from that matrix. Standard mode retains its screening heuristic; cross-section drawings can show weaker links. |
| [#318](https://github.com/tscircuit/signal-integrity-pipeline/pull/318) | 🐌 Tiny | Refactors the via return-loop integral into a shared helper and gives the serialized via-field cache key a named type. The PR states that arithmetic, units, serialization, and public exports are unchanged. |
| [#384](https://github.com/tscircuit/signal-integrity-pipeline/pull/384) | 🐌 Tiny | Refactors the check-modules script by moving its helpers, including the Tarjan traversal, out of the CLI entry point while preserving the entry point and reported behavior. No rule or scan-scope changes are described. |
| [#361](https://github.com/tscircuit/signal-integrity-pipeline/pull/361) | 🐌 Tiny | Fixes Workbench copper-distance handling by reading and writing the standard nearby_copper_inclusion_distance field and rejecting legacy workbench_scope_distance_mm declarations with a diagnostic. Adds focused regression tests; this is a narrow behavior fix, not a broad algorithmic change. |
| [#359](https://github.com/tscircuit/signal-integrity-pipeline/pull/359) | 🐌 Tiny | Changes the default copper-scope search distance from a fixed 32 mm to the board diagonal when no distance is specified, and documents the behavior. Adds a rendered-board test comparing implicit, explicit 32 mm, and diagonal search distances. |
| [#348](https://github.com/tscircuit/signal-integrity-pipeline/pull/348) | 🐌 Tiny | Adds an optional, caller-specified series RLC die-bypass branch across selected shared package rails, with validation for selectors, duplicate rail pairs, and unsupported package paths. Omitting the option preserves existing behavior. |
| [#316](https://github.com/tscircuit/signal-integrity-pipeline/pull/316) | 🐌 Tiny | Enables the existing opt-in native signal-integrity tests in the Bun CI step by setting SI_NATIVE_TESTS1; no production implementation changes are included. |
| [#383](https://github.com/tscircuit/signal-integrity-pipeline/pull/383) | 🐌 Tiny | Removes the two-plane kernels fixed 200-spacing cutoff and scales the hyperbolic expression to avoid overflow, allowing representable field terms to be evaluated at larger separations. Adds a focused analytic decay and underflow test and documents the derivation and limits. |
| [#366](https://github.com/tscircuit/signal-integrity-pipeline/pull/366) | 🐌 Tiny | Updates arrival-window detection to mark a first midpoint crossing ambiguous if it stalls, reverses before reaching the target logic band, or fails to reach it during capture. The original midpoint time is retained for a unique crossing; later pulses are not searched for a replacement. |
| [#365](https://github.com/tscircuit/signal-integrity-pipeline/pull/365) | 🐌 Tiny | Updates arrival-window detection to reject midpoint plateaus, reversals, and captures that never reach the target logic band, while retaining valid aligned openings. Adds focused waveform tests and documents the behavior. |
| [#362](https://github.com/tscircuit/signal-integrity-pipeline/pull/362) | 🐌 Tiny | Uses nearby_copper_inclusion_distance consistently for Workbench edits, copper preview, export, and planning. Legacy exports with the private Workbench key now fail with a structured simulation_scope diagnostic, requiring an explicit migration. |
| [#351](https://github.com/tscircuit/signal-integrity-pipeline/pull/351) | 🐌 Tiny | Checked simulations now require caller-supplied finite, nonnegative voltage and timing limits instead of fixed sensitivity thresholds. The limits are validated, captured, used in resolution checks, and documented; standard and refined modes retain their API. |
| [#342](https://github.com/tscircuit/signal-integrity-pipeline/pull/342) | 🐌 Tiny | Standardizes channel-planning failures as structured diagnostics with stable codes and affected-record or option subjects, while retaining validation rules and updating migration guidance. |
| [#319](https://github.com/tscircuit/signal-integrity-pipeline/pull/319) | 🐌 Tiny | Splits the DDR strobe simulation into independent typical- and minimum-corner tests, extracting shared setup and receiver-window assertions. The slow-run test also validates overlap delays and die timing from assembly evidence. No production implementation changes. |
| [#315](https://github.com/tscircuit/signal-integrity-pipeline/pull/315) | 🐌 Tiny | Refactors existing strobe-timing cases into separate focused tests and shares their input fixture. This improves failure isolation and reporting but does not change runtime behavior or add new timing coverage. |
| [#387](https://github.com/tscircuit/signal-integrity-pipeline/pull/387) | 🐌 Tiny | Adds native binary ngspice waveform transport for independent jobs using base64-encoded doubles, with shared header validation and checks for exact row size and finite samples. Routed simulations and non-native runners retain ASCII handling. The reported benchmark shows lower local runtime and close numerical agreement, but this is a targeted performance improvement rather than a broad algorithmic change. |
| [#371](https://github.com/tscircuit/signal-integrity-pipeline/pull/371) | 🐌 Tiny | Adds structured via_diameter_required and via_diameter_unexpected diagnostics, identifying the affected via and span while preserving accepted geometry and successful solve output. Updates documentation and tests to verify the diagnostic codes and subjects. |
| [#368](https://github.com/tscircuit/signal-integrity-pipeline/pull/368) | 🐌 Tiny | Adds an integrated electrostatic capacitance estimate for traces crossing on adjacent layers, sampling separation along the shorter crossing trace. It also aligns oblique direction grouping and adds coverage for crossing order independence and a near-parallel angle-gap case. The model remains an explicitly limited approximation; the PR reports that its numerical sensitivity check is not physical validation. |
| [#356](https://github.com/tscircuit/signal-integrity-pipeline/pull/356) | 🐌 Tiny | Extends strobeBudget to accept multiple data probes sharing a strobe, intersecting their timing limits and reporting the limiting lane for setup, hold, and voltage. Adds finite-value validation and two-eight-lane synthetic fixtures, tests, and documentation. |
| [#355](https://github.com/tscircuit/signal-integrity-pipeline/pull/355) | 🐌 Tiny | Adds ordered timing-input hashes to channel results and requires matching hashes when combining strobe budgets. Supports evaluating multiple data probes together for a shared clock, reports the limiting proberun and minimum data margin, and rejects non-finite strobe measurements. Adds focused budget tests and documentation. |
| [#354](https://github.com/tscircuit/signal-integrity-pipeline/pull/354) | 🐌 Tiny | Adds a regression reproduction for combining DDR strobe budgets from PRBS runs with different seeds, alongside multi-lane budget support, timing-input compatibility checks, finite-value validation, and limiting-lane results. This is not a test-only PR: it changes production behavior. |
| [#349](https://github.com/tscircuit/signal-integrity-pipeline/pull/349) | 🐌 Tiny | Adds and exports strobeBudget, which computes setup and hold slack and a feasible shared clock-shift interval across selected probes and captures. It checks timing-input coverage, resolution and rail conditions, and reports limiting probes. Adds focused unit and simulation-backed tests plus usage documentation. |
| [#340](https://github.com/tscircuit/signal-integrity-pipeline/pull/340) | 🐌 Tiny | Exposes copied upstream board errorwarning records through RoutedPipelineSolver.boardIssues, surfaces them in the workbench, and wraps IBIS converter errors in structured diagnostics that preserve upstream codes and subjects. Documentation and focused tests describe the new caller-facing behavior. |
| [#333](https://github.com/tscircuit/signal-integrity-pipeline/pull/333) | 🐌 Tiny | Removes the conductor-crossover cutoff for selecting the reduced five-pole loss fit. Pole count now depends on stimulus bandwidth, while the smooth conductor transition is interpolated directly; the change also removes the crossover-rate calculation and documents a continuous error bound. |
| [#329](https://github.com/tscircuit/signal-integrity-pipeline/pull/329) | 🐌 Tiny | Adds documentation distinguishing package-rail modeling from power-aware IBIS support, including current selection behavior, evidence requirements, and limits of a six-file vendor inventory. No runtime behavior changes. |
| [#317](https://github.com/tscircuit/signal-integrity-pipeline/pull/317) | 🐌 Tiny | Refactors the routed-pipeline tests by moving the drawing assertion and input helper into fixture modules; their implementations and test behavior remain unchanged. |
| [#357](https://github.com/tscircuit/signal-integrity-pipeline/pull/357) | 🐌 Tiny | Adds limiting channelprobe attribution for setup, hold, and voltage minima in shared strobe budgets, exposes the minimum data margin, and rejects nonfinite minima. Documentation describes the measurements and their limits. |
| [#321](https://github.com/tscircuit/signal-integrity-pipeline/pull/321) | 🐌 Tiny | Adds minimum, maximum, and within-capture peak-to-peak forwarded-clock delay statistics, combines them across trials, and flags checked runs when the statistics vary beyond the configured bit-period threshold. Also documents the measurements and their limits. |
| [#388](https://github.com/tscircuit/signal-integrity-pipeline/pull/388) | 🐌 Tiny | Adds an explicit relaxLineBreakpoints option to independent transient solves. When enabled, generated decks append REL2 to lossless T-line elements; the default remains unchanged, and the result reports the selected setting. Documentation describes the numerical tradeoffs and measured performance on two decks. |
| [#385](https://github.com/tscircuit/signal-integrity-pipeline/pull/385) | 🐌 Tiny | Adds focused tests for strobe-budget outcomes and copper-connectivity-based return-path stitching. It changes tests only; production behavior is unchanged. |
| [#372](https://github.com/tscircuit/signal-integrity-pipeline/pull/372) | 🐌 Tiny | Adds same-side exterior-lead magnetic coupling to shared-gap inductance calculations, including unequal lead lengths, and documents the models assumptions and limits. |
| [#339](https://github.com/tscircuit/signal-integrity-pipeline/pull/339) | 🐌 Tiny | Adds a runtime-exported Diagnostic type with validated conversion from JSON or errors, carries structured diagnostics across the HTTP solver boundary, and uses exact diagnostic subject IDs for workbench navigation. Also exposes generated diagnostic domaincode lists for validation. |
| [#289](https://github.com/tscircuit/signal-integrity-pipeline/pull/289) | 🐌 Tiny | Pins tscircuitibis-to-spice to an upstream commit that supports parallel package connections. This PR changes no implementation in this repository. |
| [#285](https://github.com/tscircuit/signal-integrity-pipeline/pull/285) | 🐌 Tiny | Allows explicit zero resistance and inductance in the supply feed, keeping the board-side supply ideal while releasing die biases so package impedance can be isolated. Positive shunt capacitance still requires nonzero series impedance. Adds focused supply-feed assertions and documents the behavior and its limitations. |
| [#281](https://github.com/tscircuit/signal-integrity-pipeline/pull/281) | 🐌 Tiny | Adds differential receiver-margin guides and differential-swing qualification for forwarded clocks, including pin and die measurements. Adds focused measurement and resolution-check tests, an optional vendor-model integration test, and documentation for a synthetic DDR strobe example. |
| [#269](https://github.com/tscircuit/signal-integrity-pipeline/pull/269) | 🐌 Tiny | Adds an axisymmetric finite-element electrostatic reference script and documents its capacitance comparison with the existing coax model. It does not change production behavior. |
| [#268](https://github.com/tscircuit/signal-integrity-pipeline/pull/268) | 🐌 Tiny | Adds an opt-in native regression test and extends the two-trace example to model a synthetic 400 Mbps DDR3 coupon. Documents the nine-trial sampling-window results and the limits of the experiment; production API is unchanged. |
| [#259](https://github.com/tscircuit/signal-integrity-pipeline/pull/259) | 🐌 Tiny | Adds receiver-margin measurements to routed channel simulations, including interpolated bit-center headroom and continuous out-of-band time for constant patterns, and writes them to measurements.json. |
| [#247](https://github.com/tscircuit/signal-integrity-pipeline/pull/247) | 🐌 Tiny | Adds a parallel ground-stitch return-inductance solve with reported current fractions, models signal-barrel skin loss using passive stages, and includes retained supply-source edges when choosing simulation timestep and resolution. |
| [#244](https://github.com/tscircuit/signal-integrity-pipeline/pull/244) | 🐌 Tiny | Adds a focused compile-only reproduction for a repeated 10 MHz data pattern that is estimated at 25 MHz by a longest-run heuristic, resulting in a five-pole loss fit. No runtime implementation changes are included. |
| [#241](https://github.com/tscircuit/signal-integrity-pipeline/pull/241) | 🐌 Tiny | Adds a focused test reproducing a mismatch between declared transient simulation tolerances and the tolerances in the generated ngspice deck. No runtime implementation changes. |
| [#292](https://github.com/tscircuit/signal-integrity-pipeline/pull/292) | 🐌 Tiny | Pins tscircuitibis-to-spice to a newer upstream commit that supports scheduling transitions in verified quiet waveform regions. The PR changes no implementation or tests in this repository. |
| [#291](https://github.com/tscircuit/signal-integrity-pipeline/pull/291) | 🐌 Tiny | Preserves explicitly mapped parallel power and ground package balls as separate physical branches when compiling IBIS package-fed rails. Adds a native-solver test for branch counts and measured railtiming behavior, plus documentation of modeling assumptions and limits. |
| [#290](https://github.com/tscircuit/signal-integrity-pipeline/pull/290) | 🐌 Tiny | Uses the IBIS converters native package-rail option for supply-fed simulations and removes the post-conversion VDIE rewrite. This changes generated decks and supply-fed results; inferred ideal die supply remains the default. |
| [#287](https://github.com/tscircuit/signal-integrity-pipeline/pull/287) | 🐌 Tiny | Fixes rail-range derivation so explicit IBIS pullup or pulldown references are incorporated independently instead of disabling the voltage check. Adds focused coverage for default references, an explicit zero pulldown, and an explicit pullup overriding the default range. |
| [#275](https://github.com/tscircuit/signal-integrity-pipeline/pull/275) | 🐌 Tiny | Optimizes RLGC boundary-matrix factorization and free-kernel evaluation to reduce computation while preserving numerical results. |
| [#274](https://github.com/tscircuit/signal-integrity-pipeline/pull/274) | 🐌 Tiny | Adds timing-window loss to the numerical sensitivity screen, allowing aligned trials with unequal complete-bit counts to retain their shared window. A loss exceeding 1 of the bit period now flags sensitivity. |
| [#271](https://github.com/tscircuit/signal-integrity-pipeline/pull/271) | 🐌 Tiny | Prevents a later same-direction command from being mistaken for a long receiver delay after a dropped pulse. The result flags the arrival as ambiguous and withholds aligned timing windows. |
| [#265](https://github.com/tscircuit/signal-integrity-pipeline/pull/265) | 🐌 Tiny | Adds an optional independent full-vector Maxwell reference solver, recorded comparison results, and a Bun regression checking coupled-microstrip phase delays against those results. Production output is unchanged. |
| [#263](https://github.com/tscircuit/signal-integrity-pipeline/pull/263) | 🐌 Tiny | Adds a per-receiver sampling-window measurement: the widest continuous bit phase meeting both logic thresholds across complete captured bits. Documents its assumptions and limits, and adds focused synthetic waveform tests. |
| [#261](https://github.com/tscircuit/signal-integrity-pipeline/pull/261) | 🐌 Tiny | Adds aggregate weak-pair screening for refined RLGC solves, retaining pairs when otherwise-discarded coupling strengths could reach the per-wire threshold. Includes a reproduction and a focused fix, plus documentation updates. |
| [#253](https://github.com/tscircuit/signal-integrity-pipeline/pull/253) | 🐌 Tiny | Updates via-transition modeling to integrate unequal signal and return-post spans, account for dielectric permittivity across each span, subtract pad area over antipads, and represent open stubs with four lossy pi sections. |
| [#251](https://github.com/tscircuit/signal-integrity-pipeline/pull/251) | 🐌 Tiny | Adds an optional board-wide IBIS corner selection that affects model conversion, reference voltages, inferred supplies, edge timing, and waveform simulation. Also reports the circuits actual stackup and warns when estimated edge bandwidth exceeds the loss-fit range. |
| [#250](https://github.com/tscircuit/signal-integrity-pipeline/pull/250) | 🐌 Tiny | Adds a checked simulation accuracy mode that runs refined, half-time-step, and denser-spatial trials, compares probe waveforms, and reports stable, sensitive, or undersampled results with artifacts. Includes focused tests for trial separation, sparse captures, and narrow-peak interpolation. |
| [#249](https://github.com/tscircuit/signal-integrity-pipeline/pull/249) | 🐌 Tiny | Adds optional RMS copper-foil roughness modeling: fits nonnegative Foster weights to HammerstadJensen loss and applies them to routed AC elements while preserving the DC network. Validates the input and documents the models assumptions and limits. |
| [#248](https://github.com/tscircuit/signal-integrity-pipeline/pull/248) | 🐌 Tiny | Adds optional per-source supply-feed impedance modeling to the signal-integrity pipeline, including series resistanceinductance, board-side capacitance, released IBIS die biases, supply-voltage probes, and documentation. |
| [#246](https://github.com/tscircuit/signal-integrity-pipeline/pull/246) | 🐌 Tiny | Adds two synthetic regression reproductions: one shows that adding a symmetric ground stitch leaves estimated loop inductance unchanged; the other checks that a retained 50 ps supply fall time is faster than the edge used for mesh planning. No runtime implementation changes. |
| [#240](https://github.com/tscircuit/signal-integrity-pipeline/pull/240) | 🐌 Tiny | Adds opt-in direct HTTPS .ibs loading to the Node adapter, with URL validation, public-address checks, redirect, size, timeout, and per-board limits. Local-file containment remains in place; the solver continues to consume supplied bytes rather than download files. |
| [#294](https://github.com/tscircuit/signal-integrity-pipeline/pull/294) | 🐌 Tiny | Adds warnings to the experiment plan when parallel package balls match multiple selected power references on the same board net, identifying the omitted ball and candidate references. The ambiguous branches remain excluded from the electrical model. |
| [#293](https://github.com/tscircuit/signal-integrity-pipeline/pull/293) | 🐌 Tiny | Adds a focused minimum-corner regression for the 9 mA differential strobe case, asserting measured overlap delays, die timing, rail range, and clockdata timing. No production implementation changes are shown; the PR is test, fixture, and documentation work. |
| [#288](https://github.com/tscircuit/signal-integrity-pipeline/pull/288) | 🐌 Tiny | Documents a synthetic comparison of single versus parallel package powerreturn connections for an 800 Mbps signal-integrity case, including measured rail excursions, assumptions, limitations, and reproduction steps. No runtime behavior changes. |
| [#286](https://github.com/tscircuit/signal-integrity-pipeline/pull/286) | 🐌 Tiny | Adds IBIS-derived voltage envelopes for eligible die rails, records rail excursions in measurements, and suppresses combined timing windows and corner margins when a channel exceeds its modeled range. Per-run diagnostics and voltage extrema remain available. Includes documentation and focused tests. |
| [#279](https://github.com/tscircuit/signal-integrity-pipeline/pull/279) | 🐌 Tiny | Adds optional forwarded-clock timing measurements to receiver data lanes. It detects observed clock crossings and reports minimum valid data time before and after edges, withholding minima when edges are ambiguous or data is missed. Includes native-solver and targeted synthetic tests, documentation, and an example-board option. |
| [#272](https://github.com/tscircuit/signal-integrity-pipeline/pull/272) | 🐌 Tiny | Extends via-field capacitance solving in standard mode and across eligible through-vias with multiple measured plane openings. Detects irregularshared openings, excludes them from the concentric solve, and emits a warning. Adds focused tests and updates reference documentation. |
| [#270](https://github.com/tscircuit/signal-integrity-pipeline/pull/270) | 🐌 Tiny | Adds an axisymmetric finite-volume electrostatic solve for eligible through-vias in refined and checked simulations, including both end pads and plane-opening fringing. Other vias and standard output retain the existing estimates. Adds focused capacitance regression coverage and accuracy documentation. |
| [#260](https://github.com/tscircuit/signal-integrity-pipeline/pull/260) | 🐌 Tiny | Adds a sequential three-corner IBIS sweep API that retains each inspection and reports comparable probe voltage and margin extremes with their originating corner. Documents usage and comparison limitations. |
| [#255](https://github.com/tscircuit/signal-integrity-pipeline/pull/255) | 🐌 Tiny | Adds per-probe voltage extrema, swing and receiver-threshold crossing measurements to routed simulation results; records modeling inputs in the plan manifest and tightens validation of resolution-check grids and differences. |
| [#242](https://github.com/tscircuit/signal-integrity-pipeline/pull/242) | 🐌 Tiny | Adds a board-level standardrefined accuracy setting for routed simulations, coordinating field panels, ladder density, transient step size, loss poles, and ngspice tolerances. Also fixes generated plans to use the tolerances declared for the experiment and records effective solver settings and pole count in evidence. |
| [#278](https://github.com/tscircuit/signal-integrity-pipeline/pull/278) | 🐌 Tiny | Updates through-via capacitance calculations to use the dielectric permittivity of each laminate slice, while retaining span-average permittivity in foil clearances. Also prevents mesh guides near physical boundaries from creating near-zero-width cells. |
| [#232](https://github.com/tscircuit/signal-integrity-pipeline/pull/232) | 🐌 Tiny | Reorganizes board implementation code into focused modules, updates imports and barrels, and enables the one-export-per-file lint rule across src. The PR says function and class bodies were only moved and exports remain unchanged. |
| [#211](https://github.com/tscircuit/signal-integrity-pipeline/pull/211) | 🐌 Tiny | Adds bounded concurrency for independent routed transient simulations, with shared nativeHTTP process queues, failure ordering, and cancellation of queued or running work. The PR reports measured speedups while preserving deck and capture hashes. |
| [#228](https://github.com/tscircuit/signal-integrity-pipeline/pull/228) | 🐌 Tiny | Adds and enforces a one-exported-callable-per-file lint rule in selected modules, splitting implementations into separate files while preserving module exports and moving function and class bodies unchanged. This is a maintainability and tooling change, not a runtime behavior change. |
| [#225](https://github.com/tscircuit/signal-integrity-pipeline/pull/225) | 🐌 Tiny | Refactors signal-integrity pipeline data flow so netlist compilation and network assembly operate on routed experiments, with netlist and deck outputs separated from experiment timing. Updates callers and tests to the new model; no broad user-facing capability or algorithm improvement is demonstrated. |
| [#224](https://github.com/tscircuit/signal-integrity-pipeline/pull/224) | 🐌 Tiny | Refactors routed-experiment data flow so copper extraction and field solving consume the shared experiment and attach results in sequence. Updates copper-extraction tests to the revised inputoutput model; no board or visual change is shown. |
| [#223](https://github.com/tscircuit/signal-integrity-pipeline/pull/223) | 🐌 Tiny | Refactors routed-experiment planning to use shared Board and Experiment domain models. Stage 1 returns experiments with the board, and the root solver reads them in planning order while collecting the manifest separately. This is an architecturalruntime refactor, not a demonstrated algorithm or user-facing capability improvement. |
| [#218](https://github.com/tscircuit/signal-integrity-pipeline/pull/218) | 🐌 Tiny | Caches each queried vias plated outline during pad-contact extraction, avoiding repeated geometry construction and intersection work. The PR reports faster extraction while preserving simulation outputs. |
| [#209](https://github.com/tscircuit/signal-integrity-pipeline/pull/209) | 🐌 Tiny | Adds configurable error-bounded thinning of IBIS pullup and pulldown switching breakpoints before ngspice deck assembly, preserving edge anchors and allowing zero tolerance to retain all knots. |
| [#231](https://github.com/tscircuit/signal-integrity-pipeline/pull/231) | 🐌 Tiny | Refactors pipeline modules into smaller one-export-per-file units, updates internal imports and documentation, and relocates routed transient-stage tests without changing function bodies or public exports. |
| [#227](https://github.com/tscircuit/signal-integrity-pipeline/pull/227) | 🐌 Tiny | Refactors routed pipeline stages to pass shared experiment records forward, attach transient captures to experiments, and expose stage artifacts separately instead of joining stage outputs by index. Existing visual and pipeline tests are adapted to the new API. |
| [#220](https://github.com/tscircuit/signal-integrity-pipeline/pull/220) | 🐌 Tiny | Optimizes oblique wire-pair screening by precomputing copper bounds and filtering disjoint or out-of-range pairs before exact closest-point calculations. Adds a focused cutoff regression test. |
| [#219](https://github.com/tscircuit/signal-integrity-pipeline/pull/219) | 🐌 Tiny | Adds cached per-ring bounding-box checks to skip cutout edges that cannot intersect a wire, while preserving the existing crossing calculation. The PR reports faster copper extraction and a large speedup on an 8,004-vertex cutout case. |
| [#216](https://github.com/tscircuit/signal-integrity-pipeline/pull/216) | 🐌 Tiny | Adds a stage-scoped, bounded cache so routed channel simulations can reuse exact cross-section solves when mesh resolution, geometry, and materials match. The change also releases cached resources on completion or failure and preserves construction and stepping of supplied solver subclasses. |
| [#215](https://github.com/tscircuit/signal-integrity-pipeline/pull/215) | 🐌 Tiny | Optimizes copper-pour plan-shape generation by using declared island rings when their clearances are valid, falling back to the prior grouping for misplaced or boundary-crossing clearances. Adds a regression test for misplaced rings and asserts the cropped shapes bounds, holes, and area. |
| [#217](https://github.com/tscircuit/signal-integrity-pipeline/pull/217) | 🐌 Tiny | Optimizes dielectric-loss SPICE realization by sharing one RC state per route node and relaxation pole, with signed mutual-current sources. Adds AC equivalence and common-mode tests and updates pinned routed-deck hashes. |
| [#229](https://github.com/tscircuit/signal-integrity-pipeline/pull/229) | 🐌 Tiny | Refactors extraction, buffers, and RLGC modules by moving existing functions and classes into one-export-per-file modules, updating imports, exports, tests, and ESLint scope. The PR describes function and class bodies as unchanged; no intended behavior change is demonstrated. |
| [#221](https://github.com/tscircuit/signal-integrity-pipeline/pull/221) | 🐌 Tiny | Caches SHA-256 digests for captured IBIS source maps and reuses them during model loading and simulation-plan generation. Caller-owned mutable maps still have their bytes hashed directly. Reported timing improvements are narrow performance gains; the change does not alter simulation outputs. |
| [#214](https://github.com/tscircuit/signal-integrity-pipeline/pull/214) | 🐌 Tiny | Optimizes two-plane RLGC field calculations by precomputing each panels quadrature offsets, heights, and sine values for reuse across matrix interactions, and evaluating the analytic direct term only when needed. The reported DDR3 stripline solve time improves while serialized matrices and diagnostics remain unchanged. |
| [#213](https://github.com/tscircuit/signal-integrity-pipeline/pull/213) | 🐌 Tiny | Resolves five lint errors in test files by sorting imports and documenting why a fixtures array-index key is stable. No fixture behavior or output changes. |
| [#212](https://github.com/tscircuit/signal-integrity-pipeline/pull/212) | 🐌 Tiny | Adds adaptive selection of a five-pole causal-loss model for routed transient ladders when edge bandwidth, stimulus frequency, and conductor crossover stay within qualified bounds; otherwise retains the nine-pole model. Adds focused qualification and routing tests, updates pinned deck expectations, and documents the policy. |
| [#230](https://github.com/tscircuit/signal-integrity-pipeline/pull/230) | 🐌 Tiny | Refactors the simulation module into concern-specific files and enables the one-export-per-file lint rule, without changing function or class behavior. Updates imports and relocates focused tests. |
| [#210](https://github.com/tscircuit/signal-integrity-pipeline/pull/210) | 🐌 Tiny | Parses ngspice ASCII sample fields directly into their declared vectors, avoiding whole-capture token and number arrays while preserving accepted whitespace handling. The PR reports faster parsing in benchmark runs. |
| [#23](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/23) | 🐌 Tiny | Refactors AST-check helper functions from ast-checks.ts into single-function modules under libutils, so the runners source hashing includes those helpers. The PR reports that all 12 function bodies remain byte-for-byte identical. |
| [#24](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/24) | 🐌 Tiny | Recognizes default imports from Nodes assert modules in deterministic test checks, extending shallow-test and direct-literal assertion detection while excluding shadowed receivers. Adds focused tests and README guidance. |
| [#22](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/22) | 🐌 Tiny | Adds a file-wide one-top-level-function error for changed source files and an advisory warning for consecutive direct equality assertions using the same function with different literal inputs. Documents both checks and adds focused tests for detection and exclusions. |
| [#14](https://github.com/tscircuit/emi-check/pull/14) | 🐌 Tiny | Adds a gated regression reproduction for the planner accepting a TSX board without an explicit dielectric model and potentially replacing C1 with the excitation port. It does not include the fix. |
| [#13](https://github.com/tscircuit/emi-check/pull/13) | 🐌 Tiny | Updates the Bun test workflow to install the README planner and openEMS engine, then run tests with their environment variables scoped to the test step. This is a CI improvement; it does not change runtime implementation. |
| [#16](https://github.com/tscircuit/emi-check/pull/16) | 🐌 Tiny | Adds a focused reproduction for a missing-stackup error that should be consistent between the EMI CLI and API. It does not change runtime implementation or fix the behavior. |
| [#11](https://github.com/tscircuit/emi-check/pull/11) | 🐌 Tiny | Refactors the existing openEMS simulation, summary, and field-peak functions into separate modules while preserving their exports through srcopenems.ts. The function bodies are unchanged, so this is organizational maintenance rather than a behavioral fix or feature. |
| [#20](https://github.com/tscircuit/emi-check/pull/20) | 🐌 Tiny | Mechanically splits existing EMI error, simulation, material-checking, and summary helpers into single-function modules while preserving public imports and behavior. No functional change is shown. |
| [#17](https://github.com/tscircuit/emi-check/pull/17) | 🐌 Tiny | Adds exported typed EMI errors, validates linked PCB stackups and material consistency before planning, and reports structured failures through the API and CLIs. Also updates the pinned planner preview and documents error handling. |
| [#15](https://github.com/tscircuit/emi-check/pull/15) | 🐌 Tiny | Makes EMI jobs require explicit physical models, component declarations, exact fieldport frequency matches, and caller-provided mesh-comparison criteria. It preflights all selected sources and rejects planners that do not confirm the requested model, and replaces the unsupported NEMA17 example with a documented synthetic fixture. |
| [#12](https://github.com/tscircuit/emi-check/pull/12) | 🐌 Tiny | Refactors openEMS tests into isolated, named cases for solver step limits, decay reporting, non-finite values, missing H-field data, and truncated field volumes. Production code is unchanged. |
| [#9](https://github.com/tscircuit/emi-check/pull/9) | 🐌 Tiny | Adds mesh-convergence comparison for completed openEMS runs, sampling complex EH fields on a shared physical grid and comparing complex impedance. Also adds optional connectivity auditing during simulation and exports the comparison API. |
| [#8](https://github.com/tscircuit/emi-check/pull/8) | 🐌 Tiny | Replaces heuristic EMI analysis with openEMS as the sole simulation backend, making full-board FDTD the default CLI workflow and reducing the library API to simulateEmi. This is a substantial runtime change, but the provided diff does not demonstrate focused regression assertions for the new behavior. |
| [#7](https://github.com/tscircuit/emi-check/pull/7) | 🐌 Tiny | Adds an experimental Bun CLI and openEMS integration for planning and running local, full-board, and automatically selected near-field simulations, with per-source reports, field peak analysis, and solver-warning checks. The existing synchronous analytical path is unchanged. |
| [#3](https://github.com/tscircuit/emi-check/pull/3) | 🐌 Tiny | Refactors EMI analysis into a staged, step-able solver pipeline while keeping analyze() as the report-producing entry point. The stated benefit is groundwork for a future solver debugger; visualizations and debugger pages are not included. |
| [#6](https://github.com/tscircuit/emi-check/pull/6) | 🐌 Tiny | Adds stage-specific graphics to the radiated-emission pipeline solver debugger, showing analysis results and search progress over a shared board backdrop. Updates visualization snapshots and disables text labels in the SVG renderer. |
| [#5](https://github.com/tscircuit/emi-check/pull/5) | 🐌 Tiny | Adds an automated reproduction showing that each radiated-emission pipeline stage and the active pipeline visualization render blank output on a bridged-split board. It does not implement a fix. |
| [#4](https://github.com/tscircuit/emi-check/pull/4) | 🐌 Tiny | Adds an inline narrated solver walkthrough video and a README section explaining the nine pipeline stages and how to step the solver. No runtime code changes. |
| [#1](https://github.com/tscircuit/emi-check/pull/1) | 🐌 Tiny | Adds a runnable, test-backed reproduction of PCB clock and signal-integrity geometry cases, including a 25 MHz clock crossing a split ground plane. It does not implement EMI or return-path checks. |

</details>

### [seveibar](https://github.com/seveibar)


<details>
<summary>🐌 Tiny Contributions (13)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#1081](https://github.com/tscircuit/circuit-json/pull/1081) | 🐌 Tiny | Adds authored-datasheet document and block schemas to Circuit JSON, including native schematic figure elements, table rows, text runs, plots, and validation constraints. Registers the new records in the any_circuit_element union and documents the format. |
| [#1040](https://github.com/tscircuit/circuit-to-svg/pull/1040) | 🐌 Tiny | Updates system-diagram SVG styling with bold titles, tighter spacing and padding, and authored component fills; adds focused coverage and refreshed visual snapshots. Also adds a PR package-preview workflow and switches to a Circuit JSON preview dependency. |
| [#82](https://github.com/tscircuit/motorcontrol/pull/82) | 🐌 Tiny | Moves the Shop link into the main navigation as a plain link, removes the separate Buy Motors button, and adjusts mobile navigation spacing. |
| [#81](https://github.com/tscircuit/motorcontrol/pull/81) | 🐌 Tiny | Adds a Buy Motors link to the Motorcontrol site navigation, opening the product page in a new tab. This is a small user-facing UI change, not a new page or component. |
| [#80](https://github.com/tscircuit/motorcontrol/pull/80) | 🐌 Tiny | Adds two downloadable and previewable NEMA17 covers with 2 mm roofs, preserving the existing 0.54 mm STL URLs and checksums. Updates the catalog and asset page to identify roof thicknesses, and extends mesh checks to cover all four roof and rib thickness combinations. |
| [#77](https://github.com/tscircuit/motorcontrol/pull/77) | 🐌 Tiny | Adds two downloadable and previewable NEMA17 thin-roof cover models, catalog metadata, and an Assets-page section. The covers are described as PCB-matched, with a plain variant and a rib-reinforced variant; physical fit is unverified. |
| [#79](https://github.com/tscircuit/motorcontrol/pull/79) | 🐌 Tiny | Adds a setup-video link to the disconnected-motor screen and an Instructions link to the shared header, with responsive header adjustments and a locally stored thumbnail. |
| [#78](https://github.com/tscircuit/motorcontrol/pull/78) | 🐌 Tiny | Expands the motor-control dashboard with per-motor keyboard schemes and custom-key persistence, ramp and microstepping menus, coil-current charts, and a board-reported status light. Also updates the simulators motor telemetry and validation behavior. |
| [#75](https://github.com/tscircuit/motorcontrol/pull/75) | 🐌 Tiny | Replaces the motorcontrol home page with a Motors app for connecting and controlling motors, adds a Firmware page, and retains legacy pages under navigation. Includes device-layer behavior for power requests, motor modes, simulated motors, and firmware updates, plus desktop serial-bridge changes. |
| [#72](https://github.com/tscircuit/motorcontrol/pull/72) | 🐌 Tiny | Updates the NEMA17 enclosure cover to add chamfered lead-ins to its four M3 mounting pockets, rebuilds the STEPSTL assets, and updates the asset catalog and documentation. |
| [#41](https://github.com/tscircuit/motorcontrol/pull/41) | 🐌 Tiny | Adds a DRV8825-PD firmware target with INA226 voltage sensing, POWER_GOOD qualification, fault alarms, and live telemetry; updates dashboard displays and ships the firmware image. Adds idle-holding capability support for this target and tests for sensing, power-loss protection, alarms, and UI reporting. |
| [#19](https://github.com/tscircuit/basic-usbc-devices/pull/19) | 🐌 Tiny | Adds a standalone USB-C-controlled 24 V DC, 1 A SPDT relay board, with firmware, build integration, manufacturing outputs, and documentation. The existing panel is unchanged. |
| [#1](https://github.com/tscircuit/prints/pull/1) | 🐌 Tiny | Adds a printable ZA-048 antenna stand design, downloadable print files, assembly documentation, and interactive assembly and TSX viewers. |

</details>

### [AnasSarkiz](https://github.com/AnasSarkiz)


<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6229](https://github.com/tscircuit/core/pull/6229) | 🐌 Tiny | Updates the pinned bus-lanes solver from 0.0.85 to 0.0.86; the routing improvement is provided by the upstream dependency, with two AM3352 SVG snapshots also changed. |
| [#350](https://github.com/tscircuit/bus-lanes-solver/pull/350) | 🐌 Tiny | Updates bus-lane envelope compaction to compare each candidates exterior pair coupling against the accepted route, allowing tighter candidates that preserve existing separation while rejecting any further regression. Reports reduced envelope area, runtime, and vias on i.MX6 and H616 without changing reported skew or DRC results. |
| [#349](https://github.com/tscircuit/bus-lanes-solver/pull/349) | 🐌 Tiny | Adds a focused i.MX6 compaction bug reproduction using captured routing input and accepted traces. It demonstrates that a smaller, valid candidate preserves the accepted routes pair-spacing reports, yet compaction keeps the larger accepted envelope because two pairs are unmatched. |

</details>

### [MustafaMulla29](https://github.com/MustafaMulla29)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#326](https://github.com/tscircuit/circuit-json-to-gerber/pull/326) | 🐙 Minor | ⭐⭐ | Corrects Gerber text anchoring in the boards y-up coordinate frame, including anchor offsets, knockout padding, and mirroringrotation about the anchor. This aligns Gerber text with the PCB preview across tested anchors and rotations. |
| [#5994](https://github.com/tscircuit/cli/pull/5994) | 🐙 Minor | ⭐⭐ | Fixes stale CLI build-cache reuse by including the entry file in the source hash and omitting the cache hash for builds generated with injected props or disabled features. Adds regression tests for entry-file collisions, missing PCB pads, and placement checks. |

<details>
<summary>🐌 Tiny Contributions (10)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6147](https://github.com/tscircuit/core/pull/6147) | 🐌 Tiny | Fixes schematic trace cleanup so pins with their own netlabels no longer leave disconnected trace stubs that appear as a slanted wire. Adds a focused regression assertion and updates the schematic snapshot. |
| [#6146](https://github.com/tscircuit/core/pull/6146) | 🐌 Tiny | Adds a focused reproduction for a schematic-trace bug: two pins on the same net, each with its own pin-mounted label, leave two disconnected trace stubs that render as a slanted wire. No runtime fix is included. |
| [#325](https://github.com/tscircuit/circuit-json-to-gerber/pull/325) | 🐌 Tiny | Adds focused reproductions for incorrect Gerber text-anchor placement and swapped knockout-text padding. It changes no production code; the PR documents the existing failures for a separate fix. |
| [#5993](https://github.com/tscircuit/cli/pull/5993) | 🐌 Tiny | Adds CLI regression reproductions for stale build reuse across different entry files, disabled PCB output, and platformConfig.pcbDisabled. The PR records the incorrect current behavior; it does not include the fix. |
| [#994](https://github.com/tscircuit/circuit-json-to-kicad/pull/994) | 🐌 Tiny | Adds a focused reproduction showing that standalone schematic rectangles are omitted and text sizealignment are lost in KiCad export. It does not change the exporter. |
| [#995](https://github.com/tscircuit/circuit-json-to-kicad/pull/995) | 🐌 Tiny | Fixes KiCad schematic export so standalone rectangles and paths are emitted, and standalone graphics and text retain their colors, font sizes, and text alignment. Inline trace text keeps its prior defaults. |
| [#992](https://github.com/tscircuit/circuit-json-to-kicad/pull/992) | 🐌 Tiny | Fixes KiCad PCB export failure for boards with at least 1,000 vias by scaling the via stages iteration limit to the number of vias plus its final completion step. Updates the 1,024-via regression test to verify the exported KiCad file contains every via and renders successfully. |
| [#991](https://github.com/tscircuit/circuit-json-to-kicad/pull/991) | 🐌 Tiny | Adds a focused reproduction for KiCad PCB export failing on a board with 1,024 vias. It asserts the via count, the Max iterations reached error, and that AddViasStage is responsible; it does not change the converter or fix the failure. |
| [#501](https://github.com/tscircuit/circuit-json-schematic-placement-analysis/pull/501) | 🐌 Tiny | Corrects schematic net-label collision bounds for rail_up and rail_down symbols, reducing false positives for vertically separated labels and detecting overlapping side-by-side supply names. Updates affected analysis results and adds focused regression coverage. |
| [#500](https://github.com/tscircuit/circuit-json-schematic-placement-analysis/pull/500) | 🐌 Tiny | Adds a focused schematic-placement bug reproduction for false net-label collisions between vertically stacked supply symbols. It asserts the generated rail labels and the incorrect collisionmovement suggestion, and records the analyzed result in an SVG snapshot; it does not include a fix. |

</details>

### [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#4261](https://github.com/tscircuit/tscircuit-autorouter/pull/4261) | 🐳 Major | ⭐⭐⭐ | Adds previous-plan seeding to pipeline 9 routing, reopening affected neighboring routes when a seed no longer fits, and preserving shared vias through repair. The H616 repro verifies successful solving, seeded routes, complete net coverage, no relaxed DRC errors, and an SVG snapshot; a focused feature test also checks shared-via rejoining. |
| [#6133](https://github.com/tscircuit/core/pull/6133) | 🐙 Minor | ⭐⭐ | Adds optional datasheet-based courtyard validation to supplier-footprint warnings. It resolves a reference footprint via the parts engine, aligns it against the local footprint using numbered pad positions, and warns when the local courtyard fails to contain the reference. Providers without datasheet lookup retain existing checks. |
| [#6174](https://github.com/tscircuit/core/pull/6174) | 🐙 Minor | ⭐⭐ | Passes the owning boards outline to the copper-pour solver when boardEdgeMargin is explicitly set, fixing partial-pour connectivity while preserving the edge margin. |
| [#6085](https://github.com/tscircuit/core/pull/6085) | 🐙 Minor | ⭐⭐ | Updates routed-trace ownership so a pin-to-net termination tap is assigned to its own source trace rather than a trunk it touches. Adds a focused test covering tap ownership and confirming that copper reaching both trunk ports remains trunk-owned. |
| [#5977](https://github.com/tscircuit/cli/pull/5977) | 🐙 Minor | ⭐⭐ | Adds tsci tools power-design, which searches published reference circuits by electrical requirements (optionally filtering by chip), downloads matching Circuit JSON and TSX source with local dependencies, and prints usage and preview commands. Includes CLI-level tests for downloading a match and finding a reference through an associated chip. |
| [#4266](https://github.com/tscircuit/tscircuit-autorouter/pull/4266) | 🐙 Minor | ⭐⭐ | Fixes a worker-mode routing-budget handoff in the autorouter so the H616 eight-layer routing phase completes consistently with inline solving. |
| [#4264](https://github.com/tscircuit/tscircuit-autorouter/pull/4264) | 🐙 Minor | ⭐⭐ | Reuses connected fixed vias when forming later branches, accounting for the existing vias drilled span and avoiding unnecessary new-via clearance requirements. Adds focused solver and clearance tests for valid attachments, exclusions, through-via layer behavior, and preserving fixed copper. |
| [#4260](https://github.com/tscircuit/tscircuit-autorouter/pull/4260) | 🐙 Minor | ⭐⭐ | Adds autorouter support for routing around fixed copper, replanning blocked routes, exact rerouting near immutable copper, and routing to via-in-pad terminals. The change adds focused feature tests and updates board-routing outputs; it also increases runtime substantially on several reported tests. |
| [#426](https://github.com/tscircuit/fanout-solver/pull/426) | 🐙 Minor | ⭐⭐ | Improves dogbone via-site assignment by matching neighboring component packages together, adding collision-checked perimeter sites for elongated rectangular pads, and preserving existing midpoint preference. Adds a captured A13 regression case for paired pad escapes. |
| [#331](https://github.com/tscircuit/bus-lanes-solver/pull/331) | 🐙 Minor | ⭐⭐ | Fixes coupled-pair routing so emitted wire points contain only coordinates and the selected layer, rather than inheriting terminal layer domains. This prevents the fixed-layer validator from rejecting valid routed copper. |
| [#327](https://github.com/tscircuit/bus-lanes-solver/pull/327) | 🐙 Minor | ⭐⭐ | Fixes surface-router congestion indexing by using rounded-up projected grid dimensions, preventing penalties from shifting between cells or omitting the final row or column. A focused test now confirms equivalent projected grids produce the same route. |
| [#234](https://github.com/tscircuit/signal-integrity-pipeline/pull/234) | 🐙 Minor | ⭐⭐ | Fixes oblique coupling over-counting by allotting each wire only its remaining faced length, after accounting for coupled sections and nearer encounters. The tuned-pair regression is enabled as a passing test, and the PCB snapshot is updated. |

<details>
<summary>🐌 Tiny Contributions (77)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6220](https://github.com/tscircuit/core/pull/6220) | 🐌 Tiny | Updates the bus-lanes solver and benchmark pins, and preserves coupling and curve indices when Core reverses a routed trace. The PR reports a completed six-pair A13 routing comparison and adds a focused route-index reversal test. |
| [#6209](https://github.com/tscircuit/core/pull/6209) | 🐌 Tiny | Updates two published solver dependency versions and pins the DDR benchmark request to a merged commit. No production implementation changes are included. |
| [#6205](https://github.com/tscircuit/core/pull/6205) | 🐌 Tiny | Updates the pinned bus-lanes solver and capacity autorouter packages to published versions. The PR describes improved H616 clock-path preservation and routing results, but the repository diff contains no implementation changes. |
| [#6210](https://github.com/tscircuit/core/pull/6210) | 🐌 Tiny | Updates two routing dependency versions and the benchmark package commit. The PR reports improved ButterStick routing results from the published packages, but the diff contains no implementation changes in this repository. |
| [#6200](https://github.com/tscircuit/core/pull/6200) | 🐌 Tiny | Updates the pinned bus-lanes-solver and DDR benchmark dependencies. The supplied diff shows no Core implementation change; the routing snapshot path alone does not demonstrate an assertion. |
| [#6193](https://github.com/tscircuit/core/pull/6193) | 🐌 Tiny | Pins the DDR benchmark dependency to a commit that adds the Glider coupled-pair benchmark. The Core PR changes no production implementation; the reported routing results come from the benchmark and linked checks. |
| [#6182](https://github.com/tscircuit/core/pull/6182) | 🐌 Tiny | Updates tscircuitcapacity-autorouter from 0.0.1173 to 0.0.1174. The PR description says the upstream release fixes a worker-versus-inline routing discrepancy; this repository contains only the dependency version change. |
| [#6157](https://github.com/tscircuit/core/pull/6157) | 🐌 Tiny | Updates Bus Lanes, autorouter, and Fanout dependency versions and refreshes two routing snapshots. Routing implementation remains in the solver packages; no implementation changes are shown in Core. |
| [#6189](https://github.com/tscircuit/core/pull/6189) | 🐌 Tiny | Updates the pinned DDR benchmark dependency to a commit that adds OrangeCrab timing and coupling requests. No implementation changes are made in this repository. |
| [#6137](https://github.com/tscircuit/core/pull/6137) | 🐌 Tiny | Integrates the native DDR-routing fixes by passing bus-stage context and solver options into the existing routing solvers, and updates package pins. Adds an explicit trace-count assertion to the H3 later-phase-failure reproduction; routing algorithms remain in the upstream solvers. |
| [#6172](https://github.com/tscircuit/core/pull/6172) | 🐌 Tiny | Fixes polygon obstacle generation so the final partial scanline is sampled within the polygon and emitted at its actual height, preventing the router from missing the polygons edge. Adds focused obstacle-height and edge-coverage assertions and updates affected visual artifacts. |
| [#6171](https://github.com/tscircuit/core/pull/6171) | 🐌 Tiny | Adds a focused reproduction showing that routing obstacles for a polygon pad stop at 0.8000 mm although the pad extends to 0.8475 mm. It adds no runtime fix. |
| [#6141](https://github.com/tscircuit/core/pull/6141) | 🐌 Tiny | Updates the Bus Lanes solver dependency from 0.0.74 to 0.0.75; no implementation changes are included in this repository diff. |
| [#6173](https://github.com/tscircuit/core/pull/6173) | 🐌 Tiny | Adds a focused reproduction for a partial copper pour whose explicit board-edge margin shrinks its left edge, leaving an overlapping testpoint disconnected. The PR adds a test and PCB snapshot, but does not change the implementation. |
| [#5988](https://github.com/tscircuit/core/pull/5988) | 🐌 Tiny | Adds routed-path terminal expansion for later autorouting phases: when an earlier-phase trace joins both terminals of a differential-pair path and already joins the nets retained terminal, both terminals are declared on the trace and the other terminal is offered to the nets remaining taps. Paths still requested in the current phase are unchanged. |
| [#5987](https://github.com/tscircuit/core/pull/5987) | 🐌 Tiny | Adds a focused autorouting reproduction for a clock-pair termination resistor routed back toward the driver instead of joining the pair near the receiver. It adds no runtime fix. |
| [#6151](https://github.com/tscircuit/core/pull/6151) | 🐌 Tiny | Updates autorouter and bus-lanes dependencies and adds an H616 eight-layer board fixture with routing snapshots. The PR reports that the board routes successfully with the released versions; no production implementation change in this repository is shown. |
| [#459](https://github.com/tscircuit/contribution-tracker/pull/459) | 🐌 Tiny | Switches PR scoring and monthly changelog generation to GPT-6 Luna via the Responses API, with supported request settings and cache keys that distinguish reasoning effort and output-token limits. |
| [#6225](https://github.com/tscircuit/tscircuit.com/pull/6225) | 🐌 Tiny | Adds the missing Simulation Charts Viewer dependency, aligns required circuit utility and SVG package versions, and updates Runframe version synchronization to include the viewer. |
| [#6228](https://github.com/tscircuit/tscircuit.com/pull/6228) | 🐌 Tiny | Replaces the saved-circuit previews analog simulation viewer with SimulationChartsViewer, keeping the simulation view mounted and setting its height to 620px. Updates registry-test locators for the new viewer. |
| [#6180](https://github.com/tscircuit/tscircuit.com/pull/6180) | 🐌 Tiny | Adds a TSX usage section to Power Designer, keeps it synchronized with the selected configuration, and updates reference links to open the selected release in Customize. It also improves loading-space stability and updates labels and reference actions. |
| [#6645](https://github.com/tscircuit/runframe/pull/6645) | 🐌 Tiny | Updates the simulation charts viewer to version 0.1.4 and adjusts integration-fixture assertions for its simplified AC-results UI. No production implementation changes are shown. |
| [#6597](https://github.com/tscircuit/runframe/pull/6597) | 🐌 Tiny | Integrates tscircuitsimulation-charts-viewer into Runframes Simulation tab, separates simulation from schematic viewing, documents the updated tab API, and adds saved-result examples and integration tests. |
| [#6020](https://github.com/tscircuit/cli/pull/6020) | 🐌 Tiny | Updates the tscircuit development dependency pin so generated sites and the bundled dev-server fallback use the newer simulation viewer. No local implementation changes are shown. |
| [#1076](https://github.com/tscircuit/docs/pull/1076) | 🐌 Tiny | Adds a guide to using Power Designer in the browser and a CLI reference for tsci tools power-design. |
| [#4275](https://github.com/tscircuit/tscircuit-autorouter/pull/4275) | 🐌 Tiny | Updates the trace-simplification and power-trace-expander dependency pins and adds Game Boy assertions that two supply nets retain 0.4 mm wire width. No production implementation changes are shown in this repository. |
| [#4281](https://github.com/tscircuit/tscircuit-autorouter/pull/4281) | 🐌 Tiny | Updates Pipeline 9 BGA escape routing to handle shared physical terminals and pass the boards default via-copper spacing to the escape solver. The ButterStick handoff now routes without moving supplied bus paths, and a focused test checks default-clearance DRC results. |
| [#4280](https://github.com/tscircuit/tscircuit-autorouter/pull/4280) | 🐌 Tiny | Adds a real-board ButterStick reproduction showing Pipeline 9 failing to route DDR_050 after the coupled buses are accepted. It changes no production behavior. |
| [#4276](https://github.com/tscircuit/tscircuit-autorouter/pull/4276) | 🐌 Tiny | Moves BGA escape routing into preloaded-copper processing so reachable terminals can be planned before port planning rejects them, then reuses the validated board plan during detailed routing. Adds handling for shared-pad branches and propagates child-router failures. |
| [#4265](https://github.com/tscircuit/tscircuit-autorouter/pull/4265) | 🐌 Tiny | Adds a focused H616 eight-layer reproduction showing that solving with four workers fails at route stitching, while the corresponding inline solve routes. It asserts the worker solves failure and error text and records an SVG snapshot; it does not change the solver implementation. |
| [#4269](https://github.com/tscircuit/tscircuit-autorouter/pull/4269) | 🐌 Tiny | Removes three expensive autorouter tests whose cases are already covered by retained tests, deletes an unused fixture, and moves the plan-reuse assertion into the retained H616 worker test. This reduces redundant test work without changing runtime behavior. |
| [#4259](https://github.com/tscircuit/tscircuit-autorouter/pull/4259) | 🐌 Tiny | Adds three H616 autorouter reproductions covering routing failure beside fixed DDR copper, iteration exhaustion without via-in-pad lands, and an excessive clock-tap detour. Includes compressed routing fixtures, behavioral assertions, and SVG snapshots; no implementation fix is included. |
| [#98](https://github.com/tscircuit/parts-engine/pull/98) | 🐌 Tiny | Makes the existing JLC parts-engine datasheet lookup publicly accessible, allowing callers to use its configured transport, endpoint, and cache without adding a separate client or changing Circuit JSON. |
| [#51](https://github.com/tscircuit/datasheet-to-tscircuit/pull/51) | 🐌 Tiny | Updates datasheet previews to use Runframes charts-only simulation tab, keeping schematic and code in their separate pane. Also aligns browser dependencies and excludes the server-only native SVG renderer from Vites browser bundle. |
| [#93](https://github.com/tscircuit/power-trace-expander/pull/93) | 🐌 Tiny | Stabilizes via-collision identity when route segments are subdivided, preventing a false safety rollback during power-trace expansion while preserving detection of a separate nearby drill. Adds focused identity checks and Game Boy expansion assertions. |
| [#92](https://github.com/tscircuit/power-trace-expander/pull/92) | 🐌 Tiny | Adds a real Game Boy power-expansion input and graphics snapshot to reproduce the reported via-reindexing case; it does not change the solver implementation. |
| [#422](https://github.com/tscircuit/fanout-solver/pull/422) | 🐌 Tiny | Fixes local dogbone routing when multiple timed paths share the same physical pad: one escape site is allocated while each path retains its endpoint identity, with blind-via spans required to agree. Adds focused shared-pad routing tests. |
| [#421](https://github.com/tscircuit/fanout-solver/pull/421) | 🐌 Tiny | Adds a captured ButterStick DQS allocation reproduction for duplicate physical pad escapes; it does not change solver behavior. |
| [#414](https://github.com/tscircuit/fanout-solver/pull/414) | 🐌 Tiny | Adds a runnable reproduction of ButterSticks native multi-terminal local-fanout failure, with a captured 54-signal, 148-terminal input and a visual snapshot. It does not change production code. |
| [#417](https://github.com/tscircuit/fanout-solver/pull/417) | 🐌 Tiny | Adds an opt-in to the local dogbone API for selecting farther boundary grid sites when adjacent escapes are blocked, while preserving the existing default behavior for ordinary two-terminal requests. |
| [#416](https://github.com/tscircuit/fanout-solver/pull/416) | 🐌 Tiny | Adds a focused reproduction for ButterStick U12 clock-pad grid exhaustion when farther-grid fallback is enabled. It exercises the captured routing case and records the outcome without changing production code; the PR says the fix is in 417. |
| [#415](https://github.com/tscircuit/fanout-solver/pull/415) | 🐌 Tiny | Expands local dogbone routing to support branched signals by allocating escapes for every terminal, with legal non-adjacent boundary sites as a fallback and direction-based site preferences. Two-terminal allocation retains its existing policy. |
| [#419](https://github.com/tscircuit/fanout-solver/pull/419) | 🐌 Tiny | Adds only a comment to the release workflow; it does not change workflow behavior or published library code. |
| [#358](https://github.com/tscircuit/bus-lanes-solver/pull/358) | 🐌 Tiny | Improves coupled-pair routing by planning pair corridors with pad escapes, aligning undirected pair endpoints, and avoiding via sites that intersect their own source pad. Adds focused tests for reversed pair-terminal order and the A13 source-pad drill case. |
| [#347](https://github.com/tscircuit/bus-lanes-solver/pull/347) | 🐌 Tiny | Adds routing support for independently named paths on a shared electrical net to attach branches to verified existing copper, while preserving supplied paths and respecting actual signal layers. Includes a ButterStick reproduction and focused routing validation. |
| [#346](https://github.com/tscircuit/bus-lanes-solver/pull/346) | 🐌 Tiny | Adds a runnable ButterStick routing reproduction and compressed input fixture for the coupled-memory bus request. It makes no production changes; the script reports whether routing completes within the 120-second budget. |
| [#343](https://github.com/tscircuit/bus-lanes-solver/pull/343) | 🐌 Tiny | Fixes differential-pair routing through shared tuning banks by rounding shared centerline corners before offsetting the rails, preserving their spacing. Coupling measurement now refines uncertain intervals when a coarse estimate would reject the declared limit. Adds focused geometry and coupling tests and a captured i.MX6 reproduction runner. |
| [#339](https://github.com/tscircuit/bus-lanes-solver/pull/339) | 🐌 Tiny | Changes bus-lane routing so matched buses can use a shared permitted carrier and coupled reference, with carrier search also used to shorten bus outliers. The PR reports successful iCEPi routing and preserved results across existing cases. |
| [#342](https://github.com/tscircuit/bus-lanes-solver/pull/342) | 🐌 Tiny | Optimizes differential-pair escape search by stopping after a failed end and uses a cheaper conservative bound in the copper index. The reported routing results are mixed by sample, with validation outcomes retained; the change is in bus-lanes-solver, not tscircuitcore. |
| [#340](https://github.com/tscircuit/bus-lanes-solver/pull/340) | 🐌 Tiny | Removes the skew-reference condition that prevented ordinary range-constrained buses from receiving grid-jog cleanup, while preserving the self-clearance deferral. The PR reports faster OrangeCrab rendering and improved H616 connectivity; the change is limited to an existing solver condition. |
| [#338](https://github.com/tscircuit/bus-lanes-solver/pull/338) | 🐌 Tiny | Enables bounded package handoffs by default when a differential pair declares maxUncoupledLength, while preserving an explicit false override. Adds a captured H616 negotiation test that verifies the pair routes and its exterior spacing report matches the declared constraint; updates three completed-route SVG snapshots. |
| [#330](https://github.com/tscircuit/bus-lanes-solver/pull/330) | 🐌 Tiny | Adds a fallback for failed sequential multi-terminal routing: fresh pad escapes are reserved together, then primary paths and taps are negotiated as branches. It also preserves shared-net copper ownership, permitted carrier layers, and route annotations during joiningrefinement. |
| [#337](https://github.com/tscircuit/bus-lanes-solver/pull/337) | 🐌 Tiny | Updates the pinned fanout-solver commit while npm provenance publication is unavailable. The PR states that the old and new commits have identical lib trees, so routing implementation is unchanged. |
| [#335](https://github.com/tscircuit/bus-lanes-solver/pull/335) | 🐌 Tiny | Removes a redundant H616 escape-site test, its snapshot, and its AGENTS.md entry. The PR says the retained staged test uses the same input, makes the same checks, and produces a byte-identical snapshot, while saving about 313 seconds of test time. No solver implementation changes. |
| [#332](https://github.com/tscircuit/bus-lanes-solver/pull/332) | 🐌 Tiny | Updates bus-lanes-solver routing to plan coupled-pair corridors around actual endpoint pads, reuse connected copper for branch handoffs, and coordinate bounded routes before independent insertions. Adds helper logic and adjusts surface-timing and escape handling; updates the fanout-solver reference. |
| [#324](https://github.com/tscircuit/bus-lanes-solver/pull/324) | 🐌 Tiny | Fixes coupled-corridor tuning so a failed cheap probe does not suppress the full-budget fallback, and calculates matching ceilings from the coupling-repaired routes. Adds a focused OrangeCrab routing regression test and SVG snapshot. |
| [#329](https://github.com/tscircuit/bus-lanes-solver/pull/329) | 🐌 Tiny | Updates automatic escape-site reservation so staged requests on via-in-pad boards reserve sites, fixing the H616 first-stage routing failure. Adds focused routing, DRC, coupling, skew, and board-snapshot assertions. |
| [#326](https://github.com/tscircuit/bus-lanes-solver/pull/326) | 🐌 Tiny | Adds a runnable H3 surface-routing reproduction showing that equivalent congestion-grid extents produce different routes. The PR changes only the test and fixture; the routing fix is not included. |
| [#323](https://github.com/tscircuit/bus-lanes-solver/pull/323) | 🐌 Tiny | Adds a runnable OrangeCrab Bus Lanes regression reproduction using a captured 49-connection input. The solver is expected to fail matching with insufficient tuning clearance; no production implementation is changed. |
| [#328](https://github.com/tscircuit/bus-lanes-solver/pull/328) | 🐌 Tiny | Adds a focused H616 staged-bus failure reproduction for the data-byte routing request Core sends with automatic escape-site reservations. The test-only change asserts the solver remains unsolved with the reported error and records the labeled failure snapshot; it does not fix the solver. |
| [#82](https://github.com/tscircuit/trace-simplification-solver/pull/82) | 🐌 Tiny | Updates same-net via merging during trace simplification to avoid adding connections around immutable routes, while retaining existing behavior for explicit DRC via repairs. The PR reports improved H616 clock skew and completion of a previously unmet hard length check. |
| [#81](https://github.com/tscircuit/trace-simplification-solver/pull/81) | 🐌 Tiny | Adds a runnable H616 trace-cleanup reproduction using captured routing input and an SVG snapshot of the simplifiers output. It does not change the solver implementation or fix the reported clock skew. |
| [#21](https://github.com/tscircuit/bga-escape-routing-solver/pull/21) | 🐌 Tiny | Updates the BGA escape-routing solver to preserve net ownership for fixed copper and reuse an exact matching existing through via. Adds a qualification check before selecting the local-through-via strategy, with coverage for the captured i.MX6 routing case and via-reuse constraints. |
| [#24](https://github.com/tscircuit/bga-escape-routing-solver/pull/24) | 🐌 Tiny | Improves BGA escape routing by qualifying mutually compatible terminal escapes, allowing longer surface approaches to reusable same-net vias, and applying the boards copper spacing to via placement. Adds focused routing and clearance tests and updates the ButterStick SVG snapshot. |
| [#23](https://github.com/tscircuit/bga-escape-routing-solver/pull/23) | 🐌 Tiny | Adds two focused BGA escape-routing reproductions: ButterStick cannot access an existing same-net clock via, and iCEPi passes individual pad qualification despite failing joint escape allocation. No routing implementation changes. |
| [#20](https://github.com/tscircuit/bga-escape-routing-solver/pull/20) | 🐌 Tiny | Adds a provenance-documented i.MX6 native-copper fixture and a test reproducing the solver rejecting remaining branches after 52 fixed bus traces. No production routing changes. |
| [#311](https://github.com/tscircuit/signal-integrity-pipeline/pull/311) | 🐌 Tiny | Removes the 3,072-panel cap so cross-section meshing builds every planned panel, allowing the DDR byte and dense-cut regions to run at full resolution. The change retains other mesh guards and documents the resulting quadratic memory growth. |
| [#310](https://github.com/tscircuit/signal-integrity-pipeline/pull/310) | 🐌 Tiny | Adds two routed DDR3 cross-section fixtures and focused tests reproducing panel-limit failures in RLGC mesh generation. It does not change runtime implementation or fix the failures. |
| [#238](https://github.com/tscircuit/signal-integrity-pipeline/pull/238) | 🐌 Tiny | Refactors oblique-coupling helpers into separate simulation modules. The PR says routeOblique retains the same collection, allocation, and emission order; no behavior change is claimed. |
| [#237](https://github.com/tscircuit/signal-integrity-pipeline/pull/237) | 🐌 Tiny | Restores the missing type-only NearestRouteNode import in route-oblique.ts, resolving a TypeScript compile error without changing coupling logic. |
| [#233](https://github.com/tscircuit/signal-integrity-pipeline/pull/233) | 🐌 Tiny | Adds a focused, expected-failing reproduction for excessive oblique capacitance on a length-tuned differential pair. The test builds a reproducible meander fixture and checks both per-wire overcharging and total PN coupling against a fully parallel bound; it does not change production code. |
| [#63](https://github.com/tscircuit/tscircuit-desktop/pull/63) | 🐌 Tiny | Adds a switch-simulation starter project and chat to development review previews, and pins the previews tscircuit version for compatibility with the existing Runframe API. |
| [#62](https://github.com/tscircuit/tscircuit-desktop/pull/62) | 🐌 Tiny | Restores RunFrames simulation tab, supports channel simulations, adjusts the simulation viewport, and registers iframe readiness listeners before paint to avoid missing an early ready message. Removes the obsolete bundle patch and updates the viewer to latest. |
| [#8](https://github.com/tscircuit/simulation-charts-viewer/pull/8) | 🐌 Tiny | Adds an example fixture with one AC voltage result to reproduce the selector and extra phase panel behavior. It does not change the viewer implementation; the PR description notes that Fix 7 is stacked on this branch. |
| [#7](https://github.com/tscircuit/simulation-charts-viewer/pull/7) | 🐌 Tiny | Changes the viewers AC default from magnitude-plus-phase to magnitude, removes the AC view selector and its callback, and leaves hosts able to choose phase or both through acSweepView. Updates documentation and behavior tests. |
| [#5](https://github.com/tscircuit/simulation-charts-viewer/pull/5) | 🐌 Tiny | Renames the simulation viewer package and public componentAPI to tscircuitsimulation-charts-viewer and SimulationChartsViewer, updating imports, docs, examples, tests, and release verification paths. The chart implementation and rendered SVG snapshots are otherwise unchanged. |
| [#2](https://github.com/tscircuit/simulation-charts-viewer/pull/2) | 🐌 Tiny | Adds channel-waveform and receiver eye-diagram views to the simulation viewer, including eye-window folding, result selection, endpoint labels, and CSV export of recorded samples. |

</details>

### [mohan-bee](https://github.com/mohan-bee)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#319](https://github.com/tscircuit/circuit-json-to-gerber/pull/319) | 🐌 Tiny | Adds a focused test-only reproduction showing a 2  2 mm square mounting hole exported as a round drill hit. The exporter is unchanged. |
| [#320](https://github.com/tscircuit/circuit-json-to-gerber/pull/320) | 🐌 Tiny | Rectangular and square PCB holes are now emitted as Edge.Cuts geometry instead of circular Excellon drill hits, preserving their intended shape in manufacturing exports. |

</details>

### [Abse2001](https://github.com/Abse2001)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#317](https://github.com/tscircuit/circuit-json-to-gerber/pull/317) | 🐙 Minor | ⭐⭐ | Fixes overlapping PCB cutouts being emitted as intersecting Gerber Edge.Cuts loops by merging overlapping cutout groups and emitting their union. Adds a two-board tab-routed panel regression case. |
| [#56](https://github.com/tscircuit/tscircuit-desktop/pull/56) | 🐙 Minor | ⭐⭐ | Updates the desktop overlay and patches to a newer upstream revision while retaining desktop integrations. Includes a fix that installs the iframe message listener before navigation, preventing an early viewer-ready response from being missed, plus compatibility and localization updates. |

<details>
<summary>🐌 Tiny Contributions (6)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#318](https://github.com/tscircuit/circuit-json-to-gerber/pull/318) | 🐌 Tiny | Merges overlapping standalone cutouts before Gerber Edge.Cuts emission, producing unioned loops instead of intersecting loops. This is a focused runtime geometry fix, not a change to tscircuitcore. |
| [#15](https://github.com/tscircuit/handbook/pull/15) | 🐌 Tiny | Updates the product-proposal worksheet in Markdown and PDF: adds a cost-breakdown section, moves alternatives to the end, and renumbers references and PDF navigation. This is useful documentationtemplate content, not a runtime change. |
| [#6037](https://github.com/tscircuit/cli/pull/6037) | 🐌 Tiny | Migrates CircuitHub quote uploads to the upload-session API, updates board measurement handling, and strengthens the fake server and CLI integration tests for the new response and failure behavior. |
| [#22](https://github.com/tscircuit/manufacturing-simulation/pull/22) | 🐌 Tiny | Adds automated multi-order packing and a redesigned mobile robotdeck to the existing manufacturing simulation, with mechanical fit parts and assembly documentation. The change affects the simulation, not tscircuitcore or an electronic circuit board. |
| [#19](https://github.com/tscircuit/manufacturing-simulation/pull/19) | 🐌 Tiny | Adds an integrated-motor manufacturing simulation line for Shopify orders, including its production workflow, packaging, equipment, scenario controls, and a dedicated page. Also changes scenario and pauseresume behavior across the existing lines, with focused automated tests. |
| [#58](https://github.com/tscircuit/tscircuit-desktop/pull/58) | 🐌 Tiny | Adds offline CircuitHub manufacturing estimates and revises the live-quote workflow, including a default quantity of five, required export classification, and saved-quote refresh by quantity. This is a substantial user-facing ordering feature, not a tscircuitcore change. |

</details>

## Repository Owners

| Repository | Codeowners |
|------------|------------|
| [builder](https://github.com/tscircuit/builder/blob/main/.github/CODEOWNERS) | [seveibar](https://github.com/seveibar)
| [pcb-viewer](https://github.com/tscircuit/pcb-viewer/blob/main/.github/CODEOWNERS) | [seveibar](https://github.com/seveibar), [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev), [Abse2001](https://github.com/Abse2001)
| [footprints-old](https://github.com/tscircuit/footprints-old/blob/main/.github/CODEOWNERS) | [seveibar](https://github.com/seveibar)
| [footprinter](https://github.com/tscircuit/footprinter/blob/main/.github/CODEOWNERS) | [seveibar](https://github.com/seveibar), [techmannih](https://github.com/techmannih)
| [3d-viewer](https://github.com/tscircuit/3d-viewer/blob/main/.github/CODEOWNERS) | [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev), [Abse2001](https://github.com/Abse2001)
| [winterspec](https://github.com/tscircuit/winterspec/blob/main/.github/CODEOWNERS) | [seveibar](https://github.com/seveibar), [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev)
| [jscad-electronics](https://github.com/tscircuit/jscad-electronics/blob/main/.github/CODEOWNERS) | [seveibar](https://github.com/seveibar), [techmannih](https://github.com/techmannih), [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev), [anas-sarkez](https://github.com/anas-sarkez)
| [circuit-to-svg](https://github.com/tscircuit/circuit-to-svg/blob/main/.github/CODEOWNERS) | [imrishabh18](https://github.com/imrishabh18)
| [schematic-symbols](https://github.com/tscircuit/schematic-symbols/blob/main/.github/CODEOWNERS) | [seveibar](https://github.com/seveibar), [imrishabh18](https://github.com/imrishabh18), [techmannih](https://github.com/techmannih)
| [circuit-json-to-gerber](https://github.com/tscircuit/circuit-json-to-gerber/blob/main/.github/CODEOWNERS) | [seveibar](https://github.com/seveibar), [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev)
| [tscircuit.com](https://github.com/tscircuit/tscircuit.com/blob/main/.github/CODEOWNERS) | [seveibar](https://github.com/seveibar), [imrishabh18](https://github.com/imrishabh18)
| [issue-roulette](https://github.com/tscircuit/issue-roulette/blob/main/.github/CODEOWNERS) | [Anshgrover23](https://github.com/Anshgrover23)
| [tscircuit-autorouter](https://github.com/tscircuit/tscircuit-autorouter/blob/main/.github/CODEOWNERS) | [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev), [0hmX](https://github.com/0hmX), [seveibar](https://github.com/seveibar)
| [schematic-corpus](https://github.com/tscircuit/schematic-corpus/blob/main/.github/CODEOWNERS) | [Abse2001](https://github.com/Abse2001)
| [copper-pour-solver](https://github.com/tscircuit/copper-pour-solver/blob/main/.github/CODEOWNERS) | [seveibar](https://github.com/seveibar), [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev)
| [common](https://github.com/tscircuit/common/blob/main/.github/CODEOWNERS) | [seveibar](https://github.com/seveibar), [Abse2001](https://github.com/Abse2001)
| [circuit-json-to-kicad](https://github.com/tscircuit/circuit-json-to-kicad/blob/main/.github/CODEOWNERS) | [mustafamulla29](https://github.com/mustafamulla29), [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev)
| [circuit-to-canvas](https://github.com/tscircuit/circuit-to-canvas/blob/main/.github/CODEOWNERS) | [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev), [Abse2001](https://github.com/Abse2001), [techmannih](https://github.com/techmannih)
| [circuit-json-to-lbrn](https://github.com/tscircuit/circuit-json-to-lbrn/blob/main/.github/CODEOWNERS) | [AnasSarkiz](https://github.com/AnasSarkiz)
| [pcbburn.com](https://github.com/tscircuit/pcbburn.com/blob/main/.github/CODEOWNERS) | [AnasSarkiz](https://github.com/AnasSarkiz)
| [high-density-repair03](https://github.com/tscircuit/high-density-repair03/blob/main/.github/CODEOWNERS) | [Abse2001](https://github.com/Abse2001)
| [fabrication-operator-ui](https://github.com/tscircuit/fabrication-operator-ui/blob/main/.github/CODEOWNERS) | [AnasSarkiz](https://github.com/AnasSarkiz)
| [layerweaver](https://github.com/tscircuit/layerweaver/blob/main/.github/CODEOWNERS) | [0hmx](https://github.com/0hmx)
| [compute-differential-pair-phase-skew](https://github.com/tscircuit/compute-differential-pair-phase-skew/blob/main/.github/CODEOWNERS) | [0hmX](https://github.com/0hmX)
| [pcb-stackup-viewer](https://github.com/tscircuit/pcb-stackup-viewer/blob/main/.github/CODEOWNERS) | [rushabhcodes](https://github.com/rushabhcodes)

## Repositories by Owner

| User | Repo |
|------|------|
| [seveibar](https://github.com/seveibar) | [builder](https://github.com/tscircuit/builder/blob/main/.github/CODEOWNERS) |
|  | [pcb-viewer](https://github.com/tscircuit/pcb-viewer/blob/main/.github/CODEOWNERS) |
|  | [footprints-old](https://github.com/tscircuit/footprints-old/blob/main/.github/CODEOWNERS) |
|  | [footprinter](https://github.com/tscircuit/footprinter/blob/main/.github/CODEOWNERS) |
|  | [winterspec](https://github.com/tscircuit/winterspec/blob/main/.github/CODEOWNERS) |
|  | [jscad-electronics](https://github.com/tscircuit/jscad-electronics/blob/main/.github/CODEOWNERS) |
|  | [schematic-symbols](https://github.com/tscircuit/schematic-symbols/blob/main/.github/CODEOWNERS) |
|  | [circuit-json-to-gerber](https://github.com/tscircuit/circuit-json-to-gerber/blob/main/.github/CODEOWNERS) |
|  | [tscircuit.com](https://github.com/tscircuit/tscircuit.com/blob/main/.github/CODEOWNERS) |
|  | [tscircuit-autorouter](https://github.com/tscircuit/tscircuit-autorouter/blob/main/.github/CODEOWNERS) |
|  | [copper-pour-solver](https://github.com/tscircuit/copper-pour-solver/blob/main/.github/CODEOWNERS) |
|  | [common](https://github.com/tscircuit/common/blob/main/.github/CODEOWNERS) |
| [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev) | [pcb-viewer](https://github.com/tscircuit/pcb-viewer/blob/main/.github/CODEOWNERS) |
|  | [3d-viewer](https://github.com/tscircuit/3d-viewer/blob/main/.github/CODEOWNERS) |
|  | [winterspec](https://github.com/tscircuit/winterspec/blob/main/.github/CODEOWNERS) |
|  | [jscad-electronics](https://github.com/tscircuit/jscad-electronics/blob/main/.github/CODEOWNERS) |
|  | [circuit-json-to-gerber](https://github.com/tscircuit/circuit-json-to-gerber/blob/main/.github/CODEOWNERS) |
|  | [tscircuit-autorouter](https://github.com/tscircuit/tscircuit-autorouter/blob/main/.github/CODEOWNERS) |
|  | [copper-pour-solver](https://github.com/tscircuit/copper-pour-solver/blob/main/.github/CODEOWNERS) |
|  | [circuit-json-to-kicad](https://github.com/tscircuit/circuit-json-to-kicad/blob/main/.github/CODEOWNERS) |
|  | [circuit-to-canvas](https://github.com/tscircuit/circuit-to-canvas/blob/main/.github/CODEOWNERS) |
| [Abse2001](https://github.com/Abse2001) | [pcb-viewer](https://github.com/tscircuit/pcb-viewer/blob/main/.github/CODEOWNERS) |
|  | [3d-viewer](https://github.com/tscircuit/3d-viewer/blob/main/.github/CODEOWNERS) |
|  | [schematic-corpus](https://github.com/tscircuit/schematic-corpus/blob/main/.github/CODEOWNERS) |
|  | [common](https://github.com/tscircuit/common/blob/main/.github/CODEOWNERS) |
|  | [circuit-to-canvas](https://github.com/tscircuit/circuit-to-canvas/blob/main/.github/CODEOWNERS) |
|  | [high-density-repair03](https://github.com/tscircuit/high-density-repair03/blob/main/.github/CODEOWNERS) |
| [techmannih](https://github.com/techmannih) | [footprinter](https://github.com/tscircuit/footprinter/blob/main/.github/CODEOWNERS) |
|  | [jscad-electronics](https://github.com/tscircuit/jscad-electronics/blob/main/.github/CODEOWNERS) |
|  | [schematic-symbols](https://github.com/tscircuit/schematic-symbols/blob/main/.github/CODEOWNERS) |
|  | [circuit-to-canvas](https://github.com/tscircuit/circuit-to-canvas/blob/main/.github/CODEOWNERS) |
| [anas-sarkez](https://github.com/anas-sarkez) | [jscad-electronics](https://github.com/tscircuit/jscad-electronics/blob/main/.github/CODEOWNERS) |
| [imrishabh18](https://github.com/imrishabh18) | [circuit-to-svg](https://github.com/tscircuit/circuit-to-svg/blob/main/.github/CODEOWNERS) |
|  | [schematic-symbols](https://github.com/tscircuit/schematic-symbols/blob/main/.github/CODEOWNERS) |
|  | [tscircuit.com](https://github.com/tscircuit/tscircuit.com/blob/main/.github/CODEOWNERS) |
| [Anshgrover23](https://github.com/Anshgrover23) | [issue-roulette](https://github.com/tscircuit/issue-roulette/blob/main/.github/CODEOWNERS) |
| [0hmX](https://github.com/0hmX) | [tscircuit-autorouter](https://github.com/tscircuit/tscircuit-autorouter/blob/main/.github/CODEOWNERS) |
|  | [compute-differential-pair-phase-skew](https://github.com/tscircuit/compute-differential-pair-phase-skew/blob/main/.github/CODEOWNERS) |
| [mustafamulla29](https://github.com/mustafamulla29) | [circuit-json-to-kicad](https://github.com/tscircuit/circuit-json-to-kicad/blob/main/.github/CODEOWNERS) |
| [AnasSarkiz](https://github.com/AnasSarkiz) | [circuit-json-to-lbrn](https://github.com/tscircuit/circuit-json-to-lbrn/blob/main/.github/CODEOWNERS) |
|  | [pcbburn.com](https://github.com/tscircuit/pcbburn.com/blob/main/.github/CODEOWNERS) |
|  | [fabrication-operator-ui](https://github.com/tscircuit/fabrication-operator-ui/blob/main/.github/CODEOWNERS) |
| [0hmx](https://github.com/0hmx) | [layerweaver](https://github.com/tscircuit/layerweaver/blob/main/.github/CODEOWNERS) |
| [rushabhcodes](https://github.com/rushabhcodes) | [pcb-stackup-viewer](https://github.com/tscircuit/pcb-stackup-viewer/blob/main/.github/CODEOWNERS) |



<!-- END_CURRENT_WEEK -->


## Open Collective profile registration

Add your public Open Collective profile link in [sponsorship-profiles.json](./sponsorship-profiles.json).
See [how to add your profile](./docs/sponsorship-profiles.md).

## Development

### Prerequisites

- [Bun](https://bun.sh/) runtime
- `.env` file with required API keys:
  ```
  GITHUB_TOKEN=your_github_token
  OPENAI_API_KEY=your_openai_api_key
  DISCORD_TOKEN=your_discord_token (optional, for Discord integration)
  SLACK_BOT_TOKEN=your_slack_token (optional, for Slack integration)
  ```

### Available Scripts

#### Core Generation Scripts

- `bun run generate:weekly` - Generate current week's contribution overview
- `bun run generate:monthly` - Generate current month's contribution overview
- `bun run generate:changelog` - Generate monthly changelog from PRs

#### Analysis & Testing

- `bun run analyze-pr` - Analyze a single PR (interactive prompt)
- `bun run test:github` - Test GitHub API integration

#### Notifications & Sync

- `bun run notifications:issues` - Send notifications for new issues
- `bun run notifications:pr` - Send notifications for new PRs
- `bun run sync:discord` - Sync contributor roles with Discord

#### Data Export

- `bun run export:sponsorship` - Generate sponsorship data CSV

Payment CSV generation is disabled for November 2026 and all later payment
months by `DISABLE_PAYMENT_ARTIFACTS` in `lib/payment-artifacts.ts` while CSV
uploads are unavailable. Scheduled runs, manual workflows, and local exports
skip these months successfully before reading payment data or writing files.
October 2026 and earlier exports remain available. Set the flag to `false` to
resume generation. Existing payment files and contribution overviews are preserved.

#### Development

- `bun run dev` - Start development server for web UI
- `bun run build` - Build for production
- `bun run format` - Format code with Biome

### Usage Examples

```bash
# Generate this week's contribution overview
bun run generate:weekly

# Generate current month's overview
bun run generate:monthly

# Analyze a specific PR
bun run analyze-pr

# Test your GitHub token setup
bun run test:github
```
