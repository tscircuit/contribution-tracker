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
    "tscircuit/schematic-viewer" : 3
    "tscircuit/jlcsearch" : 1
    "tscircuit/cli" : 18
    "tscircuit/tscircuit" : 63
    "tscircuit/circuit-json" : 7
    "tscircuit/tscircuit.com" : 26
    "tscircuit/eval" : 18
    "tscircuit/runframe" : 30
    "tscircuit/svg.tscircuit.com" : 28
    "tscircuit/tscircuit-autorouter" : 11
    "tscircuit/circuit-json-to-kicad" : 5
    "tscircuit/circuit-json-schematic-placement-analysis" : 3
    "tscircuit/fanout-solver" : 6
    "tscircuit/props" : 4
    "tscircuit/signal-integrity-pipeline" : 80
    "tscircuit/emi-check" : 9
    "tscircuit/core" : 22
    "tscircuit/circuit-to-svg" : 2
    "tscircuit/docs" : 2
    "tscircuit/ibis-to-spice" : 1
    "tscircuit/tscircuit-pullrequest-deterministic-checks" : 1
    "tscircuit/motorcontrol" : 7
    "tscircuit/basic-usbc-devices" : 2
    "tscircuit/prints" : 1
    "tscircuit/bus-lanes-solver" : 15
    "tscircuit/contribution-tracker" : 1
    "tscircuit/parts-engine" : 1
    "tscircuit/datasheet-to-tscircuit" : 1
    "tscircuit/trace-simplification-solver" : 2
    "tscircuit/tscircuit-desktop" : 3
    "tscircuit/simulation-charts-viewer" : 4
    "tscircuit/circuit-json-to-gerber" : 6
    "tscircuit/handbook" : 1
    "tscircuit/manufacturing-simulation" : 2
    "tscircuit/pcb-stackup-viewer" : 3
