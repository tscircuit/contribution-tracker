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

# Contribution Overview 2026-12-01

The current week is shown below. There are 3 major sections:

- [Contributor Overview](#contributor-overview)
- [PRs by Repository](#prs-by-repository)
- [PRs by Contributor](#changes-by-contributor)
- [Scoring & Sponsorship Details](/docs/sponsorship-calculation-explanation.md)

## PRs by Repository

```mermaid
pie
    "tscircuit/contribution-tracker" : 5
    "tscircuit/cli" : 12
    "tscircuit/tscircuit-desktop" : 4
    "tscircuit/tscircuit" : 15
    "tscircuit/circuit-to-svg" : 3
    "tscircuit/circuit-json-to-gerber" : 3
    "tscircuit/kicad-to-circuit-json" : 20
    "tscircuit/circuit-to-canvas" : 4
    "tscircuit/core" : 11
    "tscircuit/tscircuit.com" : 15
    "tscircuit/eval" : 12
    "tscircuit/runframe" : 17
    "tscircuit/svg.tscircuit.com" : 6
    "tscircuit/schematic-trace-solver" : 5
    "tscircuit/test-github-automerge" : 1
    "tscircuit/circuit-json-to-kicad" : 3
    "tscircuit/dogbone-solver" : 3
    "tscircuit/props" : 3
    "tscircuit/circuit-json-to-altium" : 2
    "tscircuit/signal-integrity-pipeline" : 9
    "tscircuit/bus-lanes-solver" : 2
    "tscircuit/3d-viewer-placement-editor" : 1
    "tscircuit/checks" : 4
    "tscircuit/circuit-json-to-spice" : 1
    "tscircuit/motorcontrol" : 1
    "tscircuit/probe-robot-arm" : 1
```

## Contributor Overview

| Contributor | 🐳 Major | 🐙 Minor | 🐌 Tiny | Score | ⭐ |
|-------------|---------|---------|---------|-------|-----|
| [0hmX](#0hmX) | 1 | 3 | 10 | 21 | ⭐⭐ |
| [MustafaMulla29](#MustafaMulla29) | 0 | 1 | 20 | 17 | ⭐⭐ |
| [Abse2001](#Abse2001) | 1 | 3 | 5 | 15 | ⭐⭐ |
| [rushabhcodes](#rushabhcodes) | 0 | 1 | 12 | 14.5 | ⭐⭐ |
| [AnasSarkiz](#AnasSarkiz) | 2 | 0 | 5 | 13.5 | ⭐⭐ |
| [ShiboSoftwareDev](#ShiboSoftwareDev) | 0 | 1 | 6 | 9 | ⭐ |
| [seveibar](#seveibar) | 0 | 2 | 0 | 5 | ⭐ |
| [imrishabh18](#imrishabh18) | 1 | 0 | 0 | 5 | ⭐ |
| [GokulPandi-M](#GokulPandi-M) | 0 | 0 | 1 | 0.5 |  |
| [tscircuitbot](#tscircuitbot) | 0 | 0 | 0 | 0 |  |

## Staff Pass Ratio (SPR)

| Contributor | Reviewed PRs | Rejections | Approvals | SPR |
|-------------|--------------|------------|-----------|-----|
| [0hmX](#0hmX) | 7 | 3 | 5 | 57.1% |
| [rushabhcodes](#rushabhcodes) | 4 | 0 | 4 | 100.0% |
| [mohan-bee](#mohan-bee) | 2 | 1 | 2 | 50.0% |
| [MustafaMulla29](#MustafaMulla29) | 2 | 0 | 2 | 100.0% |
| [ShiboSoftwareDev](#ShiboSoftwareDev) | 2 | 0 | 2 | 100.0% |
| [imrishabh18](#imrishabh18) | 1 | 0 | 1 | 100.0% |

<details>
<summary>0hmX SPR PRs (7)</summary>

- [#1074](https://github.com/tscircuit/circuit-json/pull/1074) Add nearby copper distance to transient channel simulations
- [#1106](https://github.com/tscircuit/props/pull/1106) Replace ibisModelAsset with ibisModelUrl
- [#1094](https://github.com/tscircuit/props/pull/1094) Add nearby copper distance to transient channel simulation props
- [#6109](https://github.com/tscircuit/core/pull/6109) Use ibisModelUrl for Core IBIS declarations
- [#36](https://github.com/tscircuit/format-si-unit/pull/36) fix: parse SI values with a strict grammar instead of suffix matching
- [#35](https://github.com/tscircuit/format-si-unit/pull/35) test: reproduce stacked SI prefixes and leftover unit text being accepted
- [#5963](https://github.com/tscircuit/cli/pull/5963) feat: print hardest connections when an autorouter run becomes long-running

</details>

<details>
<summary>rushabhcodes SPR PRs (4)</summary>

- [#6034](https://github.com/tscircuit/core/pull/6034) fix: make schematic outline colors portable across SVG renderers
- [#6041](https://github.com/tscircuit/core/pull/6041) chore: bump kicad-to-circuit-json to 0.0.164
- [#5894](https://github.com/tscircuit/core/pull/5894) fix: initialize via layer ports after board attachment
- [#1029](https://github.com/tscircuit/circuit-to-svg/pull/1029) Add Altium-style PCB stackup SVG for viewer embedding

</details>

<details>
<summary>mohan-bee SPR PRs (2)</summary>

- [#6054](https://github.com/tscircuit/core/pull/6054) Use wire widths when checking saved route connections
- [#6053](https://github.com/tscircuit/core/pull/6053) Reproduce saved routing rejecting overlapping wires

</details>

<details>
<summary>MustafaMulla29 SPR PRs (2)</summary>

- [#6119](https://github.com/tscircuit/core/pull/6119) fix: treat relatively positioned groups as static during packing
- [#6122](https://github.com/tscircuit/core/pull/6122) chore: pin @flatten-js/core to 1.7.0

</details>

<details>
<summary>ShiboSoftwareDev SPR PRs (2)</summary>

- [#6094](https://github.com/tscircuit/core/pull/6094) Keep Flatten within Core’s verified geometry compatibility range
- [#311](https://github.com/tscircuit/bus-lanes-solver/pull/311) Reserve escape via sites for pads that later requests connect

</details>

<details>
<summary>imrishabh18 SPR PRs (1)</summary>

- [#677](https://github.com/tscircuit/jlcsearch/pull/677) Sync price along with stock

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
| [0hmX](#0hmX) | 19 | 10 | 2 | 22 | 1 | 58 | 28 | 0 |
| [287523023qq-hue](#287523023qq-hue) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [5ym](#5ym) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [Abse2001](#Abse2001) | 8 | 7 | 0 | 8 | 0 | 22 | 16 | 0 |
| [AJ0070](#AJ0070) | 0 | 0 | 0 | 0 | 0 | 16 | 0 | 0 |
| [AnasSarkiz](#AnasSarkiz) | 9 | 9 | 0 | 2 | 0 | 18 | 12 | 0 |
| [angeldev-tech](#angeldev-tech) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [asad-0-11](#asad-0-11) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [aspiring0](#aspiring0) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [aswadi](#aswadi) | 0 | 0 | 0 | 0 | 0 | 6 | 0 | 0 |
| [Bfat-6z](#Bfat-6z) | 0 | 0 | 0 | 0 | 0 | 7 | 0 | 0 |
| [Burapa-J](#Burapa-J) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [CraftCamp1](#CraftCamp1) | 0 | 0 | 0 | 0 | 0 | 112 | 0 | 0 |
| [Darshanpawar7](#Darshanpawar7) | 6 | 0 | 0 | 0 | 0 | 6 | 0 | 0 |
| [DjohnHK](#DjohnHK) | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 0 |
| [duzhen2233-collab](#duzhen2233-collab) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [frds3445](#frds3445) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [GokulPandi-M](#GokulPandi-M) | 3 | 1 | 0 | 0 | 0 | 3 | 1 | 0 |
| [halthinks](#halthinks) | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [holok1815-S-04](#holok1815-S-04) | 0 | 0 | 0 | 0 | 0 | 19 | 0 | 0 |
| [imrishabh18](#imrishabh18) | 2 | 2 | 0 | 8 | 2 | 16 | 13 | 0 |
| [instinct-ai-assistant-tech](#instinct-ai-assistant-tech) | 0 | 0 | 0 | 0 | 0 | 10 | 0 | 0 |
| [Jimmyjonny1028](#Jimmyjonny1028) | 0 | 0 | 0 | 0 | 0 | 18 | 0 | 0 |
| [kamranali1010](#kamranali1010) | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [mahdikarray](#mahdikarray) | 0 | 0 | 0 | 0 | 0 | 9 | 0 | 0 |
| [mkantautas](#mkantautas) | 1 | 1 | 0 | 0 | 0 | 2 | 0 | 0 |
| [MoAccelerator](#MoAccelerator) | 0 | 0 | 0 | 0 | 0 | 44 | 0 | 0 |
| [mohan-bee](#mohan-bee) | 2 | 2 | 0 | 1 | 0 | 15 | 2 | 0 |
| [MustafaMulla29](#MustafaMulla29) | 20 | 11 | 2 | 4 | 0 | 58 | 33 | 0 |
| [ngocsontran208-cyber](#ngocsontran208-cyber) | 0 | 0 | 0 | 0 | 0 | 15 | 0 | 0 |
| [nitina-ariveguru](#nitina-ariveguru) | 0 | 0 | 0 | 0 | 0 | 10 | 0 | 0 |
| [ookamitai](#ookamitai) | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 0 |
| [Rishet11](#Rishet11) | 3 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [rushabhcodes](#rushabhcodes) | 22 | 16 | 1 | 3 | 0 | 47 | 25 | 0 |
| [seveibar](#seveibar) | 1 | 0 | 0 | 20 | 2 | 35 | 18 | 0 |
| [ShiboSoftwareDev](#ShiboSoftwareDev) | 30 | 26 | 0 | 16 | 0 | 89 | 31 | 0 |
| [siribi007-del](#siribi007-del) | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [spmvoss](#spmvoss) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [sqa2022](#sqa2022) | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 0 |
| [tranhoangtu-it](#tranhoangtu-it) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [tranvantri170399](#tranvantri170399) | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [tscircuitbot](#tscircuitbot) | 0 | 0 | 0 | 0 | 0 | 165 | 136 | 0 |
| [tsik2011-dev](#tsik2011-dev) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [YK-03](#YK-03) | 0 | 0 | 0 | 1 | 0 | 3 | 0 | 0 |
| [yufulove](#yufulove) | 0 | 0 | 0 | 0 | 0 | 14 | 0 | 0 |
| [zhitongblog](#zhitongblog) | 0 | 0 | 0 | 0 | 0 | 6 | 0 | 0 |
| [zk16k123-svg](#zk16k123-svg) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |

## Changes by Repository

### [tscircuit/contribution-tracker](https://github.com/tscircuit/contribution-tracker)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#444](https://github.com/tscircuit/contribution-tracker/pull/444) | 🐳 Major | ⭐⭐⭐ | Abse2001 | This PR updates the sponsorship payout structure based on weekly star medians, effective September 2026. It includes changes to the calculation logic and updates relevant tests and documentation. The impact is significant as it alters how contributors are compensated based on their contributions. |
| [#442](https://github.com/tscircuit/contribution-tracker/pull/442) | 🐙 Minor | ⭐⭐ | Abse2001 | This PR enhances the API test workflow by adding a read-only preview of sponsorship payments, allowing users to see amounts before creating invoices. It includes comprehensive tests for various scenarios, ensuring accurate reporting of sponsorship statuses and amounts. |

<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#441](https://github.com/tscircuit/contribution-tracker/pull/441) | 🐌 Tiny | Abse2001 | Update Open Collective sponsorship profile links to resolve account verification issues in the workflow. |
| [#431](https://github.com/tscircuit/contribution-tracker/pull/431) | 🐌 Tiny | Abse2001 | This PR refines contribution evaluation rules and updates sponsorship amounts, ensuring accurate assessments and capping monthly sponsorships. It includes tests for recalculating sponsorships and verifying contributor scores against CSV data. |
| [#435](https://github.com/tscircuit/contribution-tracker/pull/435) | 🐌 Tiny | rushabhcodes | This PR enhances the resilience of the GitHub API integration by implementing a retry mechanism for transient 504 errors, improving reliability in contribution overview runs. It includes comprehensive tests that validate the retry logic and error handling. |

</details>

### [tscircuit/cli](https://github.com/tscircuit/cli)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#5920](https://github.com/tscircuit/cli/pull/5920) | 🐙 Minor | ⭐⭐ | Abse2001 | This PR introduces an offline estimation feature for CircuitHubs assembled-board prices, allowing users to obtain quotes without needing an account or internet access. It provides detailed pricing for various board configurations and quantities, enhancing user experience significantly. |
| [#5963](https://github.com/tscircuit/cli/pull/5963) | 🐙 Minor | ⭐⭐ | 0hmX | This PR enhances autorouter diagnostics by printing the hardest connections during long-running autorouter runs, improving visibility into performance issues. It includes tests that validate the new logging behavior for both long-running and quick runs. |

<details>
<summary>🐌 Tiny Contributions (10)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#5975](https://github.com/tscircuit/cli/pull/5975) | 🐌 Tiny | Abse2001 | This PR updates the help text for the tsci quote estimate command to accurately reflect both JLCPCB and CircuitHub estimates. It includes new tests that verify the correctness of the help output and ensures that the command descriptions are clear and comprehensive. |
| [#5972](https://github.com/tscircuit/cli/pull/5972) | 🐌 Tiny | tscircuitbot | Automated version bump with no implementation changes or new features introduced. |
| [#5969](https://github.com/tscircuit/cli/pull/5969) | 🐌 Tiny | tscircuitbot | Automated version bump for the package without any implementation changes or new features. |
| [#5968](https://github.com/tscircuit/cli/pull/5968) | 🐌 Tiny | tscircuitbot | Automated version bump with no implementation changes or new features introduced. |
| [#5964](https://github.com/tscircuit/cli/pull/5964) | 🐌 Tiny | tscircuitbot | Automated version bump with no implementation changes or new features introduced. |
| [#5957](https://github.com/tscircuit/cli/pull/5957) | 🐌 Tiny | rushabhcodes | This PR enhances the export functionality to write native Altium documents, improving the output paths and handling of various file types. It includes comprehensive tests that validate the new behavior, ensuring correct binary signatures and error handling for unsupported formats. |
| [#5956](https://github.com/tscircuit/cli/pull/5956) | 🐌 Tiny | rushabhcodes | This PR reproduces a bug related to Altium ZIP output, providing a comprehensive test that captures the failure in the output container format. The snapshot records the actual output and its structure, demonstrating relevant coverage. The reproduction does not include a fix but sets the stage for future resolution. |
| [#5965](https://github.com/tscircuit/cli/pull/5965) | 🐌 Tiny | 0hmX | This PR removes outdated signal-integrity tests that are no longer applicable due to changes in the core pipeline. The tests were failing due to the removal of the pcb_spice engine. No new functionality or fixes are introduced, only obsolete tests are deleted. |
| [#5952](https://github.com/tscircuit/cli/pull/5952) | 🐌 Tiny | 0hmX | This PR updates dependencies for tscircuit and circuit-json, ensuring compatibility and fixing issues with TSX rendering and analog simulation. However, it does not introduce any new functionality or significant changes to runtime behavior. |
| [#5947](https://github.com/tscircuit/cli/pull/5947) | 🐌 Tiny | 0hmX | This PR migrates the simulate command to the routed signal integrity pipeline, enhancing the simulation process by integrating new functionalities and improving error handling. It introduces significant changes to the runtime behavior of the simulation process. |

</details>

### [tscircuit/tscircuit-desktop](https://github.com/tscircuit/tscircuit-desktop)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#52](https://github.com/tscircuit/tscircuit-desktop/pull/52) | 🐳 Major | ⭐⭐⭐ | AnasSarkiz | This PR introduces a new tab for PCB placement in the Desktop application, allowing users to edit placements without losing their progress when switching tabs. It includes tests that verify the functionality of the new tab and its interactions with the PCB and 3D views. |
| [#43](https://github.com/tscircuit/tscircuit-desktop/pull/43) | 🐳 Major | ⭐⭐⭐ | imrishabh18 | This PR adds a Placement tab to the circuit preview, enhancing user interaction with PCB designs. It integrates the placement editor, allowing users to edit and preserve changes across tabs. The implementation includes relevant tests for the new functionality, ensuring that the addition does not break existing features. |
| [#50](https://github.com/tscircuit/tscircuit-desktop/pull/50) | 🐙 Minor | ⭐⭐ | Abse2001 | This PR introduces a per-file build timeline feature in the PCB viewer, enhancing user interaction with build data. It includes new components for displaying timelines and integrates with existing build processes, allowing users to scrub through build history. The implementation is supported by relevant tests for functionality. |

<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#47](https://github.com/tscircuit/tscircuit-desktop/pull/47) | 🐌 Tiny | AnasSarkiz | This PR integrates the official Placement editor package into the tscircuit desktop application, enhancing its functionality by loading the editor on demand and removing outdated setup processes. It includes 28 script tests and passes a production build, demonstrating successful integration. |

</details>

### [tscircuit/tscircuit](https://github.com/tscircuit/tscircuit)


<details>
<summary>🐌 Tiny Contributions (15)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6679](https://github.com/tscircuit/tscircuit/pull/6679) | 🐌 Tiny | Abse2001 | This PR updates the circuit-to-svg dependency to version 0.0.475, which includes enhancements for rendering solder paste under rounded pads. However, it does not introduce any new functionality or changes to the core implementation of the project itself. |
| [#6680](https://github.com/tscircuit/tscircuit/pull/6680) | 🐌 Tiny | tscircuitbot | Automated version bump in package.json. |
| [#6677](https://github.com/tscircuit/tscircuit/pull/6677) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |
| [#6676](https://github.com/tscircuit/tscircuit/pull/6676) | 🐌 Tiny | tscircuitbot | Automated version bump in package.json. |
| [#6675](https://github.com/tscircuit/tscircuit/pull/6675) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |
| [#6674](https://github.com/tscircuit/tscircuit/pull/6674) | 🐌 Tiny | tscircuitbot | Automated version bump in package.json. |
| [#6673](https://github.com/tscircuit/tscircuit/pull/6673) | 🐌 Tiny | tscircuitbot | Automated package update with no implementation changes or new features introduced. |
| [#6672](https://github.com/tscircuit/tscircuit/pull/6672) | 🐌 Tiny | tscircuitbot | Automated version bump with no implementation changes or new features introduced. The PR does not demonstrate any runtime impact or relevant tests. |
| [#6671](https://github.com/tscircuit/tscircuit/pull/6671) | 🐌 Tiny | tscircuitbot | Automated package update for tscircuitcli version 0.1.2494. |
| [#6670](https://github.com/tscircuit/tscircuit/pull/6670) | 🐌 Tiny | tscircuitbot | This PR is a version bump for the package, which does not introduce any new functionality or changes to the runtime behavior of the codebase. It solely updates the version number in the package.json file without any implementation changes. |
| [#6669](https://github.com/tscircuit/tscircuit/pull/6669) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |
| [#6667](https://github.com/tscircuit/tscircuit/pull/6667) | 🐌 Tiny | tscircuitbot | Automated version bump in package.json. |
| [#6666](https://github.com/tscircuit/tscircuit/pull/6666) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |
| [#6665](https://github.com/tscircuit/tscircuit/pull/6665) | 🐌 Tiny | tscircuitbot | Automated version bump in package.json. |
| [#6664](https://github.com/tscircuit/tscircuit/pull/6664) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |

</details>

### [tscircuit/circuit-to-svg](https://github.com/tscircuit/circuit-to-svg)


<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1015](https://github.com/tscircuit/circuit-to-svg/pull/1015) | 🐌 Tiny | Abse2001 | This PR updates the circuit-json dependency to version 0.0.565, which includes previous changes but does not introduce any new functionality or code changes in the repository. The typecheck passes, and PCB tests remain unchanged, indicating no impact on runtime behavior. |
| [#1013](https://github.com/tscircuit/circuit-to-svg/pull/1013) | 🐌 Tiny | rushabhcodes | This PR enhances the rendering of rectangular solder paste apertures by incorporating a corner_radius feature, allowing for rounded corners in SVG outputs. It converts previously failing tests into passing ones, ensuring robust regression coverage for the new functionality. |
| [#1012](https://github.com/tscircuit/circuit-to-svg/pull/1012) | 🐌 Tiny | rushabhcodes | This PR reproduces a bug where rectangular solder paste apertures ignore the optional corner radius. It adds comprehensive tests with SVG snapshots to demonstrate the issue, but does not include a fix. The reproduction is thorough, with 12 failing tests indicating the missing functionality. |

</details>

### [tscircuit/circuit-json-to-gerber](https://github.com/tscircuit/circuit-json-to-gerber)


<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#300](https://github.com/tscircuit/circuit-json-to-gerber/pull/300) | 🐌 Tiny | Abse2001 | This PR enhances the solder paste export functionality by introducing rounded rectangle apertures, improving the accuracy of the Gerber output. The implementation is backed by updated snapshots that reflect the changes in the visual representation of the solder paste. |
| [#299](https://github.com/tscircuit/circuit-json-to-gerber/pull/299) | 🐌 Tiny | Abse2001 | This PR reproduces a bug where rounded rect solder paste exports sharp stencil openings. It includes comprehensive tests that demonstrate the issue with relevant assertions and snapshots, ensuring that the behavior is correctly validated. The snapshots confirm the expected rounded openings in the Gerber output, addressing a known issue in the core repository. |
| [#298](https://github.com/tscircuit/circuit-json-to-gerber/pull/298) | 🐌 Tiny | Abse2001 | This PR updates the circuit-json dependency to a newer version, which adds functionality for handling corner_radius in solder paste. However, there are no code changes or new implementations in this repository. The update does not provide any runtime benefits or fixes, and is purely a dependency bump. |

</details>

### [tscircuit/kicad-to-circuit-json](https://github.com/tscircuit/kicad-to-circuit-json)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#384](https://github.com/tscircuit/kicad-to-circuit-json/pull/384) | 🐙 Minor | ⭐⭐ | MustafaMulla29 | This PR fixes the rendering of KiCad pin graphic styles during schematic import, ensuring that pins are drawn with the correct marks (e.g., inverted bubbles, clock triangles). |

<details>
<summary>🐌 Tiny Contributions (19)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#360](https://github.com/tscircuit/kicad-to-circuit-json/pull/360) | 🐌 Tiny | Abse2001 | This PR only updates the circuit-json dependency to version 0.0.565 without any code changes or runtime impact. The typecheck is clean, and the test suite fails the same tests as before, indicating no new functionality or fixes were introduced. |
| [#388](https://github.com/tscircuit/kicad-to-circuit-json/pull/388) | 🐌 Tiny | rushabhcodes | This PR reproduces a bug where KiCad roundrect solder paste loses its corner radius, providing a comprehensive test that asserts the expected behavior. The test includes a labeled SVG snapshot and demonstrates the existing failure without requiring a fix. The relevant assertions include a failing test and a snapshot for visual verification. |
| [#389](https://github.com/tscircuit/kicad-to-circuit-json/pull/389) | 🐌 Tiny | rushabhcodes | This PR fixes the handling of KiCad roundrect paste apertures, ensuring they retain their corner radius during conversion. It includes relevant tests that validate the changes, including a visual snapshot update and checks for specific aperture shapes. |
| [#378](https://github.com/tscircuit/kicad-to-circuit-json/pull/378) | 🐌 Tiny | MustafaMulla29 | This PR fixes how KiCad sheet fields are written and colored to match KiCads output, enhancing the accuracy of the import process. It includes new utility functions and tests to ensure the correct rendering of sheet properties. |
| [#369](https://github.com/tscircuit/kicad-to-circuit-json/pull/369) | 🐌 Tiny | MustafaMulla29 | This PR reproduces a bug where visible KiCad symbol fields are missing from the schematic import. It adds a test that demonstrates the issue without providing a fix. The test includes assertions to check for the presence of specific fields and their colors, but no implementation changes are made in this PR. |
| [#391](https://github.com/tscircuit/kicad-to-circuit-json/pull/391) | 🐌 Tiny | MustafaMulla29 | This PR redraws the repro18 snapshot to include the pin graphic style marks, specifically adding a bubble to the inverted enable pin as per KiCads representation. The change is visual and does not alter runtime behavior or introduce new functionality. |
| [#380](https://github.com/tscircuit/kicad-to-circuit-json/pull/380) | 🐌 Tiny | MustafaMulla29 | This PR fixes the symbol drawing issue in KiCad by allowing the converter to look up symbols by their nickname (lib_name) first, improving the accuracy of symbol representation in the import process. It updates the relevant test to reflect this change. |
| [#376](https://github.com/tscircuit/kicad-to-circuit-json/pull/376) | 🐌 Tiny | MustafaMulla29 | This PR fixes the import of centered KiCad text by correcting the anchor name from center_center to center, ensuring proper alignment in Circuit JSON. It introduces a new utility function for anchor determination and updates tests to reflect these changes, enhancing the accuracy of text rendering in schematic imports. |
| [#374](https://github.com/tscircuit/kicad-to-circuit-json/pull/374) | 🐌 Tiny | MustafaMulla29 | This PR enhances the import functionality by ensuring that all visible KiCad symbol fields are drawn correctly, matching KiCads rendering. It introduces a new utility for determining text color based on visibility and user-defined settings, improving the accuracy of symbol representation in the import process. |
| [#371](https://github.com/tscircuit/kicad-to-circuit-json/pull/371) | 🐌 Tiny | MustafaMulla29 | This PR reproduces a bug where KiCad symbols with a lib_name are incorrectly rendered as boxes or not at all during import. It adds a test that captures this issue with a side-by-side snapshot of the expected vs actual rendering, demonstrating the failure without providing a fix. |
| [#368](https://github.com/tscircuit/kicad-to-circuit-json/pull/368) | 🐌 Tiny | MustafaMulla29 | This PR reproduces a bug where a centered KiCad note is incorrectly imported due to an unsupported anchor name in Circuit JSON. It includes a snapshot test comparing the KiCad drawing with the import, demonstrating the issue clearly. |
| [#370](https://github.com/tscircuit/kicad-to-circuit-json/pull/370) | 🐌 Tiny | MustafaMulla29 | This PR reproduces a bug where KiCad sheet file names are imported without the File:  prefix. It includes a comprehensive test that compares the imported fields against KiCads output, demonstrating the differences in text and color. The test uses toMatchSvgSnapshot for visual verification, but the implementation fix is not included in this PR. |
| [#373](https://github.com/tscircuit/kicad-to-circuit-json/pull/373) | 🐌 Tiny | MustafaMulla29 | This PR reproduces a bug where KiCad pin graphic styles are drawn incorrectly as plain lines instead of their respective styles. It includes a comprehensive test that compares the imported schematic with KiCads output, demonstrating the issue clearly. The test uses toMatchSvgSnapshot and test.failing to highlight the discrepancies, ensuring relevant regression coverage. |
| [#356](https://github.com/tscircuit/kicad-to-circuit-json/pull/356) | 🐌 Tiny | MustafaMulla29 | This PR adds functionality to import silkscreen rectangles and polygons from KiCad into Circuit JSON, enhancing the representation of boards like the Arduino Uno. It includes tests that verify the correct number of shapes are imported and displayed, demonstrating a significant improvement in the import process. |
| [#354](https://github.com/tscircuit/kicad-to-circuit-json/pull/354) | 🐌 Tiny | MustafaMulla29 | This PR fixes the font size of imported KiCad schematic text to match the size drawn by KiCad, improving text visibility and consistency. It includes tests that confirm the correct font size is applied, ensuring that all schematic texts are rendered accurately. |
| [#350](https://github.com/tscircuit/kicad-to-circuit-json/pull/350) | 🐌 Tiny | MustafaMulla29 | This PR reproduces a bug where KiCad schematic text is imported smaller than intended. It includes a snapshot test comparing the imported text sizes against KiCads rendering, demonstrating the issue. The test fails on 11 of 12 texts, indicating a significant discrepancy in font sizes. The snapshot provides visual evidence of the problem. |
| [#349](https://github.com/tscircuit/kicad-to-circuit-json/pull/349) | 🐌 Tiny | MustafaMulla29 | This PR reproduces a bug where KiCad board silkscreen rectangles and polygons are not imported. It includes a comprehensive test that compares the imported shapes against the expected shapes from KiCad, demonstrating the existing failure. The test uses test.failing to keep the PR green, indicating the issue is known but not yet fixed. |
| [#352](https://github.com/tscircuit/kicad-to-circuit-json/pull/352) | 🐌 Tiny | MustafaMulla29 | This PR fixes the import of multi-unit symbols in KiCad by ensuring that the unit letter is correctly displayed behind the reference on sub-sheets, aligning the output with KiCads behavior. It includes tests that validate this functionality. |
| [#351](https://github.com/tscircuit/kicad-to-circuit-json/pull/351) | 🐌 Tiny | MustafaMulla29 | This PR reproduces a bug where multi-unit symbols in KiCad are not correctly referenced on sub-sheets. It includes a snapshot test comparing the output of the import against KiCads rendering, demonstrating the issue. The test fails without the fix, indicating a relevant regression case. |

</details>

### [tscircuit/circuit-to-canvas](https://github.com/tscircuit/circuit-to-canvas)


<details>
<summary>🐌 Tiny Contributions (4)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#383](https://github.com/tscircuit/circuit-to-canvas/pull/383) | 🐌 Tiny | Abse2001 | This PR reproduces a bug where the solder paste ignores the corner radius when drawn on the canvas. The test includes a focused assertion using toMatchPngSnapshot, demonstrating the issue with a visual snapshot of the output. The snapshot shows sharp paste instead of rounded, confirming the reproduction of the bug. |
| [#382](https://github.com/tscircuit/circuit-to-canvas/pull/382) | 🐌 Tiny | Abse2001 | This PR updates the circuit-json dependency to version 0.0.565, which introduces a new feature for solder paste rendering. However, there are no code changes or new implementations in this repository. The update does not provide any runtime benefits or fixes. |
| [#384](https://github.com/tscircuit/circuit-to-canvas/pull/384) | 🐌 Tiny | Abse2001 | This PR enhances the rendering of solder paste by incorporating a corner_radius parameter, allowing for rounded paste shapes that align with rounded pads. This change improves visual fidelity in PCB designs. |
| [#385](https://github.com/tscircuit/circuit-to-canvas/pull/385) | 🐌 Tiny | tscircuitbot | Automated version bump with no implementation changes or new features introduced. |

</details>

### [tscircuit/core](https://github.com/tscircuit/core)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#5894](https://github.com/tscircuit/core/pull/5894) | 🐙 Minor | ⭐⭐ | rushabhcodes | This PR fixes the initialization of via ports in four-layer boards, ensuring correct connections are established after board attachment. It updates the relevant SVG snapshot to reflect the routed connection and maintains existing regression tests. |

<details>
<summary>🐌 Tiny Contributions (10)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6042](https://github.com/tscircuit/core/pull/6042) | 🐌 Tiny | tscircuitbot | Automated package update with no changes to runtime behavior or functionality. |
| [#6029](https://github.com/tscircuit/core/pull/6029) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |
| [#6061](https://github.com/tscircuit/core/pull/6061) | 🐌 Tiny | rushabhcodes | This PR updates a dependency in the package.json file for the circuit-json-to-altium library. It does not introduce any new functionality or changes to the runtime behavior of the application. The validation process mentioned is a smoke check, which does not provide evidence of relevant regression tests or substantial impact. |
| [#6060](https://github.com/tscircuit/core/pull/6060) | 🐌 Tiny | rushabhcodes | This PR updates the dependency circuit-json-to-kicad from version 0.0.272 to 0.0.283. It does not introduce any new functionality or changes to the runtime behavior of the codebase. The validation indicates successful installation and passing tests, but these do not demonstrate any relevant regression coverage. |
| [#5969](https://github.com/tscircuit/core/pull/5969) | 🐌 Tiny | 0hmX | This PR saves existing copper crossings as through-pad points, enhancing the autorouting functionality. It modifies the PCB snapshot to reflect saved paths and successful exports, improving the routing process. The relevant assertion is the updated PCB snapshot, demonstrating the change in behavior. |
| [#5968](https://github.com/tscircuit/core/pull/5968) | 🐌 Tiny | 0hmX | This PR reproduces a routing failure involving two manually placed vias, demonstrating the issue with a focused test case. The test captures the failure to save the route and includes relevant assertions. The snapshot evidence shows the routing issue clearly, fulfilling the reproduction criteria without requiring a fix. |
| [#6030](https://github.com/tscircuit/core/pull/6030) | 🐌 Tiny | AnasSarkiz | This PR enhances the autorouting process by allowing the router to carry forward a planned route for the next request, improving routing efficiency across phases. The test demonstrates this functionality with a focused assertion on the planned route handoff. |
| [#6032](https://github.com/tscircuit/core/pull/6032) | 🐌 Tiny | AnasSarkiz | This PR addresses a specific issue with the NEMA8 PCB snapshot by showing an unconnected TVS ground pad. The test fails on main due to a change in the PCB snapshot, which is now correctly asserting the lack of a GND trace. The relevant assertion is the snapshot comparison, which demonstrates the change. |
| [#6028](https://github.com/tscircuit/core/pull/6028) | 🐌 Tiny | MustafaMulla29 | This PR updates the kicad-to-circuit-json and kicadts dependencies to newer versions. However, it does not introduce any new functionality or changes to the runtime behavior of the core code. The tests only cover board and footprint conversions, which remain unchanged. No relevant regression tests or snapshots are demonstrated. |
| [#6002](https://github.com/tscircuit/core/pull/6002) | 🐌 Tiny | ShiboSoftwareDev | This PR updates the bus-lanes solver dependency to version 0.0.70, which includes improvements for length-only pairs. The change does not introduce new functionality or runtime behavior in the core implementation, as it solely updates an external dependency. |

</details>

### [tscircuit/tscircuit.com](https://github.com/tscircuit/tscircuit.com)


<details>
<summary>🐌 Tiny Contributions (15)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6181](https://github.com/tscircuit/tscircuit.com/pull/6181) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |
| [#6183](https://github.com/tscircuit/tscircuit.com/pull/6183) | 🐌 Tiny | tscircuitbot | Automated package update for tscircuitrunframe. |
| [#6182](https://github.com/tscircuit/tscircuit.com/pull/6182) | 🐌 Tiny | tscircuitbot | Automated package update for tscircuitrunframe version 0.0.3369. |
| [#6178](https://github.com/tscircuit/tscircuit.com/pull/6178) | 🐌 Tiny | tscircuitbot | Automated package update for tscircuitrunframe version 0.0.3368. |
| [#6177](https://github.com/tscircuit/tscircuit.com/pull/6177) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |
| [#6170](https://github.com/tscircuit/tscircuit.com/pull/6170) | 🐌 Tiny | tscircuitbot | Automated package update for tscircuitrunframe version 0.0.3365. |
| [#6175](https://github.com/tscircuit/tscircuit.com/pull/6175) | 🐌 Tiny | tscircuitbot | Automated package update for tscircuitrunframe. |
| [#6174](https://github.com/tscircuit/tscircuit.com/pull/6174) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |
| [#6173](https://github.com/tscircuit/tscircuit.com/pull/6173) | 🐌 Tiny | tscircuitbot | Automated package update for tscircuitrunframe. |
| [#6172](https://github.com/tscircuit/tscircuit.com/pull/6172) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |
| [#6169](https://github.com/tscircuit/tscircuit.com/pull/6169) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |
| [#6167](https://github.com/tscircuit/tscircuit.com/pull/6167) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |
| [#6166](https://github.com/tscircuit/tscircuit.com/pull/6166) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |
| [#6168](https://github.com/tscircuit/tscircuit.com/pull/6168) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |
| [#6179](https://github.com/tscircuit/tscircuit.com/pull/6179) | 🐌 Tiny | ShiboSoftwareDev | This PR introduces a new power-designer page that allows users to select published configurations based on input voltage range, output voltage, and load. It includes comprehensive tests for registry package discovery and matching power references, demonstrating significant functionality without altering existing components. |

</details>

### [tscircuit/eval](https://github.com/tscircuit/eval)


<details>
<summary>🐌 Tiny Contributions (12)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6210](https://github.com/tscircuit/eval/pull/6210) | 🐌 Tiny | tscircuitbot | Automated version bump with no implementation changes or new features introduced. |
| [#6209](https://github.com/tscircuit/eval/pull/6209) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. The PR only updates dependencies without introducing any new features or fixes. |
| [#6205](https://github.com/tscircuit/eval/pull/6205) | 🐌 Tiny | tscircuitbot | Automated version bump with no implementation changes or new features introduced. |
| [#6204](https://github.com/tscircuit/eval/pull/6204) | 🐌 Tiny | tscircuitbot | Automated package update with no changes to runtime behavior or functionality. |
| [#6202](https://github.com/tscircuit/eval/pull/6202) | 🐌 Tiny | tscircuitbot | Automated version bump with no implementation changes or new features introduced. The PR only updates the package version in package.json, which does not contribute to the projects functionality or runtime behavior. |
| [#6201](https://github.com/tscircuit/eval/pull/6201) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. The PR only updates dependencies without introducing any new features or fixes. |
| [#6199](https://github.com/tscircuit/eval/pull/6199) | 🐌 Tiny | tscircuitbot | Automated version bump in package.json. |
| [#6198](https://github.com/tscircuit/eval/pull/6198) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |
| [#6195](https://github.com/tscircuit/eval/pull/6195) | 🐌 Tiny | tscircuitbot | Automated version bump with no implementation changes or new features introduced. The PR only updates the package version in package.json. |
| [#6194](https://github.com/tscircuit/eval/pull/6194) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. The PR only updates dependencies without introducing any new features or fixes. |
| [#6192](https://github.com/tscircuit/eval/pull/6192) | 🐌 Tiny | tscircuitbot | Automated version bump in package.json. |
| [#6191](https://github.com/tscircuit/eval/pull/6191) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |

</details>

### [tscircuit/runframe](https://github.com/tscircuit/runframe)


<details>
<summary>🐌 Tiny Contributions (17)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6602](https://github.com/tscircuit/runframe/pull/6602) | 🐌 Tiny | tscircuitbot | Automated version bump with no implementation changes or new features introduced. |
| [#6601](https://github.com/tscircuit/runframe/pull/6601) | 🐌 Tiny | tscircuitbot | Automated package update for circuit-json-to-kicad. |
| [#6599](https://github.com/tscircuit/runframe/pull/6599) | 🐌 Tiny | tscircuitbot | Automated version bump with no implementation changes or new features introduced. |
| [#6598](https://github.com/tscircuit/runframe/pull/6598) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |
| [#6596](https://github.com/tscircuit/runframe/pull/6596) | 🐌 Tiny | tscircuitbot | Automated version bump with no implementation changes or new features introduced. |
| [#6595](https://github.com/tscircuit/runframe/pull/6595) | 🐌 Tiny | tscircuitbot | Automated package update for tscircuiteval version 0.0.1876. |
| [#6594](https://github.com/tscircuit/runframe/pull/6594) | 🐌 Tiny | tscircuitbot | Automated package update for circuit-json-to-gerber dependency. |
| [#6592](https://github.com/tscircuit/runframe/pull/6592) | 🐌 Tiny | tscircuitbot | Automated package update with no implementation changes or new features introduced. |
| [#6591](https://github.com/tscircuit/runframe/pull/6591) | 🐌 Tiny | tscircuitbot | Automated version bump with no implementation changes or new features introduced. |
| [#6590](https://github.com/tscircuit/runframe/pull/6590) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |
| [#6588](https://github.com/tscircuit/runframe/pull/6588) | 🐌 Tiny | tscircuitbot | Automated version bump with no implementation changes or new features introduced. No runtime behavior altered, and no relevant tests or snapshots provided to demonstrate impact. |
| [#6587](https://github.com/tscircuit/runframe/pull/6587) | 🐌 Tiny | tscircuitbot | Automated package update for circuit-json-to-gerber. |
| [#6586](https://github.com/tscircuit/runframe/pull/6586) | 🐌 Tiny | tscircuitbot | Automated version bump with no implementation changes or new features introduced. No runtime behavior is altered, and no relevant tests or snapshots are provided to demonstrate impact. |
| [#6585](https://github.com/tscircuit/runframe/pull/6585) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |
| [#6584](https://github.com/tscircuit/runframe/pull/6584) | 🐌 Tiny | tscircuitbot | Automated version bump with no implementation changes or new features introduced. |
| [#6583](https://github.com/tscircuit/runframe/pull/6583) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |
| [#6593](https://github.com/tscircuit/runframe/pull/6593) | 🐌 Tiny | tscircuitbot | Automated version bump with no implementation changes or new features introduced. |

</details>

### [tscircuit/svg.tscircuit.com](https://github.com/tscircuit/svg.tscircuit.com)


<details>
<summary>🐌 Tiny Contributions (6)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#3048](https://github.com/tscircuit/svg.tscircuit.com/pull/3048) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |
| [#3047](https://github.com/tscircuit/svg.tscircuit.com/pull/3047) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or functionality changes. |
| [#3046](https://github.com/tscircuit/svg.tscircuit.com/pull/3046) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |
| [#3043](https://github.com/tscircuit/svg.tscircuit.com/pull/3043) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |
| [#3042](https://github.com/tscircuit/svg.tscircuit.com/pull/3042) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or runtime changes. |
| [#3044](https://github.com/tscircuit/svg.tscircuit.com/pull/3044) | 🐌 Tiny | tscircuitbot | Automated package update with no new implementation or functionality introduced. |

</details>

### [tscircuit/schematic-trace-solver](https://github.com/tscircuit/schematic-trace-solver)


<details>
<summary>🐌 Tiny Contributions (5)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1499](https://github.com/tscircuit/schematic-trace-solver/pull/1499) | 🐌 Tiny | tscircuitbot | This PR updates the version number in package.json to v0.0.253. It does not introduce any new functionality or changes to the runtime behavior of the code. The change is purely administrative and does not impact the projects functionality. |
| [#1497](https://github.com/tscircuit/schematic-trace-solver/pull/1497) | 🐌 Tiny | MustafaMulla29 | This PR fixes the positioning of anchored labels in relation to inline terminal stubs, ensuring that labels are pushed away correctly to avoid overlap. The change is validated by a comprehensive test that checks label placements and collisions, demonstrating relevant regression coverage with a snapshot. |
| [#1496](https://github.com/tscircuit/schematic-trace-solver/pull/1496) | 🐌 Tiny | MustafaMulla29 | This PR introduces a reproduction test for a bug where a rail symbol blocks an inline label on a pin. The test checks that the solver completes successfully and includes a snapshot of the current behavior. However, it does not fix the underlying issue, as the actual fix is in a subsequent PR. |
| [#1494](https://github.com/tscircuit/schematic-trace-solver/pull/1494) | 🐌 Tiny | MustafaMulla29 | This PR introduces a new candidate phase for net label positioning, allowing labels to turn around beside pins instead of crossing other nets. It improves the routing logic, ensuring that labels do not interfere with existing traces, which enhances the overall functionality of the schematic solver. |
| [#1493](https://github.com/tscircuit/schematic-trace-solver/pull/1493) | 🐌 Tiny | MustafaMulla29 | This PR reproduces the USB-PD motherboard power input sheet with a comprehensive test that checks solver completion and snapshots the result. However, it does not assert on specific routing defects, limiting its impact. The relevant assertion is toMatchSolverSnapshot, but the absence of specific defect assertions means it lacks full regression coverage. |

</details>

### [tscircuit/test-github-automerge](https://github.com/tscircuit/test-github-automerge)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#123](https://github.com/tscircuit/test-github-automerge/pull/123) | 🐌 Tiny | tscircuitbot | Automated package update for tscircuitcircuit-json-util from version 0.0.135 to 0.0.136. |

</details>

### [tscircuit/circuit-json-to-kicad](https://github.com/tscircuit/circuit-json-to-kicad)


<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#985](https://github.com/tscircuit/circuit-json-to-kicad/pull/985) | 🐌 Tiny | tscircuitbot | Automated version bump for the package without any implementation changes or new features. |
| [#983](https://github.com/tscircuit/circuit-json-to-kicad/pull/983) | 🐌 Tiny | rushabhcodes | This PR enhances the solder paste library by including corner radius in the naming convention, preventing potential collisions with square apertures. It introduces a focused test that validates the naming distinction between rounded and sharp geometries, ensuring accurate library links. |
| [#982](https://github.com/tscircuit/circuit-json-to-kicad/pull/982) | 🐌 Tiny | rushabhcodes | This PR reproduces a bug where rounded and square solder paste apertures with identical dimensions receive the same KiCad library link. It adds a failing regression test and a labeled SVG snapshot to demonstrate the issue. The snapshot validates the rendering of the KiCad output, but the actual fix is not included in this PR. |

</details>

### [tscircuit/dogbone-solver](https://github.com/tscircuit/dogbone-solver)


<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#33](https://github.com/tscircuit/dogbone-solver/pull/33) | 🐌 Tiny | tscircuitbot | Automated version bump for the package without any implementation changes or new features. |
| [#31](https://github.com/tscircuit/dogbone-solver/pull/31) | 🐌 Tiny | ShiboSoftwareDev | This PR introduces a new feature allowing pads without a legal via site to remain unassigned, enhancing the routing process. It includes tests that validate the new behavior, demonstrating relevant coverage through assertions on the output and unassigned connection names. |
| [#30](https://github.com/tscircuit/dogbone-solver/pull/30) | 🐌 Tiny | ShiboSoftwareDev | This PR reproduces a bug where a single pad without a via site prevents the solver from generating dogbones for any pads. It includes a focused test that asserts the expected failure behavior and captures the relevant SVG snapshot. |

</details>

### [tscircuit/props](https://github.com/tscircuit/props)


<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1087](https://github.com/tscircuit/props/pull/1087) | 🐌 Tiny | rushabhcodes | Adds optional cornerRadius to rectangular solder-paste props with comprehensive tests for parsing and validation. |
| [#1080](https://github.com/tscircuit/props/pull/1080) | 🐌 Tiny | 0hmX | This PR introduces support for through_pad points in saved trace paths, enhancing the routing capabilities of the circuit design. It includes a focused test that verifies the normalization of through-pad geometry and checks layer continuity, demonstrating relevant coverage. |
| [#1081](https://github.com/tscircuit/props/pull/1081) | 🐌 Tiny | 0hmX | This PR updates the circuit-json dependency to resolve installation issues caused by version mismatches. However, it does not introduce any new functionality or changes to the runtime behavior of the codebase. The changes are purely dependency updates without any substantive impact on the project. |

</details>

### [tscircuit/circuit-json-to-altium](https://github.com/tscircuit/circuit-json-to-altium)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#236](https://github.com/tscircuit/circuit-json-to-altium/pull/236) | 🐌 Tiny | rushabhcodes | This PR reproduces a failure in exporting PCB annotations for the TI PMP22712 board due to a missing component reference. It introduces comprehensive tests that assert the expected behavior and captures the failure in a snapshot. The production code remains unchanged, and the regression tests verify the existing functionality without introducing new implementation. |
| [#237](https://github.com/tscircuit/circuit-json-to-altium/pull/237) | 🐌 Tiny | rushabhcodes | This PR fixes the export of standalone imported PCB annotations for the TI PMP22712 board, addressing a critical issue where reserved owner IDs were treated as missing components. It includes implementation changes and updates to expected snapshots, ensuring proper handling of annotations without creating dummy components. |

</details>

### [tscircuit/signal-integrity-pipeline](https://github.com/tscircuit/signal-integrity-pipeline)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#179](https://github.com/tscircuit/signal-integrity-pipeline/pull/179) | 🐳 Major | ⭐⭐⭐ | 0hmX | This PR optimizes edge reference calculations by skipping unnecessary pours, resulting in significant performance improvements for various board configurations. The tests confirm that the output remains byte-identical, demonstrating the correctness of the changes. |
| [#196](https://github.com/tscircuit/signal-integrity-pipeline/pull/196) | 🐙 Minor | ⭐⭐ | 0hmX | This PR introduces a significant change to the ChannelNetlistSolver by appending a starting-guess line for each driven IBIS pad, improving the solvers ability to handle initial drive states. The changes lead to faster convergence in simulations and improved performance on real boards, demonstrating substantial runtime benefits. |
| [#180](https://github.com/tscircuit/signal-integrity-pipeline/pull/180) | 🐙 Minor | ⭐⭐ | 0hmX | This PR enhances error reporting for overlapping conductors in cross-section geometry by specifying which conductors overlap and their dimensions. The change improves debugging for extraction failures, providing clearer output for users. |

<details>
<summary>🐌 Tiny Contributions (6)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#191](https://github.com/tscircuit/signal-integrity-pipeline/pull/191) | 🐌 Tiny | 0hmX | This PR enhances via capacitance calculations by incorporating reference-plane openings, improving accuracy in circuit simulations. It introduces new functionality for handling plane antipads and validates the changes with focused tests, including assertions on capacitance values. |
| [#190](https://github.com/tscircuit/signal-integrity-pipeline/pull/190) | 🐌 Tiny | 0hmX | This PR reproduces a bug related to capacitance across antipad sizes with a focused test that captures the expected behavior using an inline snapshot. The reproduction is comprehensive and aids in addressing the existing issue, but no implementation fix is included. |
| [#188](https://github.com/tscircuit/signal-integrity-pipeline/pull/188) | 🐌 Tiny | 0hmX | This PR updates the tscircuitibis-to-spice dependency to fix a timestep issue in a real 4-layer board simulation, allowing it to pass without errors. The change improves runtime behavior by addressing a critical crosstalk analysis failure, demonstrated by successful tests on the real board deck. |
| [#181](https://github.com/tscircuit/signal-integrity-pipeline/pull/181) | 🐌 Tiny | 0hmX | This PR reproduces a bug related to the handling of rotated pill pads in the routing transitions, demonstrating the failure with a comprehensive test. The test checks the capacitance estimation for rotated pill pads, which previously resulted in an unsupported error. The reproduction is thorough and includes relevant assertions. |
| [#182](https://github.com/tscircuit/signal-integrity-pipeline/pull/182) | 🐌 Tiny | 0hmX | This PR fixes the computation of pad areas for various pad shapes in the routing transitions, ensuring accurate area calculations for pill and rotated_pill shapes. The test now passes, confirming the implementation works as intended. |
| [#178](https://github.com/tscircuit/signal-integrity-pipeline/pull/178) | 🐌 Tiny | 0hmX | This PR reproduces a performance issue with edge-reference extraction in copper geometry, demonstrating a significant slowdown in extraction time. The test asserts that extraction completes under 5 seconds with 229 sections, and includes a visual snapshot for verification. |

</details>

### [tscircuit/bus-lanes-solver](https://github.com/tscircuit/bus-lanes-solver)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#301](https://github.com/tscircuit/bus-lanes-solver/pull/301) | 🐳 Major | ⭐⭐⭐ | AnasSarkiz | This PR enhances the bus routing algorithm by allowing the solver to plan the next bus while routing the current one, ensuring that pad escapes are preserved for later phases. This results in improved routing outcomes, as evidenced by the successful routing of all nets on the A13 board, which previously failed to route all connections. |

<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#300](https://github.com/tscircuit/bus-lanes-solver/pull/300) | 🐌 Tiny | AnasSarkiz | This PR reproduces a bug where the A13 RAM bytes leave a pad without an escape, demonstrated by a comprehensive test that checks the routing behavior. The test asserts the expected sealed pad and includes a visual snapshot of the issue. However, it does not include a fix for the bug itself, as that is addressed in a subsequent PR. |

</details>

### [tscircuit/3d-viewer-placement-editor](https://github.com/tscircuit/3d-viewer-placement-editor)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#7](https://github.com/tscircuit/3d-viewer-placement-editor/pull/7) | 🐌 Tiny | AnasSarkiz | This PR adds a GitHub Actions workflow for publishing the Placement editor to GitHub Packages, enabling downstream projects to install it. It includes installation, type-checking, testing, and building steps, but does not change runtime behavior or introduce new functionality. |

</details>

### [tscircuit/checks](https://github.com/tscircuit/checks)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#623](https://github.com/tscircuit/checks/pull/623) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | This PR modifies the via rule in checkPcbTraceSelfShorts to correctly handle right-angle entries into a traces own via, preventing false self-short errors. It includes relevant tests that pass, demonstrating the fixs effectiveness. |

<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#628](https://github.com/tscircuit/checks/pull/628) | 🐌 Tiny | ShiboSoftwareDev | This PR enhances the PCB trace self-short detection by accurately identifying bypasses in copper contact around vias. It introduces comprehensive tests that validate the new behavior, ensuring that previously missed shorts are now detected. The changes significantly improve the checkers accuracy, impacting the overall reliability of PCB designs. |
| [#627](https://github.com/tscircuit/checks/pull/627) | 🐌 Tiny | ShiboSoftwareDev | This PR reproduces a missed self-short in a PCB design, asserting the current false negative with relevant checks. It includes tests that validate the geometry and routing checks, ensuring comprehensive coverage of the issue. The snapshot confirms the reproduction of the bug without fixing it, making it easier for future resolution. |
| [#622](https://github.com/tscircuit/checks/pull/622) | 🐌 Tiny | ShiboSoftwareDev | This PR reproduces a false self-short in a DDR clock routing scenario, demonstrating a critical issue in the PCB trace routing logic. The tests include focused assertions that validate the reproduction of the bug and its visual representation, ensuring relevant regression coverage. The snapshots confirm the behavior of the routing error. |

</details>

### [tscircuit/circuit-json-to-spice](https://github.com/tscircuit/circuit-json-to-spice)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#114](https://github.com/tscircuit/circuit-json-to-spice/pull/114) | 🐌 Tiny | GokulPandi-M | This PR reproduces a bug where potentiometers are omitted in SPICE exports, leading to incorrect simulation results. The test checks the feedback voltage with a potentiometer and asserts expected values against actual outputs. The relevant assertion is expect(feedbackVolts).toMatchInlineSnapshot. |

</details>

### [tscircuit/motorcontrol](https://github.com/tscircuit/motorcontrol)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#66](https://github.com/tscircuit/motorcontrol/pull/66) | 🐙 Minor | ⭐⭐ | seveibar | This PR adds native firmware for the NEMA23 WAGO Rev N controller, introducing a flashable RP2040 image with enhanced motor control capabilities. It includes comprehensive testing and verification of the firmwares functionality, ensuring proper voltage selection and motor operation. |

### [tscircuit/probe-robot-arm](https://github.com/tscircuit/probe-robot-arm)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#2](https://github.com/tscircuit/probe-robot-arm/pull/2) | 🐙 Minor | ⭐⭐ | seveibar | This PR modifies the geometry of the Rigid Base 3 Z cage to improve support generation during 3D printing, resulting in zero support extrusion in tests. It includes comprehensive mechanical checks and a new slicing report, demonstrating significant improvements in printability and structural integrity. |

## Changes by Contributor

### [Abse2001](https://github.com/Abse2001)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#444](https://github.com/tscircuit/contribution-tracker/pull/444) | 🐳 Major | ⭐⭐⭐ | This PR updates the sponsorship payout structure based on weekly star medians, effective September 2026. It includes changes to the calculation logic and updates relevant tests and documentation. The impact is significant as it alters how contributors are compensated based on their contributions. |
| [#442](https://github.com/tscircuit/contribution-tracker/pull/442) | 🐙 Minor | ⭐⭐ | This PR enhances the API test workflow by adding a read-only preview of sponsorship payments, allowing users to see amounts before creating invoices. It includes comprehensive tests for various scenarios, ensuring accurate reporting of sponsorship statuses and amounts. |
| [#5920](https://github.com/tscircuit/cli/pull/5920) | 🐙 Minor | ⭐⭐ | This PR introduces an offline estimation feature for CircuitHubs assembled-board prices, allowing users to obtain quotes without needing an account or internet access. It provides detailed pricing for various board configurations and quantities, enhancing user experience significantly. |
| [#50](https://github.com/tscircuit/tscircuit-desktop/pull/50) | 🐙 Minor | ⭐⭐ | This PR introduces a per-file build timeline feature in the PCB viewer, enhancing user interaction with build data. It includes new components for displaying timelines and integrates with existing build processes, allowing users to scrub through build history. The implementation is supported by relevant tests for functionality. |

<details>
<summary>🐌 Tiny Contributions (12)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6679](https://github.com/tscircuit/tscircuit/pull/6679) | 🐌 Tiny | This PR updates the circuit-to-svg dependency to version 0.0.475, which includes enhancements for rendering solder paste under rounded pads. However, it does not introduce any new functionality or changes to the core implementation of the project itself. |
| [#441](https://github.com/tscircuit/contribution-tracker/pull/441) | 🐌 Tiny | Update Open Collective sponsorship profile links to resolve account verification issues in the workflow. |
| [#431](https://github.com/tscircuit/contribution-tracker/pull/431) | 🐌 Tiny | This PR refines contribution evaluation rules and updates sponsorship amounts, ensuring accurate assessments and capping monthly sponsorships. It includes tests for recalculating sponsorships and verifying contributor scores against CSV data. |
| [#1015](https://github.com/tscircuit/circuit-to-svg/pull/1015) | 🐌 Tiny | This PR updates the circuit-json dependency to version 0.0.565, which includes previous changes but does not introduce any new functionality or code changes in the repository. The typecheck passes, and PCB tests remain unchanged, indicating no impact on runtime behavior. |
| [#300](https://github.com/tscircuit/circuit-json-to-gerber/pull/300) | 🐌 Tiny | This PR enhances the solder paste export functionality by introducing rounded rectangle apertures, improving the accuracy of the Gerber output. The implementation is backed by updated snapshots that reflect the changes in the visual representation of the solder paste. |
| [#299](https://github.com/tscircuit/circuit-json-to-gerber/pull/299) | 🐌 Tiny | This PR reproduces a bug where rounded rect solder paste exports sharp stencil openings. It includes comprehensive tests that demonstrate the issue with relevant assertions and snapshots, ensuring that the behavior is correctly validated. The snapshots confirm the expected rounded openings in the Gerber output, addressing a known issue in the core repository. |
| [#298](https://github.com/tscircuit/circuit-json-to-gerber/pull/298) | 🐌 Tiny | This PR updates the circuit-json dependency to a newer version, which adds functionality for handling corner_radius in solder paste. However, there are no code changes or new implementations in this repository. The update does not provide any runtime benefits or fixes, and is purely a dependency bump. |
| [#5975](https://github.com/tscircuit/cli/pull/5975) | 🐌 Tiny | This PR updates the help text for the tsci quote estimate command to accurately reflect both JLCPCB and CircuitHub estimates. It includes new tests that verify the correctness of the help output and ensures that the command descriptions are clear and comprehensive. |
| [#360](https://github.com/tscircuit/kicad-to-circuit-json/pull/360) | 🐌 Tiny | This PR only updates the circuit-json dependency to version 0.0.565 without any code changes or runtime impact. The typecheck is clean, and the test suite fails the same tests as before, indicating no new functionality or fixes were introduced. |
| [#383](https://github.com/tscircuit/circuit-to-canvas/pull/383) | 🐌 Tiny | This PR reproduces a bug where the solder paste ignores the corner radius when drawn on the canvas. The test includes a focused assertion using toMatchPngSnapshot, demonstrating the issue with a visual snapshot of the output. The snapshot shows sharp paste instead of rounded, confirming the reproduction of the bug. |
| [#382](https://github.com/tscircuit/circuit-to-canvas/pull/382) | 🐌 Tiny | This PR updates the circuit-json dependency to version 0.0.565, which introduces a new feature for solder paste rendering. However, there are no code changes or new implementations in this repository. The update does not provide any runtime benefits or fixes. |
| [#384](https://github.com/tscircuit/circuit-to-canvas/pull/384) | 🐌 Tiny | This PR enhances the rendering of solder paste by incorporating a corner_radius parameter, allowing for rounded paste shapes that align with rounded pads. This change improves visual fidelity in PCB designs. |

</details>

### [tscircuitbot](https://github.com/tscircuitbot)


<details>
<summary>🐌 Tiny Contributions (74)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6680](https://github.com/tscircuit/tscircuit/pull/6680) | 🐌 Tiny | Automated version bump in package.json. |
| [#6677](https://github.com/tscircuit/tscircuit/pull/6677) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#6676](https://github.com/tscircuit/tscircuit/pull/6676) | 🐌 Tiny | Automated version bump in package.json. |
| [#6675](https://github.com/tscircuit/tscircuit/pull/6675) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#6674](https://github.com/tscircuit/tscircuit/pull/6674) | 🐌 Tiny | Automated version bump in package.json. |
| [#6673](https://github.com/tscircuit/tscircuit/pull/6673) | 🐌 Tiny | Automated package update with no implementation changes or new features introduced. |
| [#6672](https://github.com/tscircuit/tscircuit/pull/6672) | 🐌 Tiny | Automated version bump with no implementation changes or new features introduced. The PR does not demonstrate any runtime impact or relevant tests. |
| [#6671](https://github.com/tscircuit/tscircuit/pull/6671) | 🐌 Tiny | Automated package update for tscircuitcli version 0.1.2494. |
| [#6670](https://github.com/tscircuit/tscircuit/pull/6670) | 🐌 Tiny | This PR is a version bump for the package, which does not introduce any new functionality or changes to the runtime behavior of the codebase. It solely updates the version number in the package.json file without any implementation changes. |
| [#6669](https://github.com/tscircuit/tscircuit/pull/6669) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#6667](https://github.com/tscircuit/tscircuit/pull/6667) | 🐌 Tiny | Automated version bump in package.json. |
| [#6666](https://github.com/tscircuit/tscircuit/pull/6666) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#6665](https://github.com/tscircuit/tscircuit/pull/6665) | 🐌 Tiny | Automated version bump in package.json. |
| [#6664](https://github.com/tscircuit/tscircuit/pull/6664) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#6042](https://github.com/tscircuit/core/pull/6042) | 🐌 Tiny | Automated package update with no changes to runtime behavior or functionality. |
| [#6029](https://github.com/tscircuit/core/pull/6029) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#6181](https://github.com/tscircuit/tscircuit.com/pull/6181) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#6183](https://github.com/tscircuit/tscircuit.com/pull/6183) | 🐌 Tiny | Automated package update for tscircuitrunframe. |
| [#6182](https://github.com/tscircuit/tscircuit.com/pull/6182) | 🐌 Tiny | Automated package update for tscircuitrunframe version 0.0.3369. |
| [#6178](https://github.com/tscircuit/tscircuit.com/pull/6178) | 🐌 Tiny | Automated package update for tscircuitrunframe version 0.0.3368. |
| [#6177](https://github.com/tscircuit/tscircuit.com/pull/6177) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#6170](https://github.com/tscircuit/tscircuit.com/pull/6170) | 🐌 Tiny | Automated package update for tscircuitrunframe version 0.0.3365. |
| [#6175](https://github.com/tscircuit/tscircuit.com/pull/6175) | 🐌 Tiny | Automated package update for tscircuitrunframe. |
| [#6174](https://github.com/tscircuit/tscircuit.com/pull/6174) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#6173](https://github.com/tscircuit/tscircuit.com/pull/6173) | 🐌 Tiny | Automated package update for tscircuitrunframe. |
| [#6172](https://github.com/tscircuit/tscircuit.com/pull/6172) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#6169](https://github.com/tscircuit/tscircuit.com/pull/6169) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#6167](https://github.com/tscircuit/tscircuit.com/pull/6167) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#6166](https://github.com/tscircuit/tscircuit.com/pull/6166) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#6168](https://github.com/tscircuit/tscircuit.com/pull/6168) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#6210](https://github.com/tscircuit/eval/pull/6210) | 🐌 Tiny | Automated version bump with no implementation changes or new features introduced. |
| [#6209](https://github.com/tscircuit/eval/pull/6209) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. The PR only updates dependencies without introducing any new features or fixes. |
| [#6205](https://github.com/tscircuit/eval/pull/6205) | 🐌 Tiny | Automated version bump with no implementation changes or new features introduced. |
| [#6204](https://github.com/tscircuit/eval/pull/6204) | 🐌 Tiny | Automated package update with no changes to runtime behavior or functionality. |
| [#6202](https://github.com/tscircuit/eval/pull/6202) | 🐌 Tiny | Automated version bump with no implementation changes or new features introduced. The PR only updates the package version in package.json, which does not contribute to the projects functionality or runtime behavior. |
| [#6201](https://github.com/tscircuit/eval/pull/6201) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. The PR only updates dependencies without introducing any new features or fixes. |
| [#6199](https://github.com/tscircuit/eval/pull/6199) | 🐌 Tiny | Automated version bump in package.json. |
| [#6198](https://github.com/tscircuit/eval/pull/6198) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#6195](https://github.com/tscircuit/eval/pull/6195) | 🐌 Tiny | Automated version bump with no implementation changes or new features introduced. The PR only updates the package version in package.json. |
| [#6194](https://github.com/tscircuit/eval/pull/6194) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. The PR only updates dependencies without introducing any new features or fixes. |
| [#6192](https://github.com/tscircuit/eval/pull/6192) | 🐌 Tiny | Automated version bump in package.json. |
| [#6191](https://github.com/tscircuit/eval/pull/6191) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#6602](https://github.com/tscircuit/runframe/pull/6602) | 🐌 Tiny | Automated version bump with no implementation changes or new features introduced. |
| [#6601](https://github.com/tscircuit/runframe/pull/6601) | 🐌 Tiny | Automated package update for circuit-json-to-kicad. |
| [#6599](https://github.com/tscircuit/runframe/pull/6599) | 🐌 Tiny | Automated version bump with no implementation changes or new features introduced. |
| [#6598](https://github.com/tscircuit/runframe/pull/6598) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#6596](https://github.com/tscircuit/runframe/pull/6596) | 🐌 Tiny | Automated version bump with no implementation changes or new features introduced. |
| [#6595](https://github.com/tscircuit/runframe/pull/6595) | 🐌 Tiny | Automated package update for tscircuiteval version 0.0.1876. |
| [#6594](https://github.com/tscircuit/runframe/pull/6594) | 🐌 Tiny | Automated package update for circuit-json-to-gerber dependency. |
| [#6592](https://github.com/tscircuit/runframe/pull/6592) | 🐌 Tiny | Automated package update with no implementation changes or new features introduced. |
| [#6591](https://github.com/tscircuit/runframe/pull/6591) | 🐌 Tiny | Automated version bump with no implementation changes or new features introduced. |
| [#6590](https://github.com/tscircuit/runframe/pull/6590) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#6588](https://github.com/tscircuit/runframe/pull/6588) | 🐌 Tiny | Automated version bump with no implementation changes or new features introduced. No runtime behavior altered, and no relevant tests or snapshots provided to demonstrate impact. |
| [#6587](https://github.com/tscircuit/runframe/pull/6587) | 🐌 Tiny | Automated package update for circuit-json-to-gerber. |
| [#6586](https://github.com/tscircuit/runframe/pull/6586) | 🐌 Tiny | Automated version bump with no implementation changes or new features introduced. No runtime behavior is altered, and no relevant tests or snapshots are provided to demonstrate impact. |
| [#6585](https://github.com/tscircuit/runframe/pull/6585) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#6584](https://github.com/tscircuit/runframe/pull/6584) | 🐌 Tiny | Automated version bump with no implementation changes or new features introduced. |
| [#6583](https://github.com/tscircuit/runframe/pull/6583) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#6593](https://github.com/tscircuit/runframe/pull/6593) | 🐌 Tiny | Automated version bump with no implementation changes or new features introduced. |
| [#5972](https://github.com/tscircuit/cli/pull/5972) | 🐌 Tiny | Automated version bump with no implementation changes or new features introduced. |
| [#5969](https://github.com/tscircuit/cli/pull/5969) | 🐌 Tiny | Automated version bump for the package without any implementation changes or new features. |
| [#5968](https://github.com/tscircuit/cli/pull/5968) | 🐌 Tiny | Automated version bump with no implementation changes or new features introduced. |
| [#5964](https://github.com/tscircuit/cli/pull/5964) | 🐌 Tiny | Automated version bump with no implementation changes or new features introduced. |
| [#3048](https://github.com/tscircuit/svg.tscircuit.com/pull/3048) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#3047](https://github.com/tscircuit/svg.tscircuit.com/pull/3047) | 🐌 Tiny | Automated package update with no new implementation or functionality changes. |
| [#3046](https://github.com/tscircuit/svg.tscircuit.com/pull/3046) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#3043](https://github.com/tscircuit/svg.tscircuit.com/pull/3043) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#3042](https://github.com/tscircuit/svg.tscircuit.com/pull/3042) | 🐌 Tiny | Automated package update with no new implementation or runtime changes. |
| [#3044](https://github.com/tscircuit/svg.tscircuit.com/pull/3044) | 🐌 Tiny | Automated package update with no new implementation or functionality introduced. |
| [#1499](https://github.com/tscircuit/schematic-trace-solver/pull/1499) | 🐌 Tiny | This PR updates the version number in package.json to v0.0.253. It does not introduce any new functionality or changes to the runtime behavior of the code. The change is purely administrative and does not impact the projects functionality. |
| [#123](https://github.com/tscircuit/test-github-automerge/pull/123) | 🐌 Tiny | Automated package update for tscircuitcircuit-json-util from version 0.0.135 to 0.0.136. |
| [#985](https://github.com/tscircuit/circuit-json-to-kicad/pull/985) | 🐌 Tiny | Automated version bump for the package without any implementation changes or new features. |
| [#385](https://github.com/tscircuit/circuit-to-canvas/pull/385) | 🐌 Tiny | Automated version bump with no implementation changes or new features introduced. |
| [#33](https://github.com/tscircuit/dogbone-solver/pull/33) | 🐌 Tiny | Automated version bump for the package without any implementation changes or new features. |

</details>

### [rushabhcodes](https://github.com/rushabhcodes)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#5894](https://github.com/tscircuit/core/pull/5894) | 🐙 Minor | ⭐⭐ | This PR fixes the initialization of via ports in four-layer boards, ensuring correct connections are established after board attachment. It updates the relevant SVG snapshot to reflect the routed connection and maintains existing regression tests. |

<details>
<summary>🐌 Tiny Contributions (14)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#1087](https://github.com/tscircuit/props/pull/1087) | 🐌 Tiny | Adds optional cornerRadius to rectangular solder-paste props with comprehensive tests for parsing and validation. |
| [#6061](https://github.com/tscircuit/core/pull/6061) | 🐌 Tiny | This PR updates a dependency in the package.json file for the circuit-json-to-altium library. It does not introduce any new functionality or changes to the runtime behavior of the application. The validation process mentioned is a smoke check, which does not provide evidence of relevant regression tests or substantial impact. |
| [#6060](https://github.com/tscircuit/core/pull/6060) | 🐌 Tiny | This PR updates the dependency circuit-json-to-kicad from version 0.0.272 to 0.0.283. It does not introduce any new functionality or changes to the runtime behavior of the codebase. The validation indicates successful installation and passing tests, but these do not demonstrate any relevant regression coverage. |
| [#435](https://github.com/tscircuit/contribution-tracker/pull/435) | 🐌 Tiny | This PR enhances the resilience of the GitHub API integration by implementing a retry mechanism for transient 504 errors, improving reliability in contribution overview runs. It includes comprehensive tests that validate the retry logic and error handling. |
| [#1013](https://github.com/tscircuit/circuit-to-svg/pull/1013) | 🐌 Tiny | This PR enhances the rendering of rectangular solder paste apertures by incorporating a corner_radius feature, allowing for rounded corners in SVG outputs. It converts previously failing tests into passing ones, ensuring robust regression coverage for the new functionality. |
| [#1012](https://github.com/tscircuit/circuit-to-svg/pull/1012) | 🐌 Tiny | This PR reproduces a bug where rectangular solder paste apertures ignore the optional corner radius. It adds comprehensive tests with SVG snapshots to demonstrate the issue, but does not include a fix. The reproduction is thorough, with 12 failing tests indicating the missing functionality. |
| [#5957](https://github.com/tscircuit/cli/pull/5957) | 🐌 Tiny | This PR enhances the export functionality to write native Altium documents, improving the output paths and handling of various file types. It includes comprehensive tests that validate the new behavior, ensuring correct binary signatures and error handling for unsupported formats. |
| [#5956](https://github.com/tscircuit/cli/pull/5956) | 🐌 Tiny | This PR reproduces a bug related to Altium ZIP output, providing a comprehensive test that captures the failure in the output container format. The snapshot records the actual output and its structure, demonstrating relevant coverage. The reproduction does not include a fix but sets the stage for future resolution. |
| [#983](https://github.com/tscircuit/circuit-json-to-kicad/pull/983) | 🐌 Tiny | This PR enhances the solder paste library by including corner radius in the naming convention, preventing potential collisions with square apertures. It introduces a focused test that validates the naming distinction between rounded and sharp geometries, ensuring accurate library links. |
| [#982](https://github.com/tscircuit/circuit-json-to-kicad/pull/982) | 🐌 Tiny | This PR reproduces a bug where rounded and square solder paste apertures with identical dimensions receive the same KiCad library link. It adds a failing regression test and a labeled SVG snapshot to demonstrate the issue. The snapshot validates the rendering of the KiCad output, but the actual fix is not included in this PR. |
| [#388](https://github.com/tscircuit/kicad-to-circuit-json/pull/388) | 🐌 Tiny | This PR reproduces a bug where KiCad roundrect solder paste loses its corner radius, providing a comprehensive test that asserts the expected behavior. The test includes a labeled SVG snapshot and demonstrates the existing failure without requiring a fix. The relevant assertions include a failing test and a snapshot for visual verification. |
| [#389](https://github.com/tscircuit/kicad-to-circuit-json/pull/389) | 🐌 Tiny | This PR fixes the handling of KiCad roundrect paste apertures, ensuring they retain their corner radius during conversion. It includes relevant tests that validate the changes, including a visual snapshot update and checks for specific aperture shapes. |
| [#236](https://github.com/tscircuit/circuit-json-to-altium/pull/236) | 🐌 Tiny | This PR reproduces a failure in exporting PCB annotations for the TI PMP22712 board due to a missing component reference. It introduces comprehensive tests that assert the expected behavior and captures the failure in a snapshot. The production code remains unchanged, and the regression tests verify the existing functionality without introducing new implementation. |
| [#237](https://github.com/tscircuit/circuit-json-to-altium/pull/237) | 🐌 Tiny | This PR fixes the export of standalone imported PCB annotations for the TI PMP22712 board, addressing a critical issue where reserved owner IDs were treated as missing components. It includes implementation changes and updates to expected snapshots, ensuring proper handling of annotations without creating dummy components. |

</details>

### [0hmX](https://github.com/0hmX)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#179](https://github.com/tscircuit/signal-integrity-pipeline/pull/179) | 🐳 Major | ⭐⭐⭐ | This PR optimizes edge reference calculations by skipping unnecessary pours, resulting in significant performance improvements for various board configurations. The tests confirm that the output remains byte-identical, demonstrating the correctness of the changes. |
| [#5963](https://github.com/tscircuit/cli/pull/5963) | 🐙 Minor | ⭐⭐ | This PR enhances autorouter diagnostics by printing the hardest connections during long-running autorouter runs, improving visibility into performance issues. It includes tests that validate the new logging behavior for both long-running and quick runs. |
| [#196](https://github.com/tscircuit/signal-integrity-pipeline/pull/196) | 🐙 Minor | ⭐⭐ | This PR introduces a significant change to the ChannelNetlistSolver by appending a starting-guess line for each driven IBIS pad, improving the solvers ability to handle initial drive states. The changes lead to faster convergence in simulations and improved performance on real boards, demonstrating substantial runtime benefits. |
| [#180](https://github.com/tscircuit/signal-integrity-pipeline/pull/180) | 🐙 Minor | ⭐⭐ | This PR enhances error reporting for overlapping conductors in cross-section geometry by specifying which conductors overlap and their dimensions. The change improves debugging for extraction failures, providing clearer output for users. |

<details>
<summary>🐌 Tiny Contributions (13)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#1080](https://github.com/tscircuit/props/pull/1080) | 🐌 Tiny | This PR introduces support for through_pad points in saved trace paths, enhancing the routing capabilities of the circuit design. It includes a focused test that verifies the normalization of through-pad geometry and checks layer continuity, demonstrating relevant coverage. |
| [#1081](https://github.com/tscircuit/props/pull/1081) | 🐌 Tiny | This PR updates the circuit-json dependency to resolve installation issues caused by version mismatches. However, it does not introduce any new functionality or changes to the runtime behavior of the codebase. The changes are purely dependency updates without any substantive impact on the project. |
| [#5969](https://github.com/tscircuit/core/pull/5969) | 🐌 Tiny | This PR saves existing copper crossings as through-pad points, enhancing the autorouting functionality. It modifies the PCB snapshot to reflect saved paths and successful exports, improving the routing process. The relevant assertion is the updated PCB snapshot, demonstrating the change in behavior. |
| [#5968](https://github.com/tscircuit/core/pull/5968) | 🐌 Tiny | This PR reproduces a routing failure involving two manually placed vias, demonstrating the issue with a focused test case. The test captures the failure to save the route and includes relevant assertions. The snapshot evidence shows the routing issue clearly, fulfilling the reproduction criteria without requiring a fix. |
| [#5965](https://github.com/tscircuit/cli/pull/5965) | 🐌 Tiny | This PR removes outdated signal-integrity tests that are no longer applicable due to changes in the core pipeline. The tests were failing due to the removal of the pcb_spice engine. No new functionality or fixes are introduced, only obsolete tests are deleted. |
| [#5952](https://github.com/tscircuit/cli/pull/5952) | 🐌 Tiny | This PR updates dependencies for tscircuit and circuit-json, ensuring compatibility and fixing issues with TSX rendering and analog simulation. However, it does not introduce any new functionality or significant changes to runtime behavior. |
| [#5947](https://github.com/tscircuit/cli/pull/5947) | 🐌 Tiny | This PR migrates the simulate command to the routed signal integrity pipeline, enhancing the simulation process by integrating new functionalities and improving error handling. It introduces significant changes to the runtime behavior of the simulation process. |
| [#191](https://github.com/tscircuit/signal-integrity-pipeline/pull/191) | 🐌 Tiny | This PR enhances via capacitance calculations by incorporating reference-plane openings, improving accuracy in circuit simulations. It introduces new functionality for handling plane antipads and validates the changes with focused tests, including assertions on capacitance values. |
| [#190](https://github.com/tscircuit/signal-integrity-pipeline/pull/190) | 🐌 Tiny | This PR reproduces a bug related to capacitance across antipad sizes with a focused test that captures the expected behavior using an inline snapshot. The reproduction is comprehensive and aids in addressing the existing issue, but no implementation fix is included. |
| [#188](https://github.com/tscircuit/signal-integrity-pipeline/pull/188) | 🐌 Tiny | This PR updates the tscircuitibis-to-spice dependency to fix a timestep issue in a real 4-layer board simulation, allowing it to pass without errors. The change improves runtime behavior by addressing a critical crosstalk analysis failure, demonstrated by successful tests on the real board deck. |
| [#181](https://github.com/tscircuit/signal-integrity-pipeline/pull/181) | 🐌 Tiny | This PR reproduces a bug related to the handling of rotated pill pads in the routing transitions, demonstrating the failure with a comprehensive test. The test checks the capacitance estimation for rotated pill pads, which previously resulted in an unsupported error. The reproduction is thorough and includes relevant assertions. |
| [#182](https://github.com/tscircuit/signal-integrity-pipeline/pull/182) | 🐌 Tiny | This PR fixes the computation of pad areas for various pad shapes in the routing transitions, ensuring accurate area calculations for pill and rotated_pill shapes. The test now passes, confirming the implementation works as intended. |
| [#178](https://github.com/tscircuit/signal-integrity-pipeline/pull/178) | 🐌 Tiny | This PR reproduces a performance issue with edge-reference extraction in copper geometry, demonstrating a significant slowdown in extraction time. The test asserts that extraction completes under 5 seconds with 229 sections, and includes a visual snapshot for verification. |

</details>

### [AnasSarkiz](https://github.com/AnasSarkiz)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#301](https://github.com/tscircuit/bus-lanes-solver/pull/301) | 🐳 Major | ⭐⭐⭐ | This PR enhances the bus routing algorithm by allowing the solver to plan the next bus while routing the current one, ensuring that pad escapes are preserved for later phases. This results in improved routing outcomes, as evidenced by the successful routing of all nets on the A13 board, which previously failed to route all connections. |
| [#52](https://github.com/tscircuit/tscircuit-desktop/pull/52) | 🐳 Major | ⭐⭐⭐ | This PR introduces a new tab for PCB placement in the Desktop application, allowing users to edit placements without losing their progress when switching tabs. It includes tests that verify the functionality of the new tab and its interactions with the PCB and 3D views. |

<details>
<summary>🐌 Tiny Contributions (5)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6030](https://github.com/tscircuit/core/pull/6030) | 🐌 Tiny | This PR enhances the autorouting process by allowing the router to carry forward a planned route for the next request, improving routing efficiency across phases. The test demonstrates this functionality with a focused assertion on the planned route handoff. |
| [#6032](https://github.com/tscircuit/core/pull/6032) | 🐌 Tiny | This PR addresses a specific issue with the NEMA8 PCB snapshot by showing an unconnected TVS ground pad. The test fails on main due to a change in the PCB snapshot, which is now correctly asserting the lack of a GND trace. The relevant assertion is the snapshot comparison, which demonstrates the change. |
| [#300](https://github.com/tscircuit/bus-lanes-solver/pull/300) | 🐌 Tiny | This PR reproduces a bug where the A13 RAM bytes leave a pad without an escape, demonstrated by a comprehensive test that checks the routing behavior. The test asserts the expected sealed pad and includes a visual snapshot of the issue. However, it does not include a fix for the bug itself, as that is addressed in a subsequent PR. |
| [#47](https://github.com/tscircuit/tscircuit-desktop/pull/47) | 🐌 Tiny | This PR integrates the official Placement editor package into the tscircuit desktop application, enhancing its functionality by loading the editor on demand and removing outdated setup processes. It includes 28 script tests and passes a production build, demonstrating successful integration. |
| [#7](https://github.com/tscircuit/3d-viewer-placement-editor/pull/7) | 🐌 Tiny | This PR adds a GitHub Actions workflow for publishing the Placement editor to GitHub Packages, enabling downstream projects to install it. It includes installation, type-checking, testing, and building steps, but does not change runtime behavior or introduce new functionality. |

</details>

### [MustafaMulla29](https://github.com/MustafaMulla29)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#384](https://github.com/tscircuit/kicad-to-circuit-json/pull/384) | 🐙 Minor | ⭐⭐ | This PR fixes the rendering of KiCad pin graphic styles during schematic import, ensuring that pins are drawn with the correct marks (e.g., inverted bubbles, clock triangles). |

<details>
<summary>🐌 Tiny Contributions (21)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6028](https://github.com/tscircuit/core/pull/6028) | 🐌 Tiny | This PR updates the kicad-to-circuit-json and kicadts dependencies to newer versions. However, it does not introduce any new functionality or changes to the runtime behavior of the core code. The tests only cover board and footprint conversions, which remain unchanged. No relevant regression tests or snapshots are demonstrated. |
| [#1497](https://github.com/tscircuit/schematic-trace-solver/pull/1497) | 🐌 Tiny | This PR fixes the positioning of anchored labels in relation to inline terminal stubs, ensuring that labels are pushed away correctly to avoid overlap. The change is validated by a comprehensive test that checks label placements and collisions, demonstrating relevant regression coverage with a snapshot. |
| [#1496](https://github.com/tscircuit/schematic-trace-solver/pull/1496) | 🐌 Tiny | This PR introduces a reproduction test for a bug where a rail symbol blocks an inline label on a pin. The test checks that the solver completes successfully and includes a snapshot of the current behavior. However, it does not fix the underlying issue, as the actual fix is in a subsequent PR. |
| [#1494](https://github.com/tscircuit/schematic-trace-solver/pull/1494) | 🐌 Tiny | This PR introduces a new candidate phase for net label positioning, allowing labels to turn around beside pins instead of crossing other nets. It improves the routing logic, ensuring that labels do not interfere with existing traces, which enhances the overall functionality of the schematic solver. |
| [#1493](https://github.com/tscircuit/schematic-trace-solver/pull/1493) | 🐌 Tiny | This PR reproduces the USB-PD motherboard power input sheet with a comprehensive test that checks solver completion and snapshots the result. However, it does not assert on specific routing defects, limiting its impact. The relevant assertion is toMatchSolverSnapshot, but the absence of specific defect assertions means it lacks full regression coverage. |
| [#378](https://github.com/tscircuit/kicad-to-circuit-json/pull/378) | 🐌 Tiny | This PR fixes how KiCad sheet fields are written and colored to match KiCads output, enhancing the accuracy of the import process. It includes new utility functions and tests to ensure the correct rendering of sheet properties. |
| [#369](https://github.com/tscircuit/kicad-to-circuit-json/pull/369) | 🐌 Tiny | This PR reproduces a bug where visible KiCad symbol fields are missing from the schematic import. It adds a test that demonstrates the issue without providing a fix. The test includes assertions to check for the presence of specific fields and their colors, but no implementation changes are made in this PR. |
| [#391](https://github.com/tscircuit/kicad-to-circuit-json/pull/391) | 🐌 Tiny | This PR redraws the repro18 snapshot to include the pin graphic style marks, specifically adding a bubble to the inverted enable pin as per KiCads representation. The change is visual and does not alter runtime behavior or introduce new functionality. |
| [#380](https://github.com/tscircuit/kicad-to-circuit-json/pull/380) | 🐌 Tiny | This PR fixes the symbol drawing issue in KiCad by allowing the converter to look up symbols by their nickname (lib_name) first, improving the accuracy of symbol representation in the import process. It updates the relevant test to reflect this change. |
| [#376](https://github.com/tscircuit/kicad-to-circuit-json/pull/376) | 🐌 Tiny | This PR fixes the import of centered KiCad text by correcting the anchor name from center_center to center, ensuring proper alignment in Circuit JSON. It introduces a new utility function for anchor determination and updates tests to reflect these changes, enhancing the accuracy of text rendering in schematic imports. |
| [#374](https://github.com/tscircuit/kicad-to-circuit-json/pull/374) | 🐌 Tiny | This PR enhances the import functionality by ensuring that all visible KiCad symbol fields are drawn correctly, matching KiCads rendering. It introduces a new utility for determining text color based on visibility and user-defined settings, improving the accuracy of symbol representation in the import process. |
| [#371](https://github.com/tscircuit/kicad-to-circuit-json/pull/371) | 🐌 Tiny | This PR reproduces a bug where KiCad symbols with a lib_name are incorrectly rendered as boxes or not at all during import. It adds a test that captures this issue with a side-by-side snapshot of the expected vs actual rendering, demonstrating the failure without providing a fix. |
| [#368](https://github.com/tscircuit/kicad-to-circuit-json/pull/368) | 🐌 Tiny | This PR reproduces a bug where a centered KiCad note is incorrectly imported due to an unsupported anchor name in Circuit JSON. It includes a snapshot test comparing the KiCad drawing with the import, demonstrating the issue clearly. |
| [#370](https://github.com/tscircuit/kicad-to-circuit-json/pull/370) | 🐌 Tiny | This PR reproduces a bug where KiCad sheet file names are imported without the File:  prefix. It includes a comprehensive test that compares the imported fields against KiCads output, demonstrating the differences in text and color. The test uses toMatchSvgSnapshot for visual verification, but the implementation fix is not included in this PR. |
| [#373](https://github.com/tscircuit/kicad-to-circuit-json/pull/373) | 🐌 Tiny | This PR reproduces a bug where KiCad pin graphic styles are drawn incorrectly as plain lines instead of their respective styles. It includes a comprehensive test that compares the imported schematic with KiCads output, demonstrating the issue clearly. The test uses toMatchSvgSnapshot and test.failing to highlight the discrepancies, ensuring relevant regression coverage. |
| [#356](https://github.com/tscircuit/kicad-to-circuit-json/pull/356) | 🐌 Tiny | This PR adds functionality to import silkscreen rectangles and polygons from KiCad into Circuit JSON, enhancing the representation of boards like the Arduino Uno. It includes tests that verify the correct number of shapes are imported and displayed, demonstrating a significant improvement in the import process. |
| [#354](https://github.com/tscircuit/kicad-to-circuit-json/pull/354) | 🐌 Tiny | This PR fixes the font size of imported KiCad schematic text to match the size drawn by KiCad, improving text visibility and consistency. It includes tests that confirm the correct font size is applied, ensuring that all schematic texts are rendered accurately. |
| [#350](https://github.com/tscircuit/kicad-to-circuit-json/pull/350) | 🐌 Tiny | This PR reproduces a bug where KiCad schematic text is imported smaller than intended. It includes a snapshot test comparing the imported text sizes against KiCads rendering, demonstrating the issue. The test fails on 11 of 12 texts, indicating a significant discrepancy in font sizes. The snapshot provides visual evidence of the problem. |
| [#349](https://github.com/tscircuit/kicad-to-circuit-json/pull/349) | 🐌 Tiny | This PR reproduces a bug where KiCad board silkscreen rectangles and polygons are not imported. It includes a comprehensive test that compares the imported shapes against the expected shapes from KiCad, demonstrating the existing failure. The test uses test.failing to keep the PR green, indicating the issue is known but not yet fixed. |
| [#352](https://github.com/tscircuit/kicad-to-circuit-json/pull/352) | 🐌 Tiny | This PR fixes the import of multi-unit symbols in KiCad by ensuring that the unit letter is correctly displayed behind the reference on sub-sheets, aligning the output with KiCads behavior. It includes tests that validate this functionality. |
| [#351](https://github.com/tscircuit/kicad-to-circuit-json/pull/351) | 🐌 Tiny | This PR reproduces a bug where multi-unit symbols in KiCad are not correctly referenced on sub-sheets. It includes a snapshot test comparing the output of the import against KiCads rendering, demonstrating the issue. The test fails without the fix, indicating a relevant regression case. |

</details>

### [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#623](https://github.com/tscircuit/checks/pull/623) | 🐙 Minor | ⭐⭐ | This PR modifies the via rule in checkPcbTraceSelfShorts to correctly handle right-angle entries into a traces own via, preventing false self-short errors. It includes relevant tests that pass, demonstrating the fixs effectiveness. |

<details>
<summary>🐌 Tiny Contributions (7)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6002](https://github.com/tscircuit/core/pull/6002) | 🐌 Tiny | This PR updates the bus-lanes solver dependency to version 0.0.70, which includes improvements for length-only pairs. The change does not introduce new functionality or runtime behavior in the core implementation, as it solely updates an external dependency. |
| [#628](https://github.com/tscircuit/checks/pull/628) | 🐌 Tiny | This PR enhances the PCB trace self-short detection by accurately identifying bypasses in copper contact around vias. It introduces comprehensive tests that validate the new behavior, ensuring that previously missed shorts are now detected. The changes significantly improve the checkers accuracy, impacting the overall reliability of PCB designs. |
| [#627](https://github.com/tscircuit/checks/pull/627) | 🐌 Tiny | This PR reproduces a missed self-short in a PCB design, asserting the current false negative with relevant checks. It includes tests that validate the geometry and routing checks, ensuring comprehensive coverage of the issue. The snapshot confirms the reproduction of the bug without fixing it, making it easier for future resolution. |
| [#622](https://github.com/tscircuit/checks/pull/622) | 🐌 Tiny | This PR reproduces a false self-short in a DDR clock routing scenario, demonstrating a critical issue in the PCB trace routing logic. The tests include focused assertions that validate the reproduction of the bug and its visual representation, ensuring relevant regression coverage. The snapshots confirm the behavior of the routing error. |
| [#6179](https://github.com/tscircuit/tscircuit.com/pull/6179) | 🐌 Tiny | This PR introduces a new power-designer page that allows users to select published configurations based on input voltage range, output voltage, and load. It includes comprehensive tests for registry package discovery and matching power references, demonstrating significant functionality without altering existing components. |
| [#31](https://github.com/tscircuit/dogbone-solver/pull/31) | 🐌 Tiny | This PR introduces a new feature allowing pads without a legal via site to remain unassigned, enhancing the routing process. It includes tests that validate the new behavior, demonstrating relevant coverage through assertions on the output and unassigned connection names. |
| [#30](https://github.com/tscircuit/dogbone-solver/pull/30) | 🐌 Tiny | This PR reproduces a bug where a single pad without a via site prevents the solver from generating dogbones for any pads. It includes a focused test that asserts the expected failure behavior and captures the relevant SVG snapshot. |

</details>

### [GokulPandi-M](https://github.com/GokulPandi-M)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#114](https://github.com/tscircuit/circuit-json-to-spice/pull/114) | 🐌 Tiny | This PR reproduces a bug where potentiometers are omitted in SPICE exports, leading to incorrect simulation results. The test checks the feedback voltage with a potentiometer and asserts expected values against actual outputs. The relevant assertion is expect(feedbackVolts).toMatchInlineSnapshot. |

</details>

### [seveibar](https://github.com/seveibar)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#66](https://github.com/tscircuit/motorcontrol/pull/66) | 🐙 Minor | ⭐⭐ | This PR adds native firmware for the NEMA23 WAGO Rev N controller, introducing a flashable RP2040 image with enhanced motor control capabilities. It includes comprehensive testing and verification of the firmwares functionality, ensuring proper voltage selection and motor operation. |
| [#2](https://github.com/tscircuit/probe-robot-arm/pull/2) | 🐙 Minor | ⭐⭐ | This PR modifies the geometry of the Rigid Base 3 Z cage to improve support generation during 3D printing, resulting in zero support extrusion in tests. It includes comprehensive mechanical checks and a new slicing report, demonstrating significant improvements in printability and structural integrity. |

### [imrishabh18](https://github.com/imrishabh18)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#43](https://github.com/tscircuit/tscircuit-desktop/pull/43) | 🐳 Major | ⭐⭐⭐ | This PR adds a Placement tab to the circuit preview, enhancing user interaction with PCB designs. It integrates the placement editor, allowing users to edit and preserve changes across tabs. The implementation includes relevant tests for the new functionality, ensuring that the addition does not break existing features. |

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
