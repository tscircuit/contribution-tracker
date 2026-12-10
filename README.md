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
    "tscircuit/cli" : 9
    "tscircuit/tscircuit" : 23
    "tscircuit/tscircuit.com" : 16
    "tscircuit/eval" : 14
    "tscircuit/runframe" : 17
    "tscircuit/svg.tscircuit.com" : 11
    "tscircuit/tscircuit-autorouter" : 4
    "tscircuit/circuit-json-schematic-placement-analysis" : 3
    "tscircuit/emi-check" : 6
    "tscircuit/signal-integrity-pipeline" : 22
    "tscircuit/core" : 12
    "tscircuit/bus-lanes-solver" : 6
    "tscircuit/simulation-charts-viewer" : 2
    "tscircuit/handbook" : 1
    "tscircuit/pcb-stackup-viewer" : 3
    "tscircuit/motorcontrol" : 2
```

## Contributor Overview

| Contributor | 🐳 Major | 🐙 Minor | 🐌 Tiny | Score | ⭐ |
|-------------|---------|---------|---------|-------|-----|
| [ShiboSoftwareDev](#ShiboSoftwareDev) | 1 | 5 | 15 | 28 | ⭐⭐ |
| [0hmX](#0hmX) | 0 | 1 | 27 | 16 | ⭐⭐ |
| [imrishabh18](#imrishabh18) | 0 | 0 | 5 | 5 | ⭐ |
| [MustafaMulla29](#MustafaMulla29) | 0 | 0 | 4 | 4 | ⭐ |
| [seveibar](#seveibar) | 0 | 0 | 2 | 3 |  |
| [rushabhcodes](#rushabhcodes) | 0 | 0 | 3 | 2 |  |
| [Abse2001](#Abse2001) | 0 | 0 | 1 | 1 |  |
| [tscircuitbot](#tscircuitbot) | 0 | 0 | 0 | 0 |  |

## Staff Pass Ratio (SPR)

| Contributor | Reviewed PRs | Rejections | Approvals | SPR |
|-------------|--------------|------------|-----------|-----|
| [ShiboSoftwareDev](#ShiboSoftwareDev) | 2 | 0 | 2 | 100.0% |

<details>
<summary>ShiboSoftwareDev SPR PRs (2)</summary>

- [#5977](https://github.com/tscircuit/cli/pull/5977) Add tsci tools power-design to download matching reference circuits
- [#1076](https://github.com/tscircuit/docs/pull/1076) Document Power Designer web and CLI workflows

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
| [0hmX](#0hmX) | 5 | 5 | 0 | 19 | 0 | 37 | 31 | 0 |
| [Abse2001](#Abse2001) | 0 | 0 | 0 | 0 | 0 | 2 | 1 | 0 |
| [alic3mai10ve6dec-ops](#alic3mai10ve6dec-ops) | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [amustapha](#amustapha) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [areycruzer](#areycruzer) | 4 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [arqiumplatform-cmd](#arqiumplatform-cmd) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [aswadi](#aswadi) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [bhatipoglu](#bhatipoglu) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [FranprzDev](#FranprzDev) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [GokulPandi-M](#GokulPandi-M) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [imrishabh18](#imrishabh18) | 0 | 0 | 0 | 6 | 0 | 7 | 5 | 0 |
| [Jimmyjonny1028](#Jimmyjonny1028) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [mohan-bee](#mohan-bee) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [MustafaMulla29](#MustafaMulla29) | 15 | 3 | 0 | 0 | 0 | 14 | 4 | 0 |
| [nitina-ariveguru](#nitina-ariveguru) | 0 | 0 | 0 | 0 | 0 | 17 | 0 | 0 |
| [pjrpjr](#pjrpjr) | 0 | 0 | 0 | 0 | 0 | 9 | 0 | 0 |
| [Rishet11](#Rishet11) | 14 | 0 | 0 | 0 | 0 | 14 | 0 | 0 |
| [rushabhcodes](#rushabhcodes) | 4 | 2 | 0 | 0 | 0 | 7 | 4 | 0 |
| [seveibar](#seveibar) | 0 | 0 | 0 | 5 | 0 | 7 | 3 | 0 |
| [ShiboSoftwareDev](#ShiboSoftwareDev) | 26 | 24 | 0 | 4 | 0 | 38 | 24 | 0 |
| [singhaditya21](#singhaditya21) | 0 | 0 | 0 | 0 | 0 | 7 | 0 | 0 |
| [Technical-coder46](#Technical-coder46) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [tscircuitbot](#tscircuitbot) | 0 | 0 | 0 | 0 | 0 | 98 | 85 | 0 |
| [tsik2011-dev](#tsik2011-dev) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [zxc5026779-svg](#zxc5026779-svg) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |

## Changes by Repository

### [tscircuit/schematic-viewer](https://github.com/tscircuit/schematic-viewer)


<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#335](https://github.com/tscircuit/schematic-viewer/pull/335) | 🐌 Tiny | imrishabh18 | Changes the PCB preview and its surrounding frame from a light background to black, matching the PCB renderer. |
| [#334](https://github.com/tscircuit/schematic-viewer/pull/334) | 🐌 Tiny | imrishabh18 | Changes the PCB preview image and its surrounding frame from a light background to black so they match. This is a narrow visual fix, not a new component or footprint. |
| [#333](https://github.com/tscircuit/schematic-viewer/pull/333) | 🐌 Tiny | imrishabh18 | Adds an SVG snapshot assertion to the schematic-component-details test, capturing the PCB preview and its surrounding frame when R1 is clicked. No runtime implementation changes are included. |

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

<details>
<summary>🐌 Tiny Contributions (8)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6003](https://github.com/tscircuit/cli/pull/6003) | 🐌 Tiny | imrishabh18 | Adds the staff-only tsci quote refresh-component-price LCSC command, which refreshes one JLCPCB parts prices and displays tiers or JSON. The command validates its argument, uses the saved session, and reports API errors. |
| [#6016](https://github.com/tscircuit/cli/pull/6016) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2501 to 0.1.2502; no runtime implementation changes are included. |
| [#6013](https://github.com/tscircuit/cli/pull/6013) | 🐌 Tiny | tscircuitbot | Adds the tools command to the CLI command list in the README. This is a documentation-only usage update. |
| [#6014](https://github.com/tscircuit/cli/pull/6014) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2500 to 0.1.2501; no implementation changes are included. |
| [#6011](https://github.com/tscircuit/cli/pull/6011) | 🐌 Tiny | tscircuitbot | Bumps the CLI package version from 0.1.2499 to 0.1.2500; no implementation changes are included. |
| [#6008](https://github.com/tscircuit/cli/pull/6008) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2498 to 0.1.2499; no runtime implementation changes are included. |
| [#6006](https://github.com/tscircuit/cli/pull/6006) | 🐌 Tiny | 0hmX | Updates the signal-integrity-pipeline dependency from 0.1.12 to 0.1.27; the diff contains no implementation changes in this repository. |
| [#6005](https://github.com/tscircuit/cli/pull/6005) | 🐌 Tiny | 0hmX | Updates the tscircuit and circuit-json dependency versions and regenerates the lockfile. The test snapshot also reflects a changed KiCad generator-version format; no production implementation is changed in this PR. |

</details>

### [tscircuit/tscircuit](https://github.com/tscircuit/tscircuit)


<details>
<summary>🐌 Tiny Contributions (23)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6713](https://github.com/tscircuit/tscircuit/pull/6713) | 🐌 Tiny | tscircuitbot | Bumps the package version in package.json from 0.0.3326 to 0.0.3327; no implementation changes are included. |
| [#6712](https://github.com/tscircuit/tscircuit/pull/6712) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore and tscircuitcapacity-autorouter dependency versions; no implementation changes are shown. |
| [#6711](https://github.com/tscircuit/tscircuit/pull/6711) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3325 to 0.0.3326; no implementation changes. |
| [#6710](https://github.com/tscircuit/tscircuit/pull/6710) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcli dependency from 0.1.2501 to 0.1.2502; no implementation changes are shown. |
| [#6709](https://github.com/tscircuit/tscircuit/pull/6709) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3324 to 0.0.3325; no runtime implementation changes. |
| [#6708](https://github.com/tscircuit/tscircuit/pull/6708) | 🐌 Tiny | tscircuitbot | Updates package versions for tscircuitcli, tscircuitcore, tscircuiteval, and tscircuitrunframe; no implementation changes are shown. |
| [#6704](https://github.com/tscircuit/tscircuit/pull/6704) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3323 to 0.0.3324; no implementation changes are included. |
| [#6703](https://github.com/tscircuit/tscircuit/pull/6703) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore, tscircuiteval, and tscircuitrunframe dependency versions. |
| [#6702](https://github.com/tscircuit/tscircuit/pull/6702) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3322 to 0.0.3323; no implementation or project functionality changes are shown. |
| [#6701](https://github.com/tscircuit/tscircuit/pull/6701) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcli dependency from 0.1.2499 to 0.1.2500; no implementation changes are shown. |
| [#6700](https://github.com/tscircuit/tscircuit/pull/6700) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3321 to 0.0.3322; it changes no runtime implementation. |
| [#6699](https://github.com/tscircuit/tscircuit/pull/6699) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore, tscircuiteval, and tscircuitrunframe dependency versions; no implementation changes are shown. |
| [#6697](https://github.com/tscircuit/tscircuit/pull/6697) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3320 to 0.0.3321; no implementation changes. |
| [#6696](https://github.com/tscircuit/tscircuit/pull/6696) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcli dependency from 0.1.2498 to 0.1.2499; no implementation changes are shown. |
| [#6695](https://github.com/tscircuit/tscircuit/pull/6695) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3319 to 0.0.3320; no implementation changes are included. |
| [#6694](https://github.com/tscircuit/tscircuit/pull/6694) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3381 to 0.0.3382; no implementation changes are shown. |
| [#6693](https://github.com/tscircuit/tscircuit/pull/6693) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3318 to 0.0.3319; no implementation changes. |
| [#6692](https://github.com/tscircuit/tscircuit/pull/6692) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval and tscircuitrunframe dependency versions; no implementation changes are shown. |
| [#6691](https://github.com/tscircuit/tscircuit/pull/6691) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3316 to 0.0.3318; no implementation changes are included. |
| [#6690](https://github.com/tscircuit/tscircuit/pull/6690) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2513 to 0.0.2514; no implementation changes are included. |
| [#6688](https://github.com/tscircuit/tscircuit/pull/6688) | 🐌 Tiny | tscircuitbot | Automated dependency version updates, including tscircuitcore and related packages. |
| [#6687](https://github.com/tscircuit/tscircuit/pull/6687) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3315 to 0.0.3316; no implementation changes. |
| [#6686](https://github.com/tscircuit/tscircuit/pull/6686) | 🐌 Tiny | 0hmX | Updates the dependency workflow to open a pull request and enable auto-merge instead of pushing directly to protected main, restoring the automated update path after required checks pass. |

</details>

### [tscircuit/tscircuit.com](https://github.com/tscircuit/tscircuit.com)


<details>
<summary>🐌 Tiny Contributions (16)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6217](https://github.com/tscircuit/tscircuit.com/pull/6217) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3385 to 0.0.3387; no implementation changes are included. |
| [#6216](https://github.com/tscircuit/tscircuit.com/pull/6216) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1892 to 0.0.1893; no implementation changes are shown. |
| [#6215](https://github.com/tscircuit/tscircuit.com/pull/6215) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1891 to 0.0.1892. |
| [#6214](https://github.com/tscircuit/tscircuit.com/pull/6214) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3384 to 0.0.3385; no repository implementation changes are shown. |
| [#6213](https://github.com/tscircuit/tscircuit.com/pull/6213) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1890 to 0.0.1891; no implementation changes are included. |
| [#6212](https://github.com/tscircuit/tscircuit.com/pull/6212) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3383 to 0.0.3384; no implementation changes are included. |
| [#6211](https://github.com/tscircuit/tscircuit.com/pull/6211) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1889 to 0.0.1890; no repository implementation changes are shown. |
| [#6210](https://github.com/tscircuit/tscircuit.com/pull/6210) | 🐌 Tiny | tscircuitbot | Updates the pinned versions of tscircuitrunframe and tscircuitschematic-viewer; adds no implementation changes. |
| [#6209](https://github.com/tscircuit/tscircuit.com/pull/6209) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1888 to 0.0.1889. No implementation changes are included. |
| [#6208](https://github.com/tscircuit/tscircuit.com/pull/6208) | 🐌 Tiny | tscircuitbot | Updates tscircuitrunframe from 0.0.3381 to 0.0.3382; no implementation changes are shown. |
| [#6205](https://github.com/tscircuit/tscircuit.com/pull/6205) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuitrunframe version from 0.0.3380 to 0.0.3381; no implementation changes are included. |
| [#6204](https://github.com/tscircuit/tscircuit.com/pull/6204) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3379 to 0.0.3380; no other changes are shown. |
| [#6203](https://github.com/tscircuit/tscircuit.com/pull/6203) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1887 to 0.0.1888; no implementation changes are shown. |
| [#6202](https://github.com/tscircuit/tscircuit.com/pull/6202) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3378 to 0.0.3379; no implementation changes are shown. |
| [#6201](https://github.com/tscircuit/tscircuit.com/pull/6201) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1886 to 0.0.1887; no other changes are shown. |
| [#6180](https://github.com/tscircuit/tscircuit.com/pull/6180) | 🐌 Tiny | ShiboSoftwareDev | Adds a TSX usage section to Power Designer, keeps it synchronized with the selected configuration, and updates reference links to open the selected release in Customize. It also improves loading-space stability and updates labels and reference actions. |

</details>

### [tscircuit/eval](https://github.com/tscircuit/eval)


<details>
<summary>🐌 Tiny Contributions (14)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6269](https://github.com/tscircuit/eval/pull/6269) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1893 to 0.0.1894; no implementation changes are included. |
| [#6268](https://github.com/tscircuit/eval/pull/6268) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2517 to 0.0.2518; no implementation changes are shown. |
| [#6266](https://github.com/tscircuit/eval/pull/6266) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.1892 to 0.0.1893; no runtime behavior changes. |
| [#6265](https://github.com/tscircuit/eval/pull/6265) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2516 to 0.0.2517; no repository implementation changes are shown. |
| [#6263](https://github.com/tscircuit/eval/pull/6263) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.1891 to 0.0.1892; no implementation changes. |
| [#6262](https://github.com/tscircuit/eval/pull/6262) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2515 to 0.0.2516; no implementation changes are shown. |
| [#6260](https://github.com/tscircuit/eval/pull/6260) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.1890 to 0.0.1891; no implementation changes. |
| [#6259](https://github.com/tscircuit/eval/pull/6259) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2514 to 0.0.2515; no implementation changes are shown. |
| [#6257](https://github.com/tscircuit/eval/pull/6257) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1889 to 0.0.1890; no implementation changes are included. |
| [#6256](https://github.com/tscircuit/eval/pull/6256) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore and tscircuitbus-lanes-solver package versions; no implementation or tests are changed. |
| [#6254](https://github.com/tscircuit/eval/pull/6254) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.1888 to 0.0.1889; no implementation changes. |
| [#6253](https://github.com/tscircuit/eval/pull/6253) | 🐌 Tiny | tscircuitbot | Updates several dependency versions and package references. No implementation changes are included. |
| [#6250](https://github.com/tscircuit/eval/pull/6250) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1887 to 0.0.1888; no implementation changes are shown. |
| [#6249](https://github.com/tscircuit/eval/pull/6249) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2511 to 0.0.2512; no implementation changes are shown. |

</details>

### [tscircuit/runframe](https://github.com/tscircuit/runframe)


<details>
<summary>🐌 Tiny Contributions (17)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6640](https://github.com/tscircuit/runframe/pull/6640) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3386 to 0.0.3388; no implementation changes are included. |
| [#6639](https://github.com/tscircuit/runframe/pull/6639) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1892 to 0.0.1893. |
| [#6638](https://github.com/tscircuit/runframe/pull/6638) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1891 to 0.0.1892. |
| [#6637](https://github.com/tscircuit/runframe/pull/6637) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3385 to 0.0.3386; no implementation changes are included. |
| [#6636](https://github.com/tscircuit/runframe/pull/6636) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuiteval dependency from 0.0.1890 to 0.0.1891; no implementation changes are shown. |
| [#6635](https://github.com/tscircuit/runframe/pull/6635) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3384 to 0.0.3385; no implementation changes. |
| [#6634](https://github.com/tscircuit/runframe/pull/6634) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1889 to 0.0.1890; no implementation changes are shown. |
| [#6633](https://github.com/tscircuit/runframe/pull/6633) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3383 to 0.0.3384. |
| [#6632](https://github.com/tscircuit/runframe/pull/6632) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1888 to 0.0.1889; no other changes are shown. |
| [#6631](https://github.com/tscircuit/runframe/pull/6631) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3382 to 0.0.3383; no implementation changes are included. |
| [#6630](https://github.com/tscircuit/runframe/pull/6630) | 🐌 Tiny | tscircuitbot | Updates tscircuitschematic-viewer from 2.0.113 to 2.0.114. |
| [#6628](https://github.com/tscircuit/runframe/pull/6628) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3381 to 0.0.3382; no project implementation changes. |
| [#6626](https://github.com/tscircuit/runframe/pull/6626) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3380 to 0.0.3381; no runtime implementation changes. |
| [#6625](https://github.com/tscircuit/runframe/pull/6625) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1887 to 0.0.1888. |
| [#6624](https://github.com/tscircuit/runframe/pull/6624) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3379 to 0.0.3380; no implementation changes. |
| [#6623](https://github.com/tscircuit/runframe/pull/6623) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuiteval dependency from 0.0.1886 to 0.0.1887; no implementation changes are shown. |
| [#6627](https://github.com/tscircuit/runframe/pull/6627) | 🐌 Tiny | rushabhcodes | Adds a PCB Stackup tab to RunFrames circuit preview, integrating the stackup viewer with tab controls, board selection, layervia inspection, units, and emptyerror states. Includes multi-board examples and a focused integration test. Also updates circuit-json and circuit-to-svg versions and adds the viewer dependency. |

</details>

### [tscircuit/svg.tscircuit.com](https://github.com/tscircuit/svg.tscircuit.com)


<details>
<summary>🐌 Tiny Contributions (11)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#3064](https://github.com/tscircuit/svg.tscircuit.com/pull/3064) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3325 to 0.0.3326; no implementation changes are included. |
| [#3063](https://github.com/tscircuit/svg.tscircuit.com/pull/3063) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuit package from 0.0.3324 to 0.0.3325; no repository implementation changes are included. |
| [#3062](https://github.com/tscircuit/svg.tscircuit.com/pull/3062) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3323 to 0.0.3324; no implementation changes are included. |
| [#3061](https://github.com/tscircuit/svg.tscircuit.com/pull/3061) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3322 to 0.0.3323; no implementation changes are included. |
| [#3060](https://github.com/tscircuit/svg.tscircuit.com/pull/3060) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3321 to 0.0.3322; no implementation changes are shown. |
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
| [#4260](https://github.com/tscircuit/tscircuit-autorouter/pull/4260) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Adds autorouter support for routing around fixed copper, replanning blocked routes, exact rerouting near immutable copper, and routing to via-in-pad terminals. The change adds focused feature tests and updates board-routing outputs; it also increases runtime substantially on several reported tests. |

<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#4263](https://github.com/tscircuit/tscircuit-autorouter/pull/4263) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1172 to 0.0.1173; no implementation changes are included. |
| [#4259](https://github.com/tscircuit/tscircuit-autorouter/pull/4259) | 🐌 Tiny | ShiboSoftwareDev | Adds three H616 autorouter reproductions covering routing failure beside fixed DDR copper, iteration exhaustion without via-in-pad lands, and an excessive clock-tap detour. Includes compressed routing fixtures, behavioral assertions, and SVG snapshots; no implementation fix is included. |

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

### [tscircuit/emi-check](https://github.com/tscircuit/emi-check)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#2](https://github.com/tscircuit/emi-check/pull/2) | 🐙 Minor | ⭐⭐ | 0hmX | Adds a TypeScript library and Bun CLI that analyze routed circuit boards for modeled radiated-EMI risks, rank clock nets, and generate JSON and SVG reports. The analysis includes layout findings, harmonic-field estimates, standards comparisons, and optional exploratory checks. |

<details>
<summary>🐌 Tiny Contributions (5)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6](https://github.com/tscircuit/emi-check/pull/6) | 🐌 Tiny | 0hmX | Adds stage-specific graphics to the radiated-emission pipeline solver debugger, showing analysis results and search progress over a shared board backdrop. Updates visualization snapshots and disables text labels in the SVG renderer. |
| [#5](https://github.com/tscircuit/emi-check/pull/5) | 🐌 Tiny | 0hmX | Adds an automated reproduction showing that each radiated-emission pipeline stage and the active pipeline visualization render blank output on a bridged-split board. It does not implement a fix. |
| [#4](https://github.com/tscircuit/emi-check/pull/4) | 🐌 Tiny | 0hmX | Adds an inline narrated solver walkthrough video and a README section explaining the nine pipeline stages and how to step the solver. No runtime code changes. |
| [#3](https://github.com/tscircuit/emi-check/pull/3) | 🐌 Tiny | 0hmX | Refactors EMI analysis into a staged, step-able solver pipeline while keeping analyze() as the report-producing entry point. The stated benefit is groundwork for a future solver debugger; visualizations and debugger pages are not included. |
| [#1](https://github.com/tscircuit/emi-check/pull/1) | 🐌 Tiny | 0hmX | Adds a runnable, test-backed reproduction of PCB clock and signal-integrity geometry cases, including a 25 MHz clock crossing a split ground plane. It does not implement EMI or return-path checks. |

</details>

### [tscircuit/signal-integrity-pipeline](https://github.com/tscircuit/signal-integrity-pipeline)


<details>
<summary>🐌 Tiny Contributions (22)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#232](https://github.com/tscircuit/signal-integrity-pipeline/pull/232) | 🐌 Tiny | 0hmX | Reorganizes board implementation code into focused modules, updates imports and barrels, and enables the one-export-per-file lint rule across src. The PR says function and class bodies were only moved and exports remain unchanged. |
| [#231](https://github.com/tscircuit/signal-integrity-pipeline/pull/231) | 🐌 Tiny | 0hmX | Refactors pipeline modules into smaller one-export-per-file units, updates internal imports and documentation, and relocates routed transient-stage tests without changing function bodies or public exports. |
| [#230](https://github.com/tscircuit/signal-integrity-pipeline/pull/230) | 🐌 Tiny | 0hmX | Refactors the simulation module into concern-specific files and enables the one-export-per-file lint rule, without changing function or class behavior. Updates imports and relocates focused tests. |
| [#229](https://github.com/tscircuit/signal-integrity-pipeline/pull/229) | 🐌 Tiny | 0hmX | Refactors extraction, buffers, and RLGC modules by moving existing functions and classes into one-export-per-file modules, updating imports, exports, tests, and ESLint scope. The PR describes function and class bodies as unchanged; no intended behavior change is demonstrated. |
| [#228](https://github.com/tscircuit/signal-integrity-pipeline/pull/228) | 🐌 Tiny | 0hmX | Adds and enforces a one-exported-callable-per-file lint rule in selected modules, splitting implementations into separate files while preserving module exports and moving function and class bodies unchanged. This is a maintainability and tooling change, not a runtime behavior change. |
| [#227](https://github.com/tscircuit/signal-integrity-pipeline/pull/227) | 🐌 Tiny | 0hmX | Refactors routed pipeline stages to pass shared experiment records forward, attach transient captures to experiments, and expose stage artifacts separately instead of joining stage outputs by index. Existing visual and pipeline tests are adapted to the new API. |
| [#225](https://github.com/tscircuit/signal-integrity-pipeline/pull/225) | 🐌 Tiny | 0hmX | Refactors signal-integrity pipeline data flow so netlist compilation and network assembly operate on routed experiments, with netlist and deck outputs separated from experiment timing. Updates callers and tests to the new model; no broad user-facing capability or algorithm improvement is demonstrated. |
| [#224](https://github.com/tscircuit/signal-integrity-pipeline/pull/224) | 🐌 Tiny | 0hmX | Refactors routed-experiment data flow so copper extraction and field solving consume the shared experiment and attach results in sequence. Updates copper-extraction tests to the revised inputoutput model; no board or visual change is shown. |
| [#223](https://github.com/tscircuit/signal-integrity-pipeline/pull/223) | 🐌 Tiny | 0hmX | Refactors routed-experiment planning to use shared Board and Experiment domain models. Stage 1 returns experiments with the board, and the root solver reads them in planning order while collecting the manifest separately. This is an architecturalruntime refactor, not a demonstrated algorithm or user-facing capability improvement. |
| [#212](https://github.com/tscircuit/signal-integrity-pipeline/pull/212) | 🐌 Tiny | 0hmX | Adds adaptive selection of a five-pole causal-loss model for routed transient ladders when edge bandwidth, stimulus frequency, and conductor crossover stay within qualified bounds; otherwise retains the nine-pole model. Adds focused qualification and routing tests, updates pinned deck expectations, and documents the policy. |
| [#217](https://github.com/tscircuit/signal-integrity-pipeline/pull/217) | 🐌 Tiny | 0hmX | Optimizes dielectric-loss SPICE realization by sharing one RC state per route node and relaxation pole, with signed mutual-current sources. Adds AC equivalence and common-mode tests and updates pinned routed-deck hashes. |
| [#221](https://github.com/tscircuit/signal-integrity-pipeline/pull/221) | 🐌 Tiny | 0hmX | Caches SHA-256 digests for captured IBIS source maps and reuses them during model loading and simulation-plan generation. Caller-owned mutable maps still have their bytes hashed directly. Reported timing improvements are narrow performance gains; the change does not alter simulation outputs. |
| [#216](https://github.com/tscircuit/signal-integrity-pipeline/pull/216) | 🐌 Tiny | 0hmX | Adds a stage-scoped, bounded cache so routed channel simulations can reuse exact cross-section solves when mesh resolution, geometry, and materials match. The change also releases cached resources on completion or failure and preserves construction and stepping of supplied solver subclasses. |
| [#218](https://github.com/tscircuit/signal-integrity-pipeline/pull/218) | 🐌 Tiny | 0hmX | Caches each queried vias plated outline during pad-contact extraction, avoiding repeated geometry construction and intersection work. The PR reports faster extraction while preserving simulation outputs. |
| [#215](https://github.com/tscircuit/signal-integrity-pipeline/pull/215) | 🐌 Tiny | 0hmX | Optimizes copper-pour plan-shape generation by using declared island rings when their clearances are valid, falling back to the prior grouping for misplaced or boundary-crossing clearances. Adds a regression test for misplaced rings and asserts the cropped shapes bounds, holes, and area. |
| [#214](https://github.com/tscircuit/signal-integrity-pipeline/pull/214) | 🐌 Tiny | 0hmX | Optimizes two-plane RLGC field calculations by precomputing each panels quadrature offsets, heights, and sine values for reuse across matrix interactions, and evaluating the analytic direct term only when needed. The reported DDR3 stripline solve time improves while serialized matrices and diagnostics remain unchanged. |
| [#211](https://github.com/tscircuit/signal-integrity-pipeline/pull/211) | 🐌 Tiny | 0hmX | Adds bounded concurrency for independent routed transient simulations, with shared nativeHTTP process queues, failure ordering, and cancellation of queued or running work. The PR reports measured speedups while preserving deck and capture hashes. |
| [#220](https://github.com/tscircuit/signal-integrity-pipeline/pull/220) | 🐌 Tiny | 0hmX | Optimizes oblique wire-pair screening by precomputing copper bounds and filtering disjoint or out-of-range pairs before exact closest-point calculations. Adds a focused cutoff regression test. |
| [#219](https://github.com/tscircuit/signal-integrity-pipeline/pull/219) | 🐌 Tiny | 0hmX | Adds cached per-ring bounding-box checks to skip cutout edges that cannot intersect a wire, while preserving the existing crossing calculation. The PR reports faster copper extraction and a large speedup on an 8,004-vertex cutout case. |
| [#213](https://github.com/tscircuit/signal-integrity-pipeline/pull/213) | 🐌 Tiny | 0hmX | Resolves five lint errors in test files by sorting imports and documenting why a fixtures array-index key is stable. No fixture behavior or output changes. |
| [#210](https://github.com/tscircuit/signal-integrity-pipeline/pull/210) | 🐌 Tiny | 0hmX | Parses ngspice ASCII sample fields directly into their declared vectors, avoiding whole-capture token and number arrays while preserving accepted whitespace handling. The PR reports faster parsing in benchmark runs. |
| [#209](https://github.com/tscircuit/signal-integrity-pipeline/pull/209) | 🐌 Tiny | 0hmX | Adds configurable error-bounded thinning of IBIS pullup and pulldown switching breakpoints before ngspice deck assembly, preserving edge anchors and allowing zero tolerance to retain all knots. |

</details>

### [tscircuit/core](https://github.com/tscircuit/core)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#6085](https://github.com/tscircuit/core/pull/6085) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Updates routed-trace ownership so a pin-to-net termination tap is assigned to its own source trace rather than a trunk it touches. Adds a focused test covering tap ownership and confirming that copper reaching both trunk ports remains trunk-owned. |
| [#6174](https://github.com/tscircuit/core/pull/6174) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Passes the owning boards outline to the copper-pour solver when boardEdgeMargin is explicitly set, fixing partial-pour connectivity while preserving the edge margin. |

<details>
<summary>🐌 Tiny Contributions (10)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6151](https://github.com/tscircuit/core/pull/6151) | 🐌 Tiny | ShiboSoftwareDev | Updates autorouter and bus-lanes dependencies and adds an H616 eight-layer board fixture with routing snapshots. The PR reports that the board routes successfully with the released versions; no production implementation change in this repository is shown. |
| [#5987](https://github.com/tscircuit/core/pull/5987) | 🐌 Tiny | ShiboSoftwareDev | Adds a focused autorouting reproduction for a clock-pair termination resistor routed back toward the driver instead of joining the pair near the receiver. It adds no runtime fix. |
| [#5988](https://github.com/tscircuit/core/pull/5988) | 🐌 Tiny | ShiboSoftwareDev | Adds routed-path terminal expansion for later autorouting phases: when an earlier-phase trace joins both terminals of a differential-pair path and already joins the nets retained terminal, both terminals are declared on the trace and the other terminal is offered to the nets remaining taps. Paths still requested in the current phase are unchanged. |
| [#6172](https://github.com/tscircuit/core/pull/6172) | 🐌 Tiny | ShiboSoftwareDev | Fixes polygon obstacle generation so the final partial scanline is sampled within the polygon and emitted at its actual height, preventing the router from missing the polygons edge. Adds focused obstacle-height and edge-coverage assertions and updates affected visual artifacts. |
| [#6171](https://github.com/tscircuit/core/pull/6171) | 🐌 Tiny | ShiboSoftwareDev | Adds a focused reproduction showing that routing obstacles for a polygon pad stop at 0.8000 mm although the pad extends to 0.8475 mm. It adds no runtime fix. |
| [#6173](https://github.com/tscircuit/core/pull/6173) | 🐌 Tiny | ShiboSoftwareDev | Adds a focused reproduction for a partial copper pour whose explicit board-edge margin shrinks its left edge, leaving an overlapping testpoint disconnected. The PR adds a test and PCB snapshot, but does not change the implementation. |
| [#6141](https://github.com/tscircuit/core/pull/6141) | 🐌 Tiny | ShiboSoftwareDev | Updates the Bus Lanes solver dependency from 0.0.74 to 0.0.75; no implementation changes are included in this repository diff. |
| [#6137](https://github.com/tscircuit/core/pull/6137) | 🐌 Tiny | ShiboSoftwareDev | Integrates the native DDR-routing fixes by passing bus-stage context and solver options into the existing routing solvers, and updates package pins. Adds an explicit trace-count assertion to the H3 later-phase-failure reproduction; routing algorithms remain in the upstream solvers. |
| [#6147](https://github.com/tscircuit/core/pull/6147) | 🐌 Tiny | MustafaMulla29 | Fixes schematic trace cleanup so pins with their own netlabels no longer leave disconnected trace stubs that appear as a slanted wire. Adds a focused regression assertion and updates the schematic snapshot. |
| [#6146](https://github.com/tscircuit/core/pull/6146) | 🐌 Tiny | MustafaMulla29 | Adds a focused reproduction for a schematic-trace bug: two pins on the same net, each with its own pin-mounted label, leave two disconnected trace stubs that render as a slanted wire. No runtime fix is included. |

</details>

### [tscircuit/bus-lanes-solver](https://github.com/tscircuit/bus-lanes-solver)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#327](https://github.com/tscircuit/bus-lanes-solver/pull/327) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Fixes surface-router congestion indexing by using rounded-up projected grid dimensions, preventing penalties from shifting between cells or omitting the final row or column. A focused test now confirms equivalent projected grids produce the same route. |

<details>
<summary>🐌 Tiny Contributions (5)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#329](https://github.com/tscircuit/bus-lanes-solver/pull/329) | 🐌 Tiny | ShiboSoftwareDev | Updates automatic escape-site reservation so staged requests on via-in-pad boards reserve sites, fixing the H616 first-stage routing failure. Adds focused routing, DRC, coupling, skew, and board-snapshot assertions. |
| [#328](https://github.com/tscircuit/bus-lanes-solver/pull/328) | 🐌 Tiny | ShiboSoftwareDev | Adds a focused H616 staged-bus failure reproduction for the data-byte routing request Core sends with automatic escape-site reservations. The test-only change asserts the solver remains unsolved with the reported error and records the labeled failure snapshot; it does not fix the solver. |
| [#326](https://github.com/tscircuit/bus-lanes-solver/pull/326) | 🐌 Tiny | ShiboSoftwareDev | Adds a runnable H3 surface-routing reproduction showing that equivalent congestion-grid extents produce different routes. The PR changes only the test and fixture; the routing fix is not included. |
| [#324](https://github.com/tscircuit/bus-lanes-solver/pull/324) | 🐌 Tiny | ShiboSoftwareDev | Fixes coupled-corridor tuning so a failed cheap probe does not suppress the full-budget fallback, and calculates matching ceilings from the coupling-repaired routes. Adds a focused OrangeCrab routing regression test and SVG snapshot. |
| [#323](https://github.com/tscircuit/bus-lanes-solver/pull/323) | 🐌 Tiny | ShiboSoftwareDev | Adds a runnable OrangeCrab Bus Lanes regression reproduction using a captured 49-connection input. The solver is expected to fail matching with insufficient tuning clearance; no production implementation is changed. |

</details>

### [tscircuit/simulation-charts-viewer](https://github.com/tscircuit/simulation-charts-viewer)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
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

### [tscircuit/pcb-stackup-viewer](https://github.com/tscircuit/pcb-stackup-viewer)


<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#4](https://github.com/tscircuit/pcb-stackup-viewer/pull/4) | 🐌 Tiny | rushabhcodes | Replaces direct iteration of querySelectorAll() results with Array.from() in stackup selection helpers, avoiding a TypeScript DOM.Iterable requirement while preserving selection and focus behavior. This is a narrow compatibility fix in the viewer, not a change to tscircuitcore. |
| [#1](https://github.com/tscircuit/pcb-stackup-viewer/pull/1) | 🐌 Tiny | rushabhcodes | Introduces a React PCB stackup viewer with interactive layer and via inspection, board selection, panzoom, unit switching, and emptyerror states. Adds illustrative fixtures, automated interaction tests, documentation, and preview setup. |
| [#2](https://github.com/tscircuit/pcb-stackup-viewer/pull/2) | 🐌 Tiny | rushabhcodes | Introduces an interactive React PCB stackup viewer with panzoom, layer and via inspection, unit switching, board selection, and emptyerror states. The PR says this work was superseded by PR 1, which includes the viewer and examples. |

</details>

### [tscircuit/motorcontrol](https://github.com/tscircuit/motorcontrol)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#41](https://github.com/tscircuit/motorcontrol/pull/41) | 🐌 Tiny | seveibar | Adds a DRV8825-PD firmware target with INA226 voltage sensing, POWER_GOOD qualification, fault alarms, and live telemetry; updates dashboard displays and ships the firmware image. Adds idle-holding capability support for this target and tests for sensing, power-loss protection, alarms, and UI reporting. |
| [#72](https://github.com/tscircuit/motorcontrol/pull/72) | 🐌 Tiny | seveibar | Updates the NEMA17 enclosure cover to add chamfered lead-ins to its four M3 mounting pockets, rebuilds the STEPSTL assets, and updates the asset catalog and documentation. |

</details>

## Changes by Contributor

### [imrishabh18](https://github.com/imrishabh18)


<details>
<summary>🐌 Tiny Contributions (5)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#335](https://github.com/tscircuit/schematic-viewer/pull/335) | 🐌 Tiny | Changes the PCB preview and its surrounding frame from a light background to black, matching the PCB renderer. |
| [#334](https://github.com/tscircuit/schematic-viewer/pull/334) | 🐌 Tiny | Changes the PCB preview image and its surrounding frame from a light background to black so they match. This is a narrow visual fix, not a new component or footprint. |
| [#333](https://github.com/tscircuit/schematic-viewer/pull/333) | 🐌 Tiny | Adds an SVG snapshot assertion to the schematic-component-details test, capturing the PCB preview and its surrounding frame when R1 is clicked. No runtime implementation changes are included. |
| [#684](https://github.com/tscircuit/jlcsearch/pull/684) | 🐌 Tiny | Adds a staff-authenticated endpoint to refresh exact-part JLCPCB price tiers, persist verified price and stock data, and return refreshed results. Also derives a unit price from quantity tiers when the supplier omits an initial price. |
| [#6003](https://github.com/tscircuit/cli/pull/6003) | 🐌 Tiny | Adds the staff-only tsci quote refresh-component-price LCSC command, which refreshes one JLCPCB parts prices and displays tiers or JSON. The command validates its argument, uses the saved session, and reports API errors. |

</details>

### [tscircuitbot](https://github.com/tscircuitbot)


<details>
<summary>🐌 Tiny Contributions (85)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6713](https://github.com/tscircuit/tscircuit/pull/6713) | 🐌 Tiny | Bumps the package version in package.json from 0.0.3326 to 0.0.3327; no implementation changes are included. |
| [#6712](https://github.com/tscircuit/tscircuit/pull/6712) | 🐌 Tiny | Updates the tscircuitcore and tscircuitcapacity-autorouter dependency versions; no implementation changes are shown. |
| [#6711](https://github.com/tscircuit/tscircuit/pull/6711) | 🐌 Tiny | Automated package version bump from 0.0.3325 to 0.0.3326; no implementation changes. |
| [#6710](https://github.com/tscircuit/tscircuit/pull/6710) | 🐌 Tiny | Updates the tscircuitcli dependency from 0.1.2501 to 0.1.2502; no implementation changes are shown. |
| [#6709](https://github.com/tscircuit/tscircuit/pull/6709) | 🐌 Tiny | Updates the package version from 0.0.3324 to 0.0.3325; no runtime implementation changes. |
| [#6708](https://github.com/tscircuit/tscircuit/pull/6708) | 🐌 Tiny | Updates package versions for tscircuitcli, tscircuitcore, tscircuiteval, and tscircuitrunframe; no implementation changes are shown. |
| [#6704](https://github.com/tscircuit/tscircuit/pull/6704) | 🐌 Tiny | Updates the package version from 0.0.3323 to 0.0.3324; no implementation changes are included. |
| [#6703](https://github.com/tscircuit/tscircuit/pull/6703) | 🐌 Tiny | Updates the tscircuitcore, tscircuiteval, and tscircuitrunframe dependency versions. |
| [#6702](https://github.com/tscircuit/tscircuit/pull/6702) | 🐌 Tiny | Bumps the package version from 0.0.3322 to 0.0.3323; no implementation or project functionality changes are shown. |
| [#6701](https://github.com/tscircuit/tscircuit/pull/6701) | 🐌 Tiny | Updates the tscircuitcli dependency from 0.1.2499 to 0.1.2500; no implementation changes are shown. |
| [#6700](https://github.com/tscircuit/tscircuit/pull/6700) | 🐌 Tiny | Automated package version bump from 0.0.3321 to 0.0.3322; it changes no runtime implementation. |
| [#6699](https://github.com/tscircuit/tscircuit/pull/6699) | 🐌 Tiny | Updates the tscircuitcore, tscircuiteval, and tscircuitrunframe dependency versions; no implementation changes are shown. |
| [#6697](https://github.com/tscircuit/tscircuit/pull/6697) | 🐌 Tiny | Bumps the package version from 0.0.3320 to 0.0.3321; no implementation changes. |
| [#6696](https://github.com/tscircuit/tscircuit/pull/6696) | 🐌 Tiny | Updates the tscircuitcli dependency from 0.1.2498 to 0.1.2499; no implementation changes are shown. |
| [#6695](https://github.com/tscircuit/tscircuit/pull/6695) | 🐌 Tiny | Updates the package version from 0.0.3319 to 0.0.3320; no implementation changes are included. |
| [#6694](https://github.com/tscircuit/tscircuit/pull/6694) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3381 to 0.0.3382; no implementation changes are shown. |
| [#6693](https://github.com/tscircuit/tscircuit/pull/6693) | 🐌 Tiny | Updates the package version from 0.0.3318 to 0.0.3319; no implementation changes. |
| [#6692](https://github.com/tscircuit/tscircuit/pull/6692) | 🐌 Tiny | Updates the tscircuiteval and tscircuitrunframe dependency versions; no implementation changes are shown. |
| [#6691](https://github.com/tscircuit/tscircuit/pull/6691) | 🐌 Tiny | Bumps the package version from 0.0.3316 to 0.0.3318; no implementation changes are included. |
| [#6690](https://github.com/tscircuit/tscircuit/pull/6690) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2513 to 0.0.2514; no implementation changes are included. |
| [#6688](https://github.com/tscircuit/tscircuit/pull/6688) | 🐌 Tiny | Automated dependency version updates, including tscircuitcore and related packages. |
| [#6687](https://github.com/tscircuit/tscircuit/pull/6687) | 🐌 Tiny | Bumps the package version from 0.0.3315 to 0.0.3316; no implementation changes. |
| [#6217](https://github.com/tscircuit/tscircuit.com/pull/6217) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3385 to 0.0.3387; no implementation changes are included. |
| [#6216](https://github.com/tscircuit/tscircuit.com/pull/6216) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1892 to 0.0.1893; no implementation changes are shown. |
| [#6215](https://github.com/tscircuit/tscircuit.com/pull/6215) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1891 to 0.0.1892. |
| [#6214](https://github.com/tscircuit/tscircuit.com/pull/6214) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3384 to 0.0.3385; no repository implementation changes are shown. |
| [#6213](https://github.com/tscircuit/tscircuit.com/pull/6213) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1890 to 0.0.1891; no implementation changes are included. |
| [#6212](https://github.com/tscircuit/tscircuit.com/pull/6212) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3383 to 0.0.3384; no implementation changes are included. |
| [#6211](https://github.com/tscircuit/tscircuit.com/pull/6211) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1889 to 0.0.1890; no repository implementation changes are shown. |
| [#6210](https://github.com/tscircuit/tscircuit.com/pull/6210) | 🐌 Tiny | Updates the pinned versions of tscircuitrunframe and tscircuitschematic-viewer; adds no implementation changes. |
| [#6209](https://github.com/tscircuit/tscircuit.com/pull/6209) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1888 to 0.0.1889. No implementation changes are included. |
| [#6208](https://github.com/tscircuit/tscircuit.com/pull/6208) | 🐌 Tiny | Updates tscircuitrunframe from 0.0.3381 to 0.0.3382; no implementation changes are shown. |
| [#6205](https://github.com/tscircuit/tscircuit.com/pull/6205) | 🐌 Tiny | Updates the pinned tscircuitrunframe version from 0.0.3380 to 0.0.3381; no implementation changes are included. |
| [#6204](https://github.com/tscircuit/tscircuit.com/pull/6204) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3379 to 0.0.3380; no other changes are shown. |
| [#6203](https://github.com/tscircuit/tscircuit.com/pull/6203) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1887 to 0.0.1888; no implementation changes are shown. |
| [#6202](https://github.com/tscircuit/tscircuit.com/pull/6202) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3378 to 0.0.3379; no implementation changes are shown. |
| [#6201](https://github.com/tscircuit/tscircuit.com/pull/6201) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1886 to 0.0.1887; no other changes are shown. |
| [#6269](https://github.com/tscircuit/eval/pull/6269) | 🐌 Tiny | Updates the package version from 0.0.1893 to 0.0.1894; no implementation changes are included. |
| [#6268](https://github.com/tscircuit/eval/pull/6268) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2517 to 0.0.2518; no implementation changes are shown. |
| [#6266](https://github.com/tscircuit/eval/pull/6266) | 🐌 Tiny | Automated package version bump from 0.0.1892 to 0.0.1893; no runtime behavior changes. |
| [#6265](https://github.com/tscircuit/eval/pull/6265) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2516 to 0.0.2517; no repository implementation changes are shown. |
| [#6263](https://github.com/tscircuit/eval/pull/6263) | 🐌 Tiny | Automated package version bump from 0.0.1891 to 0.0.1892; no implementation changes. |
| [#6262](https://github.com/tscircuit/eval/pull/6262) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2515 to 0.0.2516; no implementation changes are shown. |
| [#6260](https://github.com/tscircuit/eval/pull/6260) | 🐌 Tiny | Bumps the package version from 0.0.1890 to 0.0.1891; no implementation changes. |
| [#6259](https://github.com/tscircuit/eval/pull/6259) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2514 to 0.0.2515; no implementation changes are shown. |
| [#6257](https://github.com/tscircuit/eval/pull/6257) | 🐌 Tiny | Updates the package version from 0.0.1889 to 0.0.1890; no implementation changes are included. |
| [#6256](https://github.com/tscircuit/eval/pull/6256) | 🐌 Tiny | Updates the tscircuitcore and tscircuitbus-lanes-solver package versions; no implementation or tests are changed. |
| [#6254](https://github.com/tscircuit/eval/pull/6254) | 🐌 Tiny | Automated package version bump from 0.0.1888 to 0.0.1889; no implementation changes. |
| [#6253](https://github.com/tscircuit/eval/pull/6253) | 🐌 Tiny | Updates several dependency versions and package references. No implementation changes are included. |
| [#6250](https://github.com/tscircuit/eval/pull/6250) | 🐌 Tiny | Updates the package version from 0.0.1887 to 0.0.1888; no implementation changes are shown. |
| [#6249](https://github.com/tscircuit/eval/pull/6249) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2511 to 0.0.2512; no implementation changes are shown. |
| [#6640](https://github.com/tscircuit/runframe/pull/6640) | 🐌 Tiny | Updates the package version from 0.0.3386 to 0.0.3388; no implementation changes are included. |
| [#6639](https://github.com/tscircuit/runframe/pull/6639) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1892 to 0.0.1893. |
| [#6638](https://github.com/tscircuit/runframe/pull/6638) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1891 to 0.0.1892. |
| [#6637](https://github.com/tscircuit/runframe/pull/6637) | 🐌 Tiny | Updates the package version from 0.0.3385 to 0.0.3386; no implementation changes are included. |
| [#6636](https://github.com/tscircuit/runframe/pull/6636) | 🐌 Tiny | Updates the pinned tscircuiteval dependency from 0.0.1890 to 0.0.1891; no implementation changes are shown. |
| [#6635](https://github.com/tscircuit/runframe/pull/6635) | 🐌 Tiny | Updates the package version from 0.0.3384 to 0.0.3385; no implementation changes. |
| [#6634](https://github.com/tscircuit/runframe/pull/6634) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1889 to 0.0.1890; no implementation changes are shown. |
| [#6633](https://github.com/tscircuit/runframe/pull/6633) | 🐌 Tiny | Bumps the package version from 0.0.3383 to 0.0.3384. |
| [#6632](https://github.com/tscircuit/runframe/pull/6632) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1888 to 0.0.1889; no other changes are shown. |
| [#6631](https://github.com/tscircuit/runframe/pull/6631) | 🐌 Tiny | Bumps the package version from 0.0.3382 to 0.0.3383; no implementation changes are included. |
| [#6630](https://github.com/tscircuit/runframe/pull/6630) | 🐌 Tiny | Updates tscircuitschematic-viewer from 2.0.113 to 2.0.114. |
| [#6628](https://github.com/tscircuit/runframe/pull/6628) | 🐌 Tiny | Automated package version bump from 0.0.3381 to 0.0.3382; no project implementation changes. |
| [#6626](https://github.com/tscircuit/runframe/pull/6626) | 🐌 Tiny | Automated package version bump from 0.0.3380 to 0.0.3381; no runtime implementation changes. |
| [#6625](https://github.com/tscircuit/runframe/pull/6625) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1887 to 0.0.1888. |
| [#6624](https://github.com/tscircuit/runframe/pull/6624) | 🐌 Tiny | Automated package version bump from 0.0.3379 to 0.0.3380; no implementation changes. |
| [#6623](https://github.com/tscircuit/runframe/pull/6623) | 🐌 Tiny | Updates the pinned tscircuiteval dependency from 0.0.1886 to 0.0.1887; no implementation changes are shown. |
| [#6016](https://github.com/tscircuit/cli/pull/6016) | 🐌 Tiny | Updates the CLI package version from 0.1.2501 to 0.1.2502; no runtime implementation changes are included. |
| [#6013](https://github.com/tscircuit/cli/pull/6013) | 🐌 Tiny | Adds the tools command to the CLI command list in the README. This is a documentation-only usage update. |
| [#6014](https://github.com/tscircuit/cli/pull/6014) | 🐌 Tiny | Updates the CLI package version from 0.1.2500 to 0.1.2501; no implementation changes are included. |
| [#6011](https://github.com/tscircuit/cli/pull/6011) | 🐌 Tiny | Bumps the CLI package version from 0.1.2499 to 0.1.2500; no implementation changes are included. |
| [#6008](https://github.com/tscircuit/cli/pull/6008) | 🐌 Tiny | Updates the CLI package version from 0.1.2498 to 0.1.2499; no runtime implementation changes are included. |
| [#3064](https://github.com/tscircuit/svg.tscircuit.com/pull/3064) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3325 to 0.0.3326; no implementation changes are included. |
| [#3063](https://github.com/tscircuit/svg.tscircuit.com/pull/3063) | 🐌 Tiny | Updates the pinned tscircuit package from 0.0.3324 to 0.0.3325; no repository implementation changes are included. |
| [#3062](https://github.com/tscircuit/svg.tscircuit.com/pull/3062) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3323 to 0.0.3324; no implementation changes are included. |
| [#3061](https://github.com/tscircuit/svg.tscircuit.com/pull/3061) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3322 to 0.0.3323; no implementation changes are included. |
| [#3060](https://github.com/tscircuit/svg.tscircuit.com/pull/3060) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3321 to 0.0.3322; no implementation changes are shown. |
| [#3059](https://github.com/tscircuit/svg.tscircuit.com/pull/3059) | 🐌 Tiny | Updates the pinned tscircuit package from 0.0.3320 to 0.0.3321; no implementation changes are included. |
| [#3058](https://github.com/tscircuit/svg.tscircuit.com/pull/3058) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3319 to 0.0.3320; no implementation changes are included. |
| [#3057](https://github.com/tscircuit/svg.tscircuit.com/pull/3057) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3318 to 0.0.3319; no implementation changes are shown. |
| [#3056](https://github.com/tscircuit/svg.tscircuit.com/pull/3056) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3316 to 0.0.3318. |
| [#3055](https://github.com/tscircuit/svg.tscircuit.com/pull/3055) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3315 to 0.0.3316; no repository implementation changes are shown. |
| [#3053](https://github.com/tscircuit/svg.tscircuit.com/pull/3053) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3314 to 0.0.3315; no implementation changes are shown. |
| [#4263](https://github.com/tscircuit/tscircuit-autorouter/pull/4263) | 🐌 Tiny | Updates the package version from 0.0.1172 to 0.0.1173; no implementation changes are included. |
| [#503](https://github.com/tscircuit/circuit-json-schematic-placement-analysis/pull/503) | 🐌 Tiny | Automated package version bump from 0.0.100 to 0.0.105; no implementation changes. |

</details>

### [0hmX](https://github.com/0hmX)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#2](https://github.com/tscircuit/emi-check/pull/2) | 🐙 Minor | ⭐⭐ | Adds a TypeScript library and Bun CLI that analyze routed circuit boards for modeled radiated-EMI risks, rank clock nets, and generate JSON and SVG reports. The analysis includes layout findings, harmonic-field estimates, standards comparisons, and optional exploratory checks. |

<details>
<summary>🐌 Tiny Contributions (30)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6686](https://github.com/tscircuit/tscircuit/pull/6686) | 🐌 Tiny | Updates the dependency workflow to open a pull request and enable auto-merge instead of pushing directly to protected main, restoring the automated update path after required checks pass. |
| [#6006](https://github.com/tscircuit/cli/pull/6006) | 🐌 Tiny | Updates the signal-integrity-pipeline dependency from 0.1.12 to 0.1.27; the diff contains no implementation changes in this repository. |
| [#6005](https://github.com/tscircuit/cli/pull/6005) | 🐌 Tiny | Updates the tscircuit and circuit-json dependency versions and regenerates the lockfile. The test snapshot also reflects a changed KiCad generator-version format; no production implementation is changed in this PR. |
| [#232](https://github.com/tscircuit/signal-integrity-pipeline/pull/232) | 🐌 Tiny | Reorganizes board implementation code into focused modules, updates imports and barrels, and enables the one-export-per-file lint rule across src. The PR says function and class bodies were only moved and exports remain unchanged. |
| [#231](https://github.com/tscircuit/signal-integrity-pipeline/pull/231) | 🐌 Tiny | Refactors pipeline modules into smaller one-export-per-file units, updates internal imports and documentation, and relocates routed transient-stage tests without changing function bodies or public exports. |
| [#230](https://github.com/tscircuit/signal-integrity-pipeline/pull/230) | 🐌 Tiny | Refactors the simulation module into concern-specific files and enables the one-export-per-file lint rule, without changing function or class behavior. Updates imports and relocates focused tests. |
| [#229](https://github.com/tscircuit/signal-integrity-pipeline/pull/229) | 🐌 Tiny | Refactors extraction, buffers, and RLGC modules by moving existing functions and classes into one-export-per-file modules, updating imports, exports, tests, and ESLint scope. The PR describes function and class bodies as unchanged; no intended behavior change is demonstrated. |
| [#228](https://github.com/tscircuit/signal-integrity-pipeline/pull/228) | 🐌 Tiny | Adds and enforces a one-exported-callable-per-file lint rule in selected modules, splitting implementations into separate files while preserving module exports and moving function and class bodies unchanged. This is a maintainability and tooling change, not a runtime behavior change. |
| [#227](https://github.com/tscircuit/signal-integrity-pipeline/pull/227) | 🐌 Tiny | Refactors routed pipeline stages to pass shared experiment records forward, attach transient captures to experiments, and expose stage artifacts separately instead of joining stage outputs by index. Existing visual and pipeline tests are adapted to the new API. |
| [#225](https://github.com/tscircuit/signal-integrity-pipeline/pull/225) | 🐌 Tiny | Refactors signal-integrity pipeline data flow so netlist compilation and network assembly operate on routed experiments, with netlist and deck outputs separated from experiment timing. Updates callers and tests to the new model; no broad user-facing capability or algorithm improvement is demonstrated. |
| [#224](https://github.com/tscircuit/signal-integrity-pipeline/pull/224) | 🐌 Tiny | Refactors routed-experiment data flow so copper extraction and field solving consume the shared experiment and attach results in sequence. Updates copper-extraction tests to the revised inputoutput model; no board or visual change is shown. |
| [#223](https://github.com/tscircuit/signal-integrity-pipeline/pull/223) | 🐌 Tiny | Refactors routed-experiment planning to use shared Board and Experiment domain models. Stage 1 returns experiments with the board, and the root solver reads them in planning order while collecting the manifest separately. This is an architecturalruntime refactor, not a demonstrated algorithm or user-facing capability improvement. |
| [#212](https://github.com/tscircuit/signal-integrity-pipeline/pull/212) | 🐌 Tiny | Adds adaptive selection of a five-pole causal-loss model for routed transient ladders when edge bandwidth, stimulus frequency, and conductor crossover stay within qualified bounds; otherwise retains the nine-pole model. Adds focused qualification and routing tests, updates pinned deck expectations, and documents the policy. |
| [#217](https://github.com/tscircuit/signal-integrity-pipeline/pull/217) | 🐌 Tiny | Optimizes dielectric-loss SPICE realization by sharing one RC state per route node and relaxation pole, with signed mutual-current sources. Adds AC equivalence and common-mode tests and updates pinned routed-deck hashes. |
| [#221](https://github.com/tscircuit/signal-integrity-pipeline/pull/221) | 🐌 Tiny | Caches SHA-256 digests for captured IBIS source maps and reuses them during model loading and simulation-plan generation. Caller-owned mutable maps still have their bytes hashed directly. Reported timing improvements are narrow performance gains; the change does not alter simulation outputs. |
| [#216](https://github.com/tscircuit/signal-integrity-pipeline/pull/216) | 🐌 Tiny | Adds a stage-scoped, bounded cache so routed channel simulations can reuse exact cross-section solves when mesh resolution, geometry, and materials match. The change also releases cached resources on completion or failure and preserves construction and stepping of supplied solver subclasses. |
| [#218](https://github.com/tscircuit/signal-integrity-pipeline/pull/218) | 🐌 Tiny | Caches each queried vias plated outline during pad-contact extraction, avoiding repeated geometry construction and intersection work. The PR reports faster extraction while preserving simulation outputs. |
| [#215](https://github.com/tscircuit/signal-integrity-pipeline/pull/215) | 🐌 Tiny | Optimizes copper-pour plan-shape generation by using declared island rings when their clearances are valid, falling back to the prior grouping for misplaced or boundary-crossing clearances. Adds a regression test for misplaced rings and asserts the cropped shapes bounds, holes, and area. |
| [#214](https://github.com/tscircuit/signal-integrity-pipeline/pull/214) | 🐌 Tiny | Optimizes two-plane RLGC field calculations by precomputing each panels quadrature offsets, heights, and sine values for reuse across matrix interactions, and evaluating the analytic direct term only when needed. The reported DDR3 stripline solve time improves while serialized matrices and diagnostics remain unchanged. |
| [#211](https://github.com/tscircuit/signal-integrity-pipeline/pull/211) | 🐌 Tiny | Adds bounded concurrency for independent routed transient simulations, with shared nativeHTTP process queues, failure ordering, and cancellation of queued or running work. The PR reports measured speedups while preserving deck and capture hashes. |
| [#220](https://github.com/tscircuit/signal-integrity-pipeline/pull/220) | 🐌 Tiny | Optimizes oblique wire-pair screening by precomputing copper bounds and filtering disjoint or out-of-range pairs before exact closest-point calculations. Adds a focused cutoff regression test. |
| [#219](https://github.com/tscircuit/signal-integrity-pipeline/pull/219) | 🐌 Tiny | Adds cached per-ring bounding-box checks to skip cutout edges that cannot intersect a wire, while preserving the existing crossing calculation. The PR reports faster copper extraction and a large speedup on an 8,004-vertex cutout case. |
| [#213](https://github.com/tscircuit/signal-integrity-pipeline/pull/213) | 🐌 Tiny | Resolves five lint errors in test files by sorting imports and documenting why a fixtures array-index key is stable. No fixture behavior or output changes. |
| [#210](https://github.com/tscircuit/signal-integrity-pipeline/pull/210) | 🐌 Tiny | Parses ngspice ASCII sample fields directly into their declared vectors, avoiding whole-capture token and number arrays while preserving accepted whitespace handling. The PR reports faster parsing in benchmark runs. |
| [#209](https://github.com/tscircuit/signal-integrity-pipeline/pull/209) | 🐌 Tiny | Adds configurable error-bounded thinning of IBIS pullup and pulldown switching breakpoints before ngspice deck assembly, preserving edge anchors and allowing zero tolerance to retain all knots. |
| [#6](https://github.com/tscircuit/emi-check/pull/6) | 🐌 Tiny | Adds stage-specific graphics to the radiated-emission pipeline solver debugger, showing analysis results and search progress over a shared board backdrop. Updates visualization snapshots and disables text labels in the SVG renderer. |
| [#5](https://github.com/tscircuit/emi-check/pull/5) | 🐌 Tiny | Adds an automated reproduction showing that each radiated-emission pipeline stage and the active pipeline visualization render blank output on a bridged-split board. It does not implement a fix. |
| [#4](https://github.com/tscircuit/emi-check/pull/4) | 🐌 Tiny | Adds an inline narrated solver walkthrough video and a README section explaining the nine pipeline stages and how to step the solver. No runtime code changes. |
| [#3](https://github.com/tscircuit/emi-check/pull/3) | 🐌 Tiny | Refactors EMI analysis into a staged, step-able solver pipeline while keeping analyze() as the report-producing entry point. The stated benefit is groundwork for a future solver debugger; visualizations and debugger pages are not included. |
| [#1](https://github.com/tscircuit/emi-check/pull/1) | 🐌 Tiny | Adds a runnable, test-backed reproduction of PCB clock and signal-integrity geometry cases, including a 25 MHz clock crossing a split ground plane. It does not implement EMI or return-path checks. |

</details>

### [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#4261](https://github.com/tscircuit/tscircuit-autorouter/pull/4261) | 🐳 Major | ⭐⭐⭐ | Adds previous-plan seeding to pipeline 9 routing, reopening affected neighboring routes when a seed no longer fits, and preserving shared vias through repair. The H616 repro verifies successful solving, seeded routes, complete net coverage, no relaxed DRC errors, and an SVG snapshot; a focused feature test also checks shared-via rejoining. |
| [#6085](https://github.com/tscircuit/core/pull/6085) | 🐙 Minor | ⭐⭐ | Updates routed-trace ownership so a pin-to-net termination tap is assigned to its own source trace rather than a trunk it touches. Adds a focused test covering tap ownership and confirming that copper reaching both trunk ports remains trunk-owned. |
| [#6174](https://github.com/tscircuit/core/pull/6174) | 🐙 Minor | ⭐⭐ | Passes the owning boards outline to the copper-pour solver when boardEdgeMargin is explicitly set, fixing partial-pour connectivity while preserving the edge margin. |
| [#5977](https://github.com/tscircuit/cli/pull/5977) | 🐙 Minor | ⭐⭐ | Adds tsci tools power-design, which searches published reference circuits by electrical requirements (optionally filtering by chip), downloads matching Circuit JSON and TSX source with local dependencies, and prints usage and preview commands. Includes CLI-level tests for downloading a match and finding a reference through an associated chip. |
| [#4260](https://github.com/tscircuit/tscircuit-autorouter/pull/4260) | 🐙 Minor | ⭐⭐ | Adds autorouter support for routing around fixed copper, replanning blocked routes, exact rerouting near immutable copper, and routing to via-in-pad terminals. The change adds focused feature tests and updates board-routing outputs; it also increases runtime substantially on several reported tests. |
| [#327](https://github.com/tscircuit/bus-lanes-solver/pull/327) | 🐙 Minor | ⭐⭐ | Fixes surface-router congestion indexing by using rounded-up projected grid dimensions, preventing penalties from shifting between cells or omitting the final row or column. A focused test now confirms equivalent projected grids produce the same route. |

<details>
<summary>🐌 Tiny Contributions (17)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6151](https://github.com/tscircuit/core/pull/6151) | 🐌 Tiny | Updates autorouter and bus-lanes dependencies and adds an H616 eight-layer board fixture with routing snapshots. The PR reports that the board routes successfully with the released versions; no production implementation change in this repository is shown. |
| [#5987](https://github.com/tscircuit/core/pull/5987) | 🐌 Tiny | Adds a focused autorouting reproduction for a clock-pair termination resistor routed back toward the driver instead of joining the pair near the receiver. It adds no runtime fix. |
| [#5988](https://github.com/tscircuit/core/pull/5988) | 🐌 Tiny | Adds routed-path terminal expansion for later autorouting phases: when an earlier-phase trace joins both terminals of a differential-pair path and already joins the nets retained terminal, both terminals are declared on the trace and the other terminal is offered to the nets remaining taps. Paths still requested in the current phase are unchanged. |
| [#6172](https://github.com/tscircuit/core/pull/6172) | 🐌 Tiny | Fixes polygon obstacle generation so the final partial scanline is sampled within the polygon and emitted at its actual height, preventing the router from missing the polygons edge. Adds focused obstacle-height and edge-coverage assertions and updates affected visual artifacts. |
| [#6171](https://github.com/tscircuit/core/pull/6171) | 🐌 Tiny | Adds a focused reproduction showing that routing obstacles for a polygon pad stop at 0.8000 mm although the pad extends to 0.8475 mm. It adds no runtime fix. |
| [#6173](https://github.com/tscircuit/core/pull/6173) | 🐌 Tiny | Adds a focused reproduction for a partial copper pour whose explicit board-edge margin shrinks its left edge, leaving an overlapping testpoint disconnected. The PR adds a test and PCB snapshot, but does not change the implementation. |
| [#6141](https://github.com/tscircuit/core/pull/6141) | 🐌 Tiny | Updates the Bus Lanes solver dependency from 0.0.74 to 0.0.75; no implementation changes are included in this repository diff. |
| [#6137](https://github.com/tscircuit/core/pull/6137) | 🐌 Tiny | Integrates the native DDR-routing fixes by passing bus-stage context and solver options into the existing routing solvers, and updates package pins. Adds an explicit trace-count assertion to the H3 later-phase-failure reproduction; routing algorithms remain in the upstream solvers. |
| [#6180](https://github.com/tscircuit/tscircuit.com/pull/6180) | 🐌 Tiny | Adds a TSX usage section to Power Designer, keeps it synchronized with the selected configuration, and updates reference links to open the selected release in Customize. It also improves loading-space stability and updates labels and reference actions. |
| [#4259](https://github.com/tscircuit/tscircuit-autorouter/pull/4259) | 🐌 Tiny | Adds three H616 autorouter reproductions covering routing failure beside fixed DDR copper, iteration exhaustion without via-in-pad lands, and an excessive clock-tap detour. Includes compressed routing fixtures, behavioral assertions, and SVG snapshots; no implementation fix is included. |
| [#329](https://github.com/tscircuit/bus-lanes-solver/pull/329) | 🐌 Tiny | Updates automatic escape-site reservation so staged requests on via-in-pad boards reserve sites, fixing the H616 first-stage routing failure. Adds focused routing, DRC, coupling, skew, and board-snapshot assertions. |
| [#328](https://github.com/tscircuit/bus-lanes-solver/pull/328) | 🐌 Tiny | Adds a focused H616 staged-bus failure reproduction for the data-byte routing request Core sends with automatic escape-site reservations. The test-only change asserts the solver remains unsolved with the reported error and records the labeled failure snapshot; it does not fix the solver. |
| [#326](https://github.com/tscircuit/bus-lanes-solver/pull/326) | 🐌 Tiny | Adds a runnable H3 surface-routing reproduction showing that equivalent congestion-grid extents produce different routes. The PR changes only the test and fixture; the routing fix is not included. |
| [#324](https://github.com/tscircuit/bus-lanes-solver/pull/324) | 🐌 Tiny | Fixes coupled-corridor tuning so a failed cheap probe does not suppress the full-budget fallback, and calculates matching ceilings from the coupling-repaired routes. Adds a focused OrangeCrab routing regression test and SVG snapshot. |
| [#323](https://github.com/tscircuit/bus-lanes-solver/pull/323) | 🐌 Tiny | Adds a runnable OrangeCrab Bus Lanes regression reproduction using a captured 49-connection input. The solver is expected to fail matching with insufficient tuning clearance; no production implementation is changed. |
| [#5](https://github.com/tscircuit/simulation-charts-viewer/pull/5) | 🐌 Tiny | Renames the simulation viewer package and public componentAPI to tscircuitsimulation-charts-viewer and SimulationChartsViewer, updating imports, docs, examples, tests, and release verification paths. The chart implementation and rendered SVG snapshots are otherwise unchanged. |
| [#2](https://github.com/tscircuit/simulation-charts-viewer/pull/2) | 🐌 Tiny | Adds channel-waveform and receiver eye-diagram views to the simulation viewer, including eye-window folding, result selection, endpoint labels, and CSV export of recorded samples. |

</details>

### [MustafaMulla29](https://github.com/MustafaMulla29)


<details>
<summary>🐌 Tiny Contributions (4)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6147](https://github.com/tscircuit/core/pull/6147) | 🐌 Tiny | Fixes schematic trace cleanup so pins with their own netlabels no longer leave disconnected trace stubs that appear as a slanted wire. Adds a focused regression assertion and updates the schematic snapshot. |
| [#6146](https://github.com/tscircuit/core/pull/6146) | 🐌 Tiny | Adds a focused reproduction for a schematic-trace bug: two pins on the same net, each with its own pin-mounted label, leave two disconnected trace stubs that render as a slanted wire. No runtime fix is included. |
| [#501](https://github.com/tscircuit/circuit-json-schematic-placement-analysis/pull/501) | 🐌 Tiny | Corrects schematic net-label collision bounds for rail_up and rail_down symbols, reducing false positives for vertically separated labels and detecting overlapping side-by-side supply names. Updates affected analysis results and adds focused regression coverage. |
| [#500](https://github.com/tscircuit/circuit-json-schematic-placement-analysis/pull/500) | 🐌 Tiny | Adds a focused schematic-placement bug reproduction for false net-label collisions between vertically stacked supply symbols. It asserts the generated rail labels and the incorrect collisionmovement suggestion, and records the analyzed result in an SVG snapshot; it does not include a fix. |

</details>

### [Abse2001](https://github.com/Abse2001)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#15](https://github.com/tscircuit/handbook/pull/15) | 🐌 Tiny | Updates the product-proposal worksheet in Markdown and PDF: adds a cost-breakdown section, moves alternatives to the end, and renumbers references and PDF navigation. This is useful documentationtemplate content, not a runtime change. |

</details>

### [rushabhcodes](https://github.com/rushabhcodes)


<details>
<summary>🐌 Tiny Contributions (4)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6627](https://github.com/tscircuit/runframe/pull/6627) | 🐌 Tiny | Adds a PCB Stackup tab to RunFrames circuit preview, integrating the stackup viewer with tab controls, board selection, layervia inspection, units, and emptyerror states. Includes multi-board examples and a focused integration test. Also updates circuit-json and circuit-to-svg versions and adds the viewer dependency. |
| [#4](https://github.com/tscircuit/pcb-stackup-viewer/pull/4) | 🐌 Tiny | Replaces direct iteration of querySelectorAll() results with Array.from() in stackup selection helpers, avoiding a TypeScript DOM.Iterable requirement while preserving selection and focus behavior. This is a narrow compatibility fix in the viewer, not a change to tscircuitcore. |
| [#1](https://github.com/tscircuit/pcb-stackup-viewer/pull/1) | 🐌 Tiny | Introduces a React PCB stackup viewer with interactive layer and via inspection, board selection, panzoom, unit switching, and emptyerror states. Adds illustrative fixtures, automated interaction tests, documentation, and preview setup. |
| [#2](https://github.com/tscircuit/pcb-stackup-viewer/pull/2) | 🐌 Tiny | Introduces an interactive React PCB stackup viewer with panzoom, layer and via inspection, unit switching, board selection, and emptyerror states. The PR says this work was superseded by PR 1, which includes the viewer and examples. |

</details>

### [seveibar](https://github.com/seveibar)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#41](https://github.com/tscircuit/motorcontrol/pull/41) | 🐌 Tiny | Adds a DRV8825-PD firmware target with INA226 voltage sensing, POWER_GOOD qualification, fault alarms, and live telemetry; updates dashboard displays and ships the firmware image. Adds idle-holding capability support for this target and tests for sensing, power-loss protection, alarms, and UI reporting. |
| [#72](https://github.com/tscircuit/motorcontrol/pull/72) | 🐌 Tiny | Updates the NEMA17 enclosure cover to add chamfered lead-ins to its four M3 mounting pockets, rebuilds the STEPSTL assets, and updates the asset catalog and documentation. |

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