```

## Contributor Overview

| Contributor | 🐳 Major | 🐙 Minor | 🐌 Tiny | Score | ⭐ |
|-------------|---------|---------|---------|-------|-----|
| [0hmX](#0hmX) | 0 | 19 | 80 | 56 | ⭐⭐⭐ |
| [ShiboSoftwareDev](#ShiboSoftwareDev) | 1 | 10 | 42 | 46 | ⭐⭐ |
| [MustafaMulla29](#MustafaMulla29) | 0 | 1 | 9 | 12 | ⭐⭐ |
| [seveibar](#seveibar) | 0 | 0 | 11 | 9.5 | ⭐ |
| [Abse2001](#Abse2001) | 0 | 1 | 5 | 8 | ⭐ |
| [imrishabh18](#imrishabh18) | 0 | 0 | 5 | 5 | ⭐ |
| [rushabhcodes](#rushabhcodes) | 0 | 0 | 6 | 4.5 | ⭐ |
| [mohan-bee](#mohan-bee) | 0 | 0 | 2 | 2 |  |
| [tscircuitbot](#tscircuitbot) | 0 | 0 | 0 | 0 |  |

## Staff Pass Ratio (SPR)

| Contributor | Reviewed PRs | Rejections | Approvals | SPR |
|-------------|--------------|------------|-----------|-----|
| [ShiboSoftwareDev](#ShiboSoftwareDev) | 4 | 0 | 4 | 100.0% |
| [0hmX](#0hmX) | 1 | 0 | 1 | 100.0% |

<details>
<summary>ShiboSoftwareDev SPR PRs (4)</summary>

- [#6133](https://github.com/tscircuit/core/pull/6133) Warn when courtyards do not contain datasheet references
- [#5977](https://github.com/tscircuit/cli/pull/5977) Add tsci tools power-design to download matching reference circuits
- [#4266](https://github.com/tscircuit/tscircuit-autorouter/pull/4266) Accept the port-point plan at its improvement budget with workers
- [#93](https://github.com/tscircuit/power-trace-expander/pull/93) Keep unchanged vias stable when checking expansion safety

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
| [0hmX](#0hmX) | 18 | 17 | 0 | 33 | 0 | 137 | 107 | 0 |
| [Abse2001](#Abse2001) | 2 | 1 | 0 | 6 | 0 | 8 | 7 | 0 |
| [alic3mai10ve6dec-ops](#alic3mai10ve6dec-ops) | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 0 |
| [amustapha](#amustapha) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [apoorvdarshan](#apoorvdarshan) | 0 | 0 | 0 | 0 | 0 | 8 | 0 | 0 |
| [areycruzer](#areycruzer) | 9 | 0 | 0 | 0 | 0 | 9 | 0 | 0 |
| [arqiumplatform-cmd](#arqiumplatform-cmd) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [aswadi](#aswadi) | 0 | 0 | 0 | 0 | 0 | 6 | 0 | 0 |
| [bcandanoza](#bcandanoza) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [bhatipoglu](#bhatipoglu) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [Cassian433](#Cassian433) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [ESPIDRACER5](#ESPIDRACER5) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [FranprzDev](#FranprzDev) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [GokulPandi-M](#GokulPandi-M) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [imrishabh18](#imrishabh18) | 0 | 0 | 0 | 8 | 0 | 12 | 5 | 0 |
| [Jimmyjonny1028](#Jimmyjonny1028) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [l1219377438-sys](#l1219377438-sys) | 1 | 0 | 0 | 0 | 0 | 5 | 0 | 0 |
| [Leonhard-BI1XLN](#Leonhard-BI1XLN) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [MoAccelerator](#MoAccelerator) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [mohan-bee](#mohan-bee) | 3 | 1 | 0 | 0 | 0 | 8 | 2 | 0 |
| [MustafaMulla29](#MustafaMulla29) | 6 | 4 | 0 | 2 | 0 | 17 | 10 | 0 |
| [nitina-ariveguru](#nitina-ariveguru) | 0 | 0 | 0 | 0 | 0 | 18 | 0 | 0 |
| [pjrpjr](#pjrpjr) | 0 | 0 | 0 | 0 | 0 | 9 | 0 | 0 |
| [q121724883-maker](#q121724883-maker) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [Rishet11](#Rishet11) | 27 | 0 | 0 | 0 | 0 | 27 | 0 | 0 |
| [rushabhcodes](#rushabhcodes) | 6 | 3 | 1 | 0 | 0 | 11 | 7 | 0 |
| [seveibar](#seveibar) | 0 | 0 | 0 | 18 | 1 | 17 | 11 | 0 |
| [ShiboSoftwareDev](#ShiboSoftwareDev) | 52 | 49 | 0 | 8 | 0 | 114 | 66 | 0 |
| [shintarotakechi](#shintarotakechi) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [singhaditya21](#singhaditya21) | 0 | 0 | 0 | 0 | 0 | 9 | 0 | 0 |
| [Technical-coder46](#Technical-coder46) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [tscircuitbot](#tscircuitbot) | 0 | 0 | 0 | 0 | 0 | 214 | 177 | 0 |
| [tsik2011-dev](#tsik2011-dev) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [ZiJW](#ZiJW) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [zxc5026779-svg](#zxc5026779-svg) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |

## Changes by Repository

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
| [#5977](https://github.com/tscircuit/cli/pull/5977) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Adds tsci tools power-design, which searches published reference circuits by electrical requirements (optionally filtering by chip), downloads matching Circuit JSON and TSX source with local dependencies, and prints usage and preview commands. Includes CLI-level tests for downloading a match and finding a reference through an associated chip. |
| [#5994](https://github.com/tscircuit/cli/pull/5994) | 🐙 Minor | ⭐⭐ | MustafaMulla29 | Fixes stale CLI build-cache reuse by including the entry file in the source hash and omitting the cache hash for builds generated with injected props or disabled features. Adds regression tests for entry-file collisions, missing PCB pads, and placement checks. |

<details>
<summary>🐌 Tiny Contributions (16)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6003](https://github.com/tscircuit/cli/pull/6003) | 🐌 Tiny | imrishabh18 | Adds the staff-only tsci quote refresh-component-price LCSC command, which refreshes one JLCPCB parts prices and displays tiers or JSON. The command validates its argument, uses the saved session, and reports API errors. |
| [#6024](https://github.com/tscircuit/cli/pull/6024) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2504 to 0.1.2505; no runtime implementation changes are shown. |
| [#6030](https://github.com/tscircuit/cli/pull/6030) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2505 to 0.1.2506. |
| [#6022](https://github.com/tscircuit/cli/pull/6022) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2503 to 0.1.2504; no implementation changes are included. |
| [#6021](https://github.com/tscircuit/cli/pull/6021) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2502 to 0.1.2503; no implementation changes are included. |
| [#6016](https://github.com/tscircuit/cli/pull/6016) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2501 to 0.1.2502; no runtime implementation changes are included. |
| [#6008](https://github.com/tscircuit/cli/pull/6008) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2498 to 0.1.2499; no runtime implementation changes are included. |
| [#6013](https://github.com/tscircuit/cli/pull/6013) | 🐌 Tiny | tscircuitbot | Adds the tools command to the CLI command list in the README. This is a documentation-only usage update. |
| [#6014](https://github.com/tscircuit/cli/pull/6014) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2500 to 0.1.2501; no implementation changes are included. |
| [#6011](https://github.com/tscircuit/cli/pull/6011) | 🐌 Tiny | tscircuitbot | Bumps the CLI package version from 0.1.2499 to 0.1.2500; no implementation changes are included. |
| [#6029](https://github.com/tscircuit/cli/pull/6029) | 🐌 Tiny | 0hmX | Updates the return-current simulation test fixture to use the renamed sourceResistance and loadResistance props, retaining the stated electrical values and existing snapshot. No production implementation changes are shown. |
| [#6027](https://github.com/tscircuit/cli/pull/6027) | 🐌 Tiny | 0hmX | Enables HTTPS IBIS model loading for JavaScript and TypeScript simulation inputs while keeping saved Circuit JSON inputs restricted to project-relative assets. The CLI opts into remote loading based on the input filename and updates the pipeline and related package versions. |
| [#6006](https://github.com/tscircuit/cli/pull/6006) | 🐌 Tiny | 0hmX | Updates the signal-integrity-pipeline dependency from 0.1.12 to 0.1.27; the diff contains no implementation changes in this repository. |
| [#6005](https://github.com/tscircuit/cli/pull/6005) | 🐌 Tiny | 0hmX | Updates the tscircuit and circuit-json dependency versions and regenerates the lockfile. The test snapshot also reflects a changed KiCad generator-version format; no production implementation is changed in this PR. |
| [#6020](https://github.com/tscircuit/cli/pull/6020) | 🐌 Tiny | ShiboSoftwareDev | Updates the tscircuit development dependency pin so generated sites and the bundled dev-server fallback use the newer simulation viewer. No local implementation changes are shown. |
| [#5993](https://github.com/tscircuit/cli/pull/5993) | 🐌 Tiny | MustafaMulla29 | Adds CLI regression reproductions for stale build reuse across different entry files, disabled PCB output, and platformConfig.pcbDisabled. The PR records the incorrect current behavior; it does not include the fix. |

</details>

### [tscircuit/tscircuit](https://github.com/tscircuit/tscircuit)


<details>
<summary>🐌 Tiny Contributions (63)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6755](https://github.com/tscircuit/tscircuit/pull/6755) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3346 to 0.0.3347; no project functionality changes are shown. |
| [#6754](https://github.com/tscircuit/tscircuit/pull/6754) | 🐌 Tiny | tscircuitbot | Automated update of tscircuit dependencies; no implementation changes are shown. |
| [#6753](https://github.com/tscircuit/tscircuit/pull/6753) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3345 to 0.0.3346; no implementation changes. |
| [#6752](https://github.com/tscircuit/tscircuit/pull/6752) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2528 to 0.0.2529; no implementation changes are included. |
| [#6751](https://github.com/tscircuit/tscircuit/pull/6751) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3344 to 0.0.3345; no implementation changes. |
| [#6750](https://github.com/tscircuit/tscircuit/pull/6750) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3394 to 0.0.3395; no implementation changes are shown. |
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
| [#6686](https://github.com/tscircuit/tscircuit/pull/6686) | 🐌 Tiny | 0hmX | Updates the dependency workflow to open a pull request and enable auto-merge instead of pushing directly to protected main, restoring the automated update path after required checks pass. |

</details>

### [tscircuit/circuit-json](https://github.com/tscircuit/circuit-json)


<details>
<summary>🐌 Tiny Contributions (7)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1098](https://github.com/tscircuit/circuit-json/pull/1098) | 🐌 Tiny | tscircuitbot | Updates the circuit-json package version from 0.0.569 to 0.0.571; no implementation changes are included. |
| [#1091](https://github.com/tscircuit/circuit-json/pull/1091) | 🐌 Tiny | tscircuitbot | Updates the circuit-json package version from 0.0.567 to 0.0.568; no implementation changes are included. |
| [#1092](https://github.com/tscircuit/circuit-json/pull/1092) | 🐌 Tiny | tscircuitbot | Automated version bump from 0.0.568 to 0.0.569 in package.json; no implementation changes. |
| [#1090](https://github.com/tscircuit/circuit-json/pull/1090) | 🐌 Tiny | 0hmX | Relaxes simulation-record schemas by accepting unknown object keys and removing minimum-length constraints from strings and arrays. Updates tests to remove assertions that previously expected those inputs to be rejected. |
| [#1096](https://github.com/tscircuit/circuit-json/pull/1096) | 🐌 Tiny | 0hmX | Restores specialized return-current asset validators and exports. Field assets accept JSON or gzip; heatmap assets accept PNG or WebP, with nonempty paths, valid URLs, and matching MIME types for embedded data URLs. |
| [#1084](https://github.com/tscircuit/circuit-json/pull/1084) | 🐌 Tiny | 0hmX | Replaces simulation-specific IBIS, return-current field, and heatmap asset schemas with the shared asset schema, removing specialized path, MIME-type, and data-URL validation. Deletes the simulation-specific asset schema and updates the documentation. |
| [#1081](https://github.com/tscircuit/circuit-json/pull/1081) | 🐌 Tiny | seveibar | Adds authored-datasheet document and block schemas to Circuit JSON, including native schematic figure elements, table rows, text runs, plots, and validation constraints. Registers the new records in the any_circuit_element union and documents the format. |

</details>

### [tscircuit/tscircuit.com](https://github.com/tscircuit/tscircuit.com)


<details>
<summary>🐌 Tiny Contributions (26)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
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
<summary>🐌 Tiny Contributions (30)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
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
| [#6645](https://github.com/tscircuit/runframe/pull/6645) | 🐌 Tiny | ShiboSoftwareDev | Updates the simulation charts viewer to version 0.1.4 and adjusts integration-fixture assertions for its simplified AC-results UI. No production implementation changes are shown. |
| [#6597](https://github.com/tscircuit/runframe/pull/6597) | 🐌 Tiny | ShiboSoftwareDev | Integrates tscircuitsimulation-charts-viewer into Runframes Simulation tab, separates simulation from schematic viewing, documents the updated tab API, and adds saved-result examples and integration tests. |
| [#6627](https://github.com/tscircuit/runframe/pull/6627) | 🐌 Tiny | rushabhcodes | Adds a PCB Stackup tab to RunFrames circuit preview, integrating the stackup viewer with tab controls, board selection, layervia inspection, units, and emptyerror states. Includes multi-board examples and a focused integration test. Also updates circuit-json and circuit-to-svg versions and adds the viewer dependency. |

</details>

### [tscircuit/svg.tscircuit.com](https://github.com/tscircuit/svg.tscircuit.com)


<details>
<summary>🐌 Tiny Contributions (28)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#3083](https://github.com/tscircuit/svg.tscircuit.com/pull/3083) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3344 to 0.0.3346; no other changes are shown. |
| [#3082](https://github.com/tscircuit/svg.tscircuit.com/pull/3082) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuit package version from 0.0.3342 to 0.0.3344; no implementation changes are shown. |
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

### [tscircuit/tscircuit-autorouter](https://github.com/tscircuit/tscircuit-autorouter)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#4261](https://github.com/tscircuit/tscircuit-autorouter/pull/4261) | 🐳 Major | ⭐⭐⭐ | ShiboSoftwareDev | Adds previous-plan seeding to pipeline 9 routing, reopening affected neighboring routes when a seed no longer fits, and preserving shared vias through repair. The H616 repro verifies successful solving, seeded routes, complete net coverage, no relaxed DRC errors, and an SVG snapshot; a focused feature test also checks shared-via rejoining. |
| [#4266](https://github.com/tscircuit/tscircuit-autorouter/pull/4266) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Fixes a worker-mode routing-budget handoff in the autorouter so the H616 eight-layer routing phase completes consistently with inline solving. |
| [#4264](https://github.com/tscircuit/tscircuit-autorouter/pull/4264) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Reuses connected fixed vias when forming later branches, accounting for the existing vias drilled span and avoiding unnecessary new-via clearance requirements. Adds focused solver and clearance tests for valid attachments, exclusions, through-via layer behavior, and preserving fixed copper. |
| [#4260](https://github.com/tscircuit/tscircuit-autorouter/pull/4260) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Adds autorouter support for routing around fixed copper, replanning blocked routes, exact rerouting near immutable copper, and routing to via-in-pad terminals. The change adds focused feature tests and updates board-routing outputs; it also increases runtime substantially on several reported tests. |

<details>
<summary>🐌 Tiny Contributions (7)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#4271](https://github.com/tscircuit/tscircuit-autorouter/pull/4271) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1175 to 0.0.1176; no implementation or test changes are included. |
| [#4270](https://github.com/tscircuit/tscircuit-autorouter/pull/4270) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1174 to 0.0.1175; no implementation changes are included. |
| [#4268](https://github.com/tscircuit/tscircuit-autorouter/pull/4268) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.1173 to 0.0.1174; no runtime implementation changes. |
| [#4263](https://github.com/tscircuit/tscircuit-autorouter/pull/4263) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1172 to 0.0.1173; no implementation changes are included. |
| [#4265](https://github.com/tscircuit/tscircuit-autorouter/pull/4265) | 🐌 Tiny | ShiboSoftwareDev | Adds a focused H616 eight-layer reproduction showing that solving with four workers fails at route stitching, while the corresponding inline solve routes. It asserts the worker solves failure and error text and records an SVG snapshot; it does not change the solver implementation. |
| [#4269](https://github.com/tscircuit/tscircuit-autorouter/pull/4269) | 🐌 Tiny | ShiboSoftwareDev | Removes three expensive autorouter tests whose cases are already covered by retained tests, deletes an unused fixture, and moves the plan-reuse assertion into the retained H616 worker test. This reduces redundant test work without changing runtime behavior. |
| [#4259](https://github.com/tscircuit/tscircuit-autorouter/pull/4259) | 🐌 Tiny | ShiboSoftwareDev | Adds three H616 autorouter reproductions covering routing failure beside fixed DDR copper, iteration exhaustion without via-in-pad lands, and an excessive clock-tap detour. Includes compressed routing fixtures, behavioral assertions, and SVG snapshots; no implementation fix is included. |

</details>

### [tscircuit/circuit-json-to-kicad](https://github.com/tscircuit/circuit-json-to-kicad)


<details>
<summary>🐌 Tiny Contributions (5)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#997](https://github.com/tscircuit/circuit-json-to-kicad/pull/997) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.284 to 0.0.285; no implementation changes are included. |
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


<details>
<summary>🐌 Tiny Contributions (6)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#376](https://github.com/tscircuit/fanout-solver/pull/376) | 🐌 Tiny | tscircuitbot | Updates the package version in package.json from 0.0.93 to 0.0.104; it does not change solver implementation. |
| [#414](https://github.com/tscircuit/fanout-solver/pull/414) | 🐌 Tiny | ShiboSoftwareDev | Adds a runnable reproduction of ButterSticks native multi-terminal local-fanout failure, with a captured 54-signal, 148-terminal input and a visual snapshot. It does not change production code. |
| [#417](https://github.com/tscircuit/fanout-solver/pull/417) | 🐌 Tiny | ShiboSoftwareDev | Adds an opt-in to the local dogbone API for selecting farther boundary grid sites when adjacent escapes are blocked, while preserving the existing default behavior for ordinary two-terminal requests. |
| [#416](https://github.com/tscircuit/fanout-solver/pull/416) | 🐌 Tiny | ShiboSoftwareDev | Adds a focused reproduction for ButterStick U12 clock-pad grid exhaustion when farther-grid fallback is enabled. It exercises the captured routing case and records the outcome without changing production code; the PR says the fix is in 417. |
| [#415](https://github.com/tscircuit/fanout-solver/pull/415) | 🐌 Tiny | ShiboSoftwareDev | Expands local dogbone routing to support branched signals by allocating escapes for every terminal, with legal non-adjacent boundary sites as a fallback and direction-based site preferences. Two-terminal allocation retains its existing policy. |
| [#419](https://github.com/tscircuit/fanout-solver/pull/419) | 🐌 Tiny | ShiboSoftwareDev | Adds only a comment to the release workflow; it does not change workflow behavior or published library code. |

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
<summary>🐌 Tiny Contributions (62)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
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
| [#238](https://github.com/tscircuit/signal-integrity-pipeline/pull/238) | 🐌 Tiny | ShiboSoftwareDev | Refactors oblique-coupling helpers into separate simulation modules. The PR says routeOblique retains the same collection, allocation, and emission order; no behavior change is claimed. |
| [#237](https://github.com/tscircuit/signal-integrity-pipeline/pull/237) | 🐌 Tiny | ShiboSoftwareDev | Restores the missing type-only NearestRouteNode import in route-oblique.ts, resolving a TypeScript compile error without changing coupling logic. |
| [#233](https://github.com/tscircuit/signal-integrity-pipeline/pull/233) | 🐌 Tiny | ShiboSoftwareDev | Adds a focused, expected-failing reproduction for excessive oblique capacitance on a length-tuned differential pair. The test builds a reproducible meander fixture and checks both per-wire overcharging and total PN coupling against a fully parallel bound; it does not change production code. |

</details>

### [tscircuit/emi-check](https://github.com/tscircuit/emi-check)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#2](https://github.com/tscircuit/emi-check/pull/2) | 🐙 Minor | ⭐⭐ | 0hmX | Adds a TypeScript library and Bun CLI that analyze routed circuit boards for modeled radiated-EMI risks, rank clock nets, and generate JSON and SVG reports. The analysis includes layout findings, harmonic-field estimates, standards comparisons, and optional exploratory checks. |

<details>
<summary>🐌 Tiny Contributions (8)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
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
<summary>🐌 Tiny Contributions (19)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6191](https://github.com/tscircuit/core/pull/6191) | 🐌 Tiny | 0hmX | Updates signal-integrity numeric time handling to treat values as milliseconds, matching the updated props parsing convention. The test input is adjusted from seconds to milliseconds; no dependency bump is included in the diff. |
| [#6198](https://github.com/tscircuit/core/pull/6198) | 🐌 Tiny | 0hmX | Updates the circuit-json dependency from 0.0.567 to 0.0.570; no implementation changes are included. |
| [#6192](https://github.com/tscircuit/core/pull/6192) | 🐌 Tiny | 0hmX | Updates the return-current excitation integration to use the renamed sourceResistance and loadResistance props, including the runtime mapping, fixture, and documentation, and bumps tscircuitprops to 0.0.754. |
| [#6188](https://github.com/tscircuit/core/pull/6188) | 🐌 Tiny | 0hmX | Changes IBIS model asset construction to pass hosted URLs through as both the URL and project-relative path, while retaining the existing normalization of local paths. Removes the prior schema validation and the test asserting rejection. The PR notes that hosted URLs still fail Circuit JSON validation until a dependent release is adopted. |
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
| [#6147](https://github.com/tscircuit/core/pull/6147) | 🐌 Tiny | MustafaMulla29 | Fixes schematic trace cleanup so pins with their own netlabels no longer leave disconnected trace stubs that appear as a slanted wire. Adds a focused regression assertion and updates the schematic snapshot. |
| [#6146](https://github.com/tscircuit/core/pull/6146) | 🐌 Tiny | MustafaMulla29 | Adds a focused reproduction for a schematic-trace bug: two pins on the same net, each with its own pin-mounted label, leave two disconnected trace stubs that render as a slanted wire. No runtime fix is included. |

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

### [tscircuit/ibis-to-spice](https://github.com/tscircuit/ibis-to-spice)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#21](https://github.com/tscircuit/ibis-to-spice/pull/21) | 🐌 Tiny | 0hmX | Allows a new switching edge to begin during a verified idle prefix of the previous edges settling tail, while preserving measured timing and rejecting active overlap. Adds overlap metadata and a focused regression test. |

</details>

### [tscircuit/tscircuit-pullrequest-deterministic-checks](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#22](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/22) | 🐌 Tiny | 0hmX | Adds a file-wide one-top-level-function error for changed source files and an advisory warning for consecutive direct equality assertions using the same function with different literal inputs. Documents both checks and adds focused tests for detection and exclusions. |

</details>

### [tscircuit/motorcontrol](https://github.com/tscircuit/motorcontrol)


<details>
<summary>🐌 Tiny Contributions (7)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#80](https://github.com/tscircuit/motorcontrol/pull/80) | 🐌 Tiny | seveibar | Adds two downloadable and previewable NEMA17 covers with 2 mm roofs, preserving the existing 0.54 mm STL URLs and checksums. Updates the catalog and asset page to identify roof thicknesses, and extends mesh checks to cover all four roof and rib thickness combinations. |
| [#77](https://github.com/tscircuit/motorcontrol/pull/77) | 🐌 Tiny | seveibar | Adds two downloadable and previewable NEMA17 thin-roof cover models, catalog metadata, and an Assets-page section. The covers are described as PCB-matched, with a plain variant and a rib-reinforced variant; physical fit is unverified. |
| [#79](https://github.com/tscircuit/motorcontrol/pull/79) | 🐌 Tiny | seveibar | Adds a setup-video link to the disconnected-motor screen and an Instructions link to the shared header, with responsive header adjustments and a locally stored thumbnail. |
| [#78](https://github.com/tscircuit/motorcontrol/pull/78) | 🐌 Tiny | seveibar | Expands the motor-control dashboard with per-motor keyboard schemes and custom-key persistence, ramp and microstepping menus, coil-current charts, and a board-reported status light. Also updates the simulators motor telemetry and validation behavior. |
| [#75](https://github.com/tscircuit/motorcontrol/pull/75) | 🐌 Tiny | seveibar | Replaces the motorcontrol home page with a Motors app for connecting and controlling motors, adds a Firmware page, and retains legacy pages under navigation. Includes device-layer behavior for power requests, motor modes, simulated motors, and firmware updates, plus desktop serial-bridge changes. |
| [#72](https://github.com/tscircuit/motorcontrol/pull/72) | 🐌 Tiny | seveibar | Updates the NEMA17 enclosure cover to add chamfered lead-ins to its four M3 mounting pockets, rebuilds the STEPSTL assets, and updates the asset catalog and documentation. |
| [#41](https://github.com/tscircuit/motorcontrol/pull/41) | 🐌 Tiny | seveibar | Adds a DRV8825-PD firmware target with INA226 voltage sensing, POWER_GOOD qualification, fault alarms, and live telemetry; updates dashboard displays and ships the firmware image. Adds idle-holding capability support for this target and tests for sensing, power-loss protection, alarms, and UI reporting. |

</details>

### [tscircuit/basic-usbc-devices](https://github.com/tscircuit/basic-usbc-devices)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#19](https://github.com/tscircuit/basic-usbc-devices/pull/19) | 🐌 Tiny | seveibar | Adds a standalone USB-C-controlled 24 V DC, 1 A SPDT relay board, with firmware, build integration, manufacturing outputs, and documentation. The existing panel is unchanged. |
| [#17](https://github.com/tscircuit/basic-usbc-devices/pull/17) | 🐌 Tiny | rushabhcodes | Adds a compact RP2040 USB-C e-paper controller board and a route-angle cleanup phase with focused tests. The board includes its circuit definition, supplier footprints, generated PCB and schematic outputs, and documentation. |

</details>

### [tscircuit/prints](https://github.com/tscircuit/prints)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1](https://github.com/tscircuit/prints/pull/1) | 🐌 Tiny | seveibar | Adds a printable ZA-048 antenna stand design, downloadable print files, assembly documentation, and interactive assembly and TSX viewers. |

</details>

### [tscircuit/bus-lanes-solver](https://github.com/tscircuit/bus-lanes-solver)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#331](https://github.com/tscircuit/bus-lanes-solver/pull/331) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Fixes coupled-pair routing so emitted wire points contain only coordinates and the selected layer, rather than inheriting terminal layer domains. This prevents the fixed-layer validator from rejecting valid routed copper. |
| [#327](https://github.com/tscircuit/bus-lanes-solver/pull/327) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Fixes surface-router congestion indexing by using rounded-up projected grid dimensions, preventing penalties from shifting between cells or omitting the final row or column. A focused test now confirms equivalent projected grids produce the same route. |

<details>
<summary>🐌 Tiny Contributions (13)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#342](https://github.com/tscircuit/bus-lanes-solver/pull/342) | 🐌 Tiny | ShiboSoftwareDev | Optimizes differential-pair escape search by stopping after a failed end and uses a cheaper conservative bound in the copper index. The reported routing results are mixed by sample, with validation outcomes retained; the change is in bus-lanes-solver, not tscircuitcore. |
| [#338](https://github.com/tscircuit/bus-lanes-solver/pull/338) | 🐌 Tiny | ShiboSoftwareDev | Enables bounded package handoffs by default when a differential pair declares maxUncoupledLength, while preserving an explicit false override. Adds a captured H616 negotiation test that verifies the pair routes and its exterior spacing report matches the declared constraint; updates three completed-route SVG snapshots. |
| [#340](https://github.com/tscircuit/bus-lanes-solver/pull/340) | 🐌 Tiny | ShiboSoftwareDev | Removes the skew-reference condition that prevented ordinary range-constrained buses from receiving grid-jog cleanup, while preserving the self-clearance deferral. The PR reports faster OrangeCrab rendering and improved H616 connectivity; the change is limited to an existing solver condition. |
| [#339](https://github.com/tscircuit/bus-lanes-solver/pull/339) | 🐌 Tiny | ShiboSoftwareDev | Changes bus-lane routing so matched buses can use a shared permitted carrier and coupled reference, with carrier search also used to shorten bus outliers. The PR reports successful iCEPi routing and preserved results across existing cases. |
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

### [tscircuit/tscircuit-desktop](https://github.com/tscircuit/tscircuit-desktop)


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

### [tscircuit/circuit-json-to-gerber](https://github.com/tscircuit/circuit-json-to-gerber)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#317](https://github.com/tscircuit/circuit-json-to-gerber/pull/317) | 🐙 Minor | ⭐⭐ | Abse2001 | Fixes overlapping PCB cutouts being emitted as intersecting Gerber Edge.Cuts loops by merging overlapping cutout groups and emitting their union. Adds a two-board tab-routed panel regression case. |

<details>
<summary>🐌 Tiny Contributions (5)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#319](https://github.com/tscircuit/circuit-json-to-gerber/pull/319) | 🐌 Tiny | mohan-bee | Adds a focused test-only reproduction showing a 2  2 mm square mounting hole exported as a round drill hit. The exporter is unchanged. |
| [#320](https://github.com/tscircuit/circuit-json-to-gerber/pull/320) | 🐌 Tiny | mohan-bee | Rectangular and square PCB holes are now emitted as Edge.Cuts geometry instead of circular Excellon drill hits, preserving their intended shape in manufacturing exports. |
| [#318](https://github.com/tscircuit/circuit-json-to-gerber/pull/318) | 🐌 Tiny | Abse2001 | Merges overlapping standalone cutouts before Gerber Edge.Cuts emission, producing unioned loops instead of intersecting loops. This is a focused runtime geometry fix, not a change to tscircuitcore. |
| [#315](https://github.com/tscircuit/circuit-json-to-gerber/pull/315) | 🐌 Tiny | rushabhcodes | Fixes Excellon slot export by writing each slots start and end coordinates in one G85 block, preserving legacy end-only builder output and keeping round drills separate. Removes manual slot drawing from snapshot helpers so previews use the native reader. |
| [#314](https://github.com/tscircuit/circuit-json-to-gerber/pull/314) | 🐌 Tiny | rushabhcodes | Adds focused expected-failing regressions showing that exported Excellon slots are read as two drill hits, plus passing round-hole controls and visual comparisons of intended slots with independently rendered exports. Production code is unchanged; the PR reproduces the issue rather than fixing it. |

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

### [tscircuit/pcb-stackup-viewer](https://github.com/tscircuit/pcb-stackup-viewer)


<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#2](https://github.com/tscircuit/pcb-stackup-viewer/pull/2) | 🐌 Tiny | rushabhcodes | Introduces an interactive React PCB stackup viewer with panzoom, layer and via inspection, unit switching, board selection, and emptyerror states. The PR says this work was superseded by PR 1, which includes the viewer and examples. |
| [#1](https://github.com/tscircuit/pcb-stackup-viewer/pull/1) | 🐌 Tiny | rushabhcodes | Introduces a React PCB stackup viewer with interactive layer and via inspection, board selection, panzoom, unit switching, and emptyerror states. Adds illustrative fixtures, automated interaction tests, documentation, and preview setup. |
| [#4](https://github.com/tscircuit/pcb-stackup-viewer/pull/4) | 🐌 Tiny | rushabhcodes | Replaces direct iteration of querySelectorAll() results with Array.from() in stackup selection helpers, avoiding a TypeScript DOM.Iterable requirement while preserving selection and focus behavior. This is a narrow compatibility fix in the viewer, not a change to tscircuitcore. |

</details>

## Changes by Contributor

### [imrishabh18](https://github.com/imrishabh18)


<details>
<summary>🐌 Tiny Contributions (5)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#333](https://github.com/tscircuit/schematic-viewer/pull/333) | 🐌 Tiny | Adds an SVG snapshot assertion to the schematic-component-details test, capturing the PCB preview and its surrounding frame when R1 is clicked. No runtime implementation changes are included. |
| [#334](https://github.com/tscircuit/schematic-viewer/pull/334) | 🐌 Tiny | Changes the PCB preview image and its surrounding frame from a light background to black so they match. This is a narrow visual fix, not a new component or footprint. |
| [#335](https://github.com/tscircuit/schematic-viewer/pull/335) | 🐌 Tiny | Changes the PCB preview and its surrounding frame from a light background to black, matching the PCB renderer. |
| [#684](https://github.com/tscircuit/jlcsearch/pull/684) | 🐌 Tiny | Adds a staff-authenticated endpoint to refresh exact-part JLCPCB price tiers, persist verified price and stock data, and return refreshed results. Also derives a unit price from quantity tiers when the supplier omits an initial price. |
| [#6003](https://github.com/tscircuit/cli/pull/6003) | 🐌 Tiny | Adds the staff-only tsci quote refresh-component-price LCSC command, which refreshes one JLCPCB parts prices and displays tiers or JSON. The command validates its argument, uses the saved session, and reports API errors. |

</details>

### [tscircuitbot](https://github.com/tscircuitbot)


<details>
<summary>🐌 Tiny Contributions (177)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6755](https://github.com/tscircuit/tscircuit/pull/6755) | 🐌 Tiny | Bumps the package version from 0.0.3346 to 0.0.3347; no project functionality changes are shown. |
| [#6754](https://github.com/tscircuit/tscircuit/pull/6754) | 🐌 Tiny | Automated update of tscircuit dependencies; no implementation changes are shown. |
| [#6753](https://github.com/tscircuit/tscircuit/pull/6753) | 🐌 Tiny | Updates the package version from 0.0.3345 to 0.0.3346; no implementation changes. |
| [#6752](https://github.com/tscircuit/tscircuit/pull/6752) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2528 to 0.0.2529; no implementation changes are included. |
| [#6751](https://github.com/tscircuit/tscircuit/pull/6751) | 🐌 Tiny | Automated package version bump from 0.0.3344 to 0.0.3345; no implementation changes. |
| [#6750](https://github.com/tscircuit/tscircuit/pull/6750) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3394 to 0.0.3395; no implementation changes are shown. |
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
| [#1098](https://github.com/tscircuit/circuit-json/pull/1098) | 🐌 Tiny | Updates the circuit-json package version from 0.0.569 to 0.0.571; no implementation changes are included. |
| [#1091](https://github.com/tscircuit/circuit-json/pull/1091) | 🐌 Tiny | Updates the circuit-json package version from 0.0.567 to 0.0.568; no implementation changes are included. |
| [#1092](https://github.com/tscircuit/circuit-json/pull/1092) | 🐌 Tiny | Automated version bump from 0.0.568 to 0.0.569 in package.json; no implementation changes. |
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
| [#6024](https://github.com/tscircuit/cli/pull/6024) | 🐌 Tiny | Updates the CLI package version from 0.1.2504 to 0.1.2505; no runtime implementation changes are shown. |
| [#6030](https://github.com/tscircuit/cli/pull/6030) | 🐌 Tiny | Updates the CLI package version from 0.1.2505 to 0.1.2506. |
| [#6022](https://github.com/tscircuit/cli/pull/6022) | 🐌 Tiny | Updates the CLI package version from 0.1.2503 to 0.1.2504; no implementation changes are included. |
| [#6021](https://github.com/tscircuit/cli/pull/6021) | 🐌 Tiny | Updates the CLI package version from 0.1.2502 to 0.1.2503; no implementation changes are included. |
| [#6016](https://github.com/tscircuit/cli/pull/6016) | 🐌 Tiny | Updates the CLI package version from 0.1.2501 to 0.1.2502; no runtime implementation changes are included. |
| [#6008](https://github.com/tscircuit/cli/pull/6008) | 🐌 Tiny | Updates the CLI package version from 0.1.2498 to 0.1.2499; no runtime implementation changes are included. |
| [#6013](https://github.com/tscircuit/cli/pull/6013) | 🐌 Tiny | Adds the tools command to the CLI command list in the README. This is a documentation-only usage update. |
| [#6014](https://github.com/tscircuit/cli/pull/6014) | 🐌 Tiny | Updates the CLI package version from 0.1.2500 to 0.1.2501; no implementation changes are included. |
| [#6011](https://github.com/tscircuit/cli/pull/6011) | 🐌 Tiny | Bumps the CLI package version from 0.1.2499 to 0.1.2500; no implementation changes are included. |
| [#3083](https://github.com/tscircuit/svg.tscircuit.com/pull/3083) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3344 to 0.0.3346; no other changes are shown. |
| [#3082](https://github.com/tscircuit/svg.tscircuit.com/pull/3082) | 🐌 Tiny | Updates the pinned tscircuit package version from 0.0.3342 to 0.0.3344; no implementation changes are shown. |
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
| [#4271](https://github.com/tscircuit/tscircuit-autorouter/pull/4271) | 🐌 Tiny | Updates the package version from 0.0.1175 to 0.0.1176; no implementation or test changes are included. |
| [#4270](https://github.com/tscircuit/tscircuit-autorouter/pull/4270) | 🐌 Tiny | Updates the package version from 0.0.1174 to 0.0.1175; no implementation changes are included. |
| [#4268](https://github.com/tscircuit/tscircuit-autorouter/pull/4268) | 🐌 Tiny | Automated package version bump from 0.0.1173 to 0.0.1174; no runtime implementation changes. |
| [#4263](https://github.com/tscircuit/tscircuit-autorouter/pull/4263) | 🐌 Tiny | Updates the package version from 0.0.1172 to 0.0.1173; no implementation changes are included. |
| [#997](https://github.com/tscircuit/circuit-json-to-kicad/pull/997) | 🐌 Tiny | Bumps the package version from 0.0.284 to 0.0.285; no implementation changes are included. |
| [#503](https://github.com/tscircuit/circuit-json-schematic-placement-analysis/pull/503) | 🐌 Tiny | Automated package version bump from 0.0.100 to 0.0.105; no implementation changes. |
| [#376](https://github.com/tscircuit/fanout-solver/pull/376) | 🐌 Tiny | Updates the package version in package.json from 0.0.93 to 0.0.104; it does not change solver implementation. |

</details>

### [0hmX](https://github.com/0hmX)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#1122](https://github.com/tscircuit/props/pull/1122) | 🐙 Minor | ⭐⭐ | Changes signal-integrity time props to parse plain numeric and unit-string values using circuit-jsons millisecond parser, replacing the custom seconds-based parser. Updates API documentation and the eye-diagram test expectation to reflect millisecond output. |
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
<summary>🐌 Tiny Contributions (86)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6686](https://github.com/tscircuit/tscircuit/pull/6686) | 🐌 Tiny | Updates the dependency workflow to open a pull request and enable auto-merge instead of pushing directly to protected main, restoring the automated update path after required checks pass. |
| [#1090](https://github.com/tscircuit/circuit-json/pull/1090) | 🐌 Tiny | Relaxes simulation-record schemas by accepting unknown object keys and removing minimum-length constraints from strings and arrays. Updates tests to remove assertions that previously expected those inputs to be rejected. |
| [#1096](https://github.com/tscircuit/circuit-json/pull/1096) | 🐌 Tiny | Restores specialized return-current asset validators and exports. Field assets accept JSON or gzip; heatmap assets accept PNG or WebP, with nonempty paths, valid URLs, and matching MIME types for embedded data URLs. |
| [#1084](https://github.com/tscircuit/circuit-json/pull/1084) | 🐌 Tiny | Replaces simulation-specific IBIS, return-current field, and heatmap asset schemas with the shared asset schema, removing specialized path, MIME-type, and data-URL validation. Deletes the simulation-specific asset schema and updates the documentation. |
| [#1120](https://github.com/tscircuit/props/pull/1120) | 🐌 Tiny | Relaxes IBIS and simulation prop schemas by allowing unknown keys and removing minimum-length constraints, including the PRBS seed lower bound. Updates generated prop documentation and removes tests that asserted the old rejection behavior. |
| [#1123](https://github.com/tscircuit/props/pull/1123) | 🐌 Tiny | Renames the return-current excitation properties from sourceImpedanceloadImpedance to sourceResistanceloadResistance across the props schema, types, documentation, and tests, matching their real-ohm semantics. |
| [#1121](https://github.com/tscircuit/props/pull/1121) | 🐌 Tiny | Replaces the return-current excitations custom current and resistance parsers with the corresponding circuit-json parsers, and removes tests that exercised only the custom parser. This changes runtime validation and parsing behavior in the props package; it does not change tscircuitcore. |
| [#6191](https://github.com/tscircuit/core/pull/6191) | 🐌 Tiny | Updates signal-integrity numeric time handling to treat values as milliseconds, matching the updated props parsing convention. The test input is adjusted from seconds to milliseconds; no dependency bump is included in the diff. |
| [#6198](https://github.com/tscircuit/core/pull/6198) | 🐌 Tiny | Updates the circuit-json dependency from 0.0.567 to 0.0.570; no implementation changes are included. |
| [#6192](https://github.com/tscircuit/core/pull/6192) | 🐌 Tiny | Updates the return-current excitation integration to use the renamed sourceResistance and loadResistance props, including the runtime mapping, fixture, and documentation, and bumps tscircuitprops to 0.0.754. |
| [#6188](https://github.com/tscircuit/core/pull/6188) | 🐌 Tiny | Changes IBIS model asset construction to pass hosted URLs through as both the URL and project-relative path, while retaining the existing normalization of local paths. Removes the prior schema validation and the test asserting rejection. The PR notes that hosted URLs still fail Circuit JSON validation until a dependent release is adopted. |
| [#1044](https://github.com/tscircuit/circuit-to-svg/pull/1044) | 🐌 Tiny | Updates return-current heatmap validation to use the current heatmap schema, avoiding an import-time failure with newer circuit-json versions. Validates PNGWebP type and asset fields before resolving external assets; adds external-asset rendering and rejection tests. |
| [#6029](https://github.com/tscircuit/cli/pull/6029) | 🐌 Tiny | Updates the return-current simulation test fixture to use the renamed sourceResistance and loadResistance props, retaining the stated electrical values and existing snapshot. No production implementation changes are shown. |
| [#6027](https://github.com/tscircuit/cli/pull/6027) | 🐌 Tiny | Enables HTTPS IBIS model loading for JavaScript and TypeScript simulation inputs while keeping saved Circuit JSON inputs restricted to project-relative assets. The CLI opts into remote loading based on the input filename and updates the pipeline and related package versions. |
| [#6006](https://github.com/tscircuit/cli/pull/6006) | 🐌 Tiny | Updates the signal-integrity-pipeline dependency from 0.1.12 to 0.1.27; the diff contains no implementation changes in this repository. |
| [#6005](https://github.com/tscircuit/cli/pull/6005) | 🐌 Tiny | Updates the tscircuit and circuit-json dependency versions and regenerates the lockfile. The test snapshot also reflects a changed KiCad generator-version format; no production implementation is changed in this PR. |
| [#1077](https://github.com/tscircuit/docs/pull/1077) | 🐌 Tiny | Updates both return-current documentation examples and the property table to use sourceResistance and loadResistance instead of the renamed impedance properties. This is a documentation-only change. |
| [#21](https://github.com/tscircuit/ibis-to-spice/pull/21) | 🐌 Tiny | Allows a new switching edge to begin during a verified idle prefix of the previous edges settling tail, while preserving measured timing and rejecting active overlap. Adds overlap metadata and a focused regression test. |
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
| [#22](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/22) | 🐌 Tiny | Adds a file-wide one-top-level-function error for changed source files and an advisory warning for consecutive direct equality assertions using the same function with different literal inputs. Documents both checks and adds focused tests for detection and exclusions. |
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
<summary>🐌 Tiny Contributions (11)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#1081](https://github.com/tscircuit/circuit-json/pull/1081) | 🐌 Tiny | Adds authored-datasheet document and block schemas to Circuit JSON, including native schematic figure elements, table rows, text runs, plots, and validation constraints. Registers the new records in the any_circuit_element union and documents the format. |
| [#1040](https://github.com/tscircuit/circuit-to-svg/pull/1040) | 🐌 Tiny | Updates system-diagram SVG styling with bold titles, tighter spacing and padding, and authored component fills; adds focused coverage and refreshed visual snapshots. Also adds a PR package-preview workflow and switches to a Circuit JSON preview dependency. |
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
| [#331](https://github.com/tscircuit/bus-lanes-solver/pull/331) | 🐙 Minor | ⭐⭐ | Fixes coupled-pair routing so emitted wire points contain only coordinates and the selected layer, rather than inheriting terminal layer domains. This prevents the fixed-layer validator from rejecting valid routed copper. |
| [#327](https://github.com/tscircuit/bus-lanes-solver/pull/327) | 🐙 Minor | ⭐⭐ | Fixes surface-router congestion indexing by using rounded-up projected grid dimensions, preventing penalties from shifting between cells or omitting the final row or column. A focused test now confirms equivalent projected grids produce the same route. |
| [#234](https://github.com/tscircuit/signal-integrity-pipeline/pull/234) | 🐙 Minor | ⭐⭐ | Fixes oblique coupling over-counting by allotting each wire only its remaining faced length, after accounting for coupled sections and nearer encounters. The tuned-pair regression is enabled as a passing test, and the PCB snapshot is updated. |

<details>
<summary>🐌 Tiny Contributions (55)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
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
| [#4265](https://github.com/tscircuit/tscircuit-autorouter/pull/4265) | 🐌 Tiny | Adds a focused H616 eight-layer reproduction showing that solving with four workers fails at route stitching, while the corresponding inline solve routes. It asserts the worker solves failure and error text and records an SVG snapshot; it does not change the solver implementation. |
| [#4269](https://github.com/tscircuit/tscircuit-autorouter/pull/4269) | 🐌 Tiny | Removes three expensive autorouter tests whose cases are already covered by retained tests, deletes an unused fixture, and moves the plan-reuse assertion into the retained H616 worker test. This reduces redundant test work without changing runtime behavior. |
| [#4259](https://github.com/tscircuit/tscircuit-autorouter/pull/4259) | 🐌 Tiny | Adds three H616 autorouter reproductions covering routing failure beside fixed DDR copper, iteration exhaustion without via-in-pad lands, and an excessive clock-tap detour. Includes compressed routing fixtures, behavioral assertions, and SVG snapshots; no implementation fix is included. |
| [#98](https://github.com/tscircuit/parts-engine/pull/98) | 🐌 Tiny | Makes the existing JLC parts-engine datasheet lookup publicly accessible, allowing callers to use its configured transport, endpoint, and cache without adding a separate client or changing Circuit JSON. |
| [#51](https://github.com/tscircuit/datasheet-to-tscircuit/pull/51) | 🐌 Tiny | Updates datasheet previews to use Runframes charts-only simulation tab, keeping schematic and code in their separate pane. Also aligns browser dependencies and excludes the server-only native SVG renderer from Vites browser bundle. |
| [#414](https://github.com/tscircuit/fanout-solver/pull/414) | 🐌 Tiny | Adds a runnable reproduction of ButterSticks native multi-terminal local-fanout failure, with a captured 54-signal, 148-terminal input and a visual snapshot. It does not change production code. |
| [#417](https://github.com/tscircuit/fanout-solver/pull/417) | 🐌 Tiny | Adds an opt-in to the local dogbone API for selecting farther boundary grid sites when adjacent escapes are blocked, while preserving the existing default behavior for ordinary two-terminal requests. |
| [#416](https://github.com/tscircuit/fanout-solver/pull/416) | 🐌 Tiny | Adds a focused reproduction for ButterStick U12 clock-pad grid exhaustion when farther-grid fallback is enabled. It exercises the captured routing case and records the outcome without changing production code; the PR says the fix is in 417. |
| [#415](https://github.com/tscircuit/fanout-solver/pull/415) | 🐌 Tiny | Expands local dogbone routing to support branched signals by allocating escapes for every terminal, with legal non-adjacent boundary sites as a fallback and direction-based site preferences. Two-terminal allocation retains its existing policy. |
| [#419](https://github.com/tscircuit/fanout-solver/pull/419) | 🐌 Tiny | Adds only a comment to the release workflow; it does not change workflow behavior or published library code. |
| [#342](https://github.com/tscircuit/bus-lanes-solver/pull/342) | 🐌 Tiny | Optimizes differential-pair escape search by stopping after a failed end and uses a cheaper conservative bound in the copper index. The reported routing results are mixed by sample, with validation outcomes retained; the change is in bus-lanes-solver, not tscircuitcore. |
| [#338](https://github.com/tscircuit/bus-lanes-solver/pull/338) | 🐌 Tiny | Enables bounded package handoffs by default when a differential pair declares maxUncoupledLength, while preserving an explicit false override. Adds a captured H616 negotiation test that verifies the pair routes and its exterior spacing report matches the declared constraint; updates three completed-route SVG snapshots. |
| [#340](https://github.com/tscircuit/bus-lanes-solver/pull/340) | 🐌 Tiny | Removes the skew-reference condition that prevented ordinary range-constrained buses from receiving grid-jog cleanup, while preserving the self-clearance deferral. The PR reports faster OrangeCrab rendering and improved H616 connectivity; the change is limited to an existing solver condition. |
| [#339](https://github.com/tscircuit/bus-lanes-solver/pull/339) | 🐌 Tiny | Changes bus-lane routing so matched buses can use a shared permitted carrier and coupled reference, with carrier search also used to shorten bus outliers. The PR reports successful iCEPi routing and preserved results across existing cases. |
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

### [MustafaMulla29](https://github.com/MustafaMulla29)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#5994](https://github.com/tscircuit/cli/pull/5994) | 🐙 Minor | ⭐⭐ | Fixes stale CLI build-cache reuse by including the entry file in the source hash and omitting the cache hash for builds generated with injected props or disabled features. Adds regression tests for entry-file collisions, missing PCB pads, and placement checks. |

<details>
<summary>🐌 Tiny Contributions (9)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6147](https://github.com/tscircuit/core/pull/6147) | 🐌 Tiny | Fixes schematic trace cleanup so pins with their own netlabels no longer leave disconnected trace stubs that appear as a slanted wire. Adds a focused regression assertion and updates the schematic snapshot. |
| [#6146](https://github.com/tscircuit/core/pull/6146) | 🐌 Tiny | Adds a focused reproduction for a schematic-trace bug: two pins on the same net, each with its own pin-mounted label, leave two disconnected trace stubs that render as a slanted wire. No runtime fix is included. |
| [#5993](https://github.com/tscircuit/cli/pull/5993) | 🐌 Tiny | Adds CLI regression reproductions for stale build reuse across different entry files, disabled PCB output, and platformConfig.pcbDisabled. The PR records the incorrect current behavior; it does not include the fix. |
| [#994](https://github.com/tscircuit/circuit-json-to-kicad/pull/994) | 🐌 Tiny | Adds a focused reproduction showing that standalone schematic rectangles are omitted and text sizealignment are lost in KiCad export. It does not change the exporter. |
| [#995](https://github.com/tscircuit/circuit-json-to-kicad/pull/995) | 🐌 Tiny | Fixes KiCad schematic export so standalone rectangles and paths are emitted, and standalone graphics and text retain their colors, font sizes, and text alignment. Inline trace text keeps its prior defaults. |
| [#992](https://github.com/tscircuit/circuit-json-to-kicad/pull/992) | 🐌 Tiny | Fixes KiCad PCB export failure for boards with at least 1,000 vias by scaling the via stages iteration limit to the number of vias plus its final completion step. Updates the 1,024-via regression test to verify the exported KiCad file contains every via and renders successfully. |
| [#991](https://github.com/tscircuit/circuit-json-to-kicad/pull/991) | 🐌 Tiny | Adds a focused reproduction for KiCad PCB export failing on a board with 1,024 vias. It asserts the via count, the Max iterations reached error, and that AddViasStage is responsible; it does not change the converter or fix the failure. |
| [#501](https://github.com/tscircuit/circuit-json-schematic-placement-analysis/pull/501) | 🐌 Tiny | Corrects schematic net-label collision bounds for rail_up and rail_down symbols, reducing false positives for vertically separated labels and detecting overlapping side-by-side supply names. Updates affected analysis results and adds focused regression coverage. |
| [#500](https://github.com/tscircuit/circuit-json-schematic-placement-analysis/pull/500) | 🐌 Tiny | Adds a focused schematic-placement bug reproduction for false net-label collisions between vertically stacked supply symbols. It asserts the generated rail labels and the incorrect collisionmovement suggestion, and records the analyzed result in an SVG snapshot; it does not include a fix. |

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

<details>
<summary>🐌 Tiny Contributions (5)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#318](https://github.com/tscircuit/circuit-json-to-gerber/pull/318) | 🐌 Tiny | Merges overlapping standalone cutouts before Gerber Edge.Cuts emission, producing unioned loops instead of intersecting loops. This is a focused runtime geometry fix, not a change to tscircuitcore. |
| [#15](https://github.com/tscircuit/handbook/pull/15) | 🐌 Tiny | Updates the product-proposal worksheet in Markdown and PDF: adds a cost-breakdown section, moves alternatives to the end, and renumbers references and PDF navigation. This is useful documentationtemplate content, not a runtime change. |
| [#22](https://github.com/tscircuit/manufacturing-simulation/pull/22) | 🐌 Tiny | Adds automated multi-order packing and a redesigned mobile robotdeck to the existing manufacturing simulation, with mechanical fit parts and assembly documentation. The change affects the simulation, not tscircuitcore or an electronic circuit board. |
| [#19](https://github.com/tscircuit/manufacturing-simulation/pull/19) | 🐌 Tiny | Adds an integrated-motor manufacturing simulation line for Shopify orders, including its production workflow, packaging, equipment, scenario controls, and a dedicated page. Also changes scenario and pauseresume behavior across the existing lines, with focused automated tests. |
| [#58](https://github.com/tscircuit/tscircuit-desktop/pull/58) | 🐌 Tiny | Adds offline CircuitHub manufacturing estimates and revises the live-quote workflow, including a default quantity of five, required export classification, and saved-quote refresh by quantity. This is a substantial user-facing ordering feature, not a tscircuitcore change. |

</details>

### [rushabhcodes](https://github.com/rushabhcodes)


<details>
<summary>🐌 Tiny Contributions (7)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#315](https://github.com/tscircuit/circuit-json-to-gerber/pull/315) | 🐌 Tiny | Fixes Excellon slot export by writing each slots start and end coordinates in one G85 block, preserving legacy end-only builder output and keeping round drills separate. Removes manual slot drawing from snapshot helpers so previews use the native reader. |
| [#314](https://github.com/tscircuit/circuit-json-to-gerber/pull/314) | 🐌 Tiny | Adds focused expected-failing regressions showing that exported Excellon slots are read as two drill hits, plus passing round-hole controls and visual comparisons of intended slots with independently rendered exports. Production code is unchanged; the PR reproduces the issue rather than fixing it. |
| [#6627](https://github.com/tscircuit/runframe/pull/6627) | 🐌 Tiny | Adds a PCB Stackup tab to RunFrames circuit preview, integrating the stackup viewer with tab controls, board selection, layervia inspection, units, and emptyerror states. Includes multi-board examples and a focused integration test. Also updates circuit-json and circuit-to-svg versions and adds the viewer dependency. |
| [#17](https://github.com/tscircuit/basic-usbc-devices/pull/17) | 🐌 Tiny | Adds a compact RP2040 USB-C e-paper controller board and a route-angle cleanup phase with focused tests. The board includes its circuit definition, supplier footprints, generated PCB and schematic outputs, and documentation. |
| [#2](https://github.com/tscircuit/pcb-stackup-viewer/pull/2) | 🐌 Tiny | Introduces an interactive React PCB stackup viewer with panzoom, layer and via inspection, unit switching, board selection, and emptyerror states. The PR says this work was superseded by PR 1, which includes the viewer and examples. |
| [#1](https://github.com/tscircuit/pcb-stackup-viewer/pull/1) | 🐌 Tiny | Introduces a React PCB stackup viewer with interactive layer and via inspection, board selection, panzoom, unit switching, and emptyerror states. Adds illustrative fixtures, automated interaction tests, documentation, and preview setup. |
| [#4](https://github.com/tscircuit/pcb-stackup-viewer/pull/4) | 🐌 Tiny | Replaces direct iteration of querySelectorAll() results with Array.from() in stackup selection helpers, avoiding a TypeScript DOM.Iterable requirement while preserving selection and focus behavior. This is a narrow compatibility fix in the viewer, not a change to tscircuitcore. |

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
