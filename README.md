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

# Contribution Overview 2026-12-15

The current week is shown below. There are 3 major sections:

- [Contributor Overview](#contributor-overview)
- [PRs by Repository](#prs-by-repository)
- [PRs by Contributor](#changes-by-contributor)
- [Scoring & Sponsorship Details](/docs/sponsorship-calculation-explanation.md)

## PRs by Repository

```mermaid
pie
    "tscircuit/tscircuit" : 10
    "tscircuit/circuit-json" : 2
    "tscircuit/runframe" : 2
    "tscircuit/svg.tscircuit.com" : 4
    "tscircuit/tscircuit-autorouter" : 5
    "tscircuit/circuit-json-to-kicad" : 3
    "tscircuit/core" : 3
    "tscircuit/docs" : 1
    "tscircuit/signal-integrity-pipeline" : 3
    "tscircuit/tscircuit-pullrequest-deterministic-checks" : 1
    "tscircuit/bga-escape-routing-solver" : 1
    "tscircuit/product-handbook" : 1
    "tscircuit/length-matching-solver" : 2
    "tscircuit/jlcpcb-manufacturing-specs" : 1
    "tscircuit/tscircuit-desktop" : 3
    "tscircuit/bus-lanes-solver" : 2
```

## Contributor Overview

| Contributor | 🐳 Major | 🐙 Minor | 🐌 Tiny | Score | ⭐ |
|-------------|---------|---------|---------|-------|-----|
| [ShiboSoftwareDev](#ShiboSoftwareDev) | 0 | 1 | 6 | 8.5 | ⭐ |
| [MustafaMulla29](#MustafaMulla29) | 0 | 0 | 4 | 5 | ⭐ |
| [0hmX](#0hmX) | 0 | 0 | 4 | 4.5 | ⭐ |
| [imrishabh18](#imrishabh18) | 0 | 0 | 2 | 3 |  |
| [Abse2001](#Abse2001) | 0 | 0 | 4 | 3 |  |
| [AnasSarkiz](#AnasSarkiz) | 0 | 0 | 2 | 2.5 |  |
| [tscircuitbot](#tscircuitbot) | 0 | 0 | 0 | 0 |  |

## Staff Pass Ratio (SPR)

| Contributor | Reviewed PRs | Rejections | Approvals | SPR |
|-------------|--------------|------------|-----------|-----|
| [ShiboSoftwareDev](#ShiboSoftwareDev) | 1 | 0 | 1 | 100.0% |

<details>
<summary>ShiboSoftwareDev SPR PRs (1)</summary>

- [#6259](https://github.com/tscircuit/core/pull/6259) fix: recover bottom-side pin-1 frame for fabrication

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
| [0hmX](#0hmX) | 5 | 3 | 0 | 8 | 0 | 34 | 5 | 0 |
| [3more102](#3more102) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [850236771wl-source](#850236771wl-source) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [Abse2001](#Abse2001) | 4 | 4 | 0 | 0 | 0 | 10 | 5 | 0 |
| [AnasSarkiz](#AnasSarkiz) | 1 | 1 | 0 | 1 | 0 | 5 | 2 | 0 |
| [bekazuro](#bekazuro) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [FranprzDev](#FranprzDev) | 0 | 0 | 0 | 0 | 0 | 11 | 0 | 0 |
| [gaoyangwolf-star](#gaoyangwolf-star) | 0 | 0 | 0 | 0 | 0 | 12 | 0 | 0 |
| [imrishabh18](#imrishabh18) | 1 | 0 | 0 | 3 | 0 | 8 | 2 | 0 |
| [kholid749](#kholid749) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [MoAccelerator](#MoAccelerator) | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [MustafaMulla29](#MustafaMulla29) | 2 | 2 | 0 | 1 | 0 | 13 | 4 | 0 |
| [mutizumi-netizen](#mutizumi-netizen) | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [potatameister](#potatameister) | 0 | 0 | 0 | 0 | 0 | 12 | 0 | 0 |
| [seveibar](#seveibar) | 0 | 0 | 0 | 3 | 0 | 1 | 0 | 0 |
| [ShiboSoftwareDev](#ShiboSoftwareDev) | 8 | 8 | 0 | 2 | 0 | 78 | 10 | 0 |
| [tscircuitbot](#tscircuitbot) | 0 | 0 | 0 | 0 | 0 | 32 | 20 | 0 |
| [xieluyao60-coder](#xieluyao60-coder) | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 0 |
| [yangyyangg](#yangyyangg) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [yasirusman85](#yasirusman85) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [yy3350008-lgtm](#yy3350008-lgtm) | 0 | 0 | 0 | 0 | 0 | 9 | 0 | 0 |

## Changes by Repository

### [tscircuit/tscircuit](https://github.com/tscircuit/tscircuit)


<details>
<summary>🐌 Tiny Contributions (10)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6800](https://github.com/tscircuit/tscircuit/pull/6800) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3368 to 0.0.3369; no implementation changes are included. |
| [#6799](https://github.com/tscircuit/tscircuit/pull/6799) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2537 to 0.0.2538; no implementation changes are shown. |
| [#6798](https://github.com/tscircuit/tscircuit/pull/6798) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3367 to 0.0.3368; no implementation changes are shown. |
| [#6797](https://github.com/tscircuit/tscircuit/pull/6797) | 🐌 Tiny | tscircuitbot | Updates the pinned circuit-json dependency from 0.0.572 to 0.0.573; no implementation changes are shown. |
| [#6796](https://github.com/tscircuit/tscircuit/pull/6796) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3366 to 0.0.3367; no runtime implementation changes are shown. |
| [#6795](https://github.com/tscircuit/tscircuit/pull/6795) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2536 to 0.0.2537; no implementation changes are shown. |
| [#6794](https://github.com/tscircuit/tscircuit/pull/6794) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3365 to 0.0.3366; no runtime implementation changes are shown. |
| [#6793](https://github.com/tscircuit/tscircuit/pull/6793) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3399 to 0.0.3400; no implementation changes are shown. |
| [#6792](https://github.com/tscircuit/tscircuit/pull/6792) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3364 to 0.0.3365; no implementation changes. |
| [#6791](https://github.com/tscircuit/tscircuit/pull/6791) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore and tscircuitcapacity-autorouter dependency versions. |

</details>

### [tscircuit/circuit-json](https://github.com/tscircuit/circuit-json)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1110](https://github.com/tscircuit/circuit-json/pull/1110) | 🐌 Tiny | tscircuitbot | Bumps the circuit-json package version from 0.0.572 to 0.0.573; no implementation changes are included. |
| [#1108](https://github.com/tscircuit/circuit-json/pull/1108) | 🐌 Tiny | 0hmX | Changes DatasheetDocument from an interface to a type alias so it is assignable to Recordstring, unknown. The schema and runtime output remain unchanged; consumers relying on declaration merging must adapt. |

</details>

### [tscircuit/runframe](https://github.com/tscircuit/runframe)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6666](https://github.com/tscircuit/runframe/pull/6666) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3399 to 0.0.3400; no implementation changes. |
| [#6665](https://github.com/tscircuit/runframe/pull/6665) | 🐌 Tiny | tscircuitbot | Updates the circuit-json-to-kicad dependency from 0.0.285 to 0.0.287; no implementation changes are included. |

</details>

### [tscircuit/svg.tscircuit.com](https://github.com/tscircuit/svg.tscircuit.com)


<details>
<summary>🐌 Tiny Contributions (4)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#3103](https://github.com/tscircuit/svg.tscircuit.com/pull/3103) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3365 to 0.0.3366; no implementation changes are shown. |
| [#3101](https://github.com/tscircuit/svg.tscircuit.com/pull/3101) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3363 to 0.0.3364; no implementation changes are shown. |
| [#3102](https://github.com/tscircuit/svg.tscircuit.com/pull/3102) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuit package version from 0.0.3364 to 0.0.3365; no implementation changes are included. |
| [#3100](https://github.com/tscircuit/svg.tscircuit.com/pull/3100) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3362 to 0.0.3363; no implementation changes are shown. |

</details>

### [tscircuit/tscircuit-autorouter](https://github.com/tscircuit/tscircuit-autorouter)


<details>
<summary>🐌 Tiny Contributions (5)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#4292](https://github.com/tscircuit/tscircuit-autorouter/pull/4292) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.1181 to 0.0.1182; no implementation changes are included. |
| [#4290](https://github.com/tscircuit/tscircuit-autorouter/pull/4290) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.1180 to 0.0.1181; no implementation changes are included. |
| [#4289](https://github.com/tscircuit/tscircuit-autorouter/pull/4289) | 🐌 Tiny | ShiboSoftwareDev | Updates BGA escape-input construction to account for pads already connected by fixed copper, calculate only remaining routing branches, and use surface-start routing when via access is unavailable. Also updates the BGA solver dependency. |
| [#4288](https://github.com/tscircuit/tscircuit-autorouter/pull/4288) | 🐌 Tiny | ShiboSoftwareDev | Adds a runnable H616 remaining-routing reproduction using captured Core input, asserting five new clock branches and snapshotting the resulting routing. No autorouter implementation changes are included; the full-board timeout remains unresolved. |
| [#4287](https://github.com/tscircuit/tscircuit-autorouter/pull/4287) | 🐌 Tiny | imrishabh18 | Adds a focused reproduction of Pipeline 9 port-point iteration exhaustion on the original six-layer scanner board, with a compressed input fixture and CI full-board test grouping. It does not change the solver or fix the routing failure. |

</details>

### [tscircuit/circuit-json-to-kicad](https://github.com/tscircuit/circuit-json-to-kicad)


<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1008](https://github.com/tscircuit/circuit-json-to-kicad/pull/1008) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.287 to 0.0.288; no implementation changes are included. |
| [#1003](https://github.com/tscircuit/circuit-json-to-kicad/pull/1003) | 🐌 Tiny | MustafaMulla29 | Corrects schematic text-size conversion in the KiCad exporter: a shared helper applies the 34 capital-height factor and a measured 0.8 width-to-height ratio to notes, titles, custom-symbol text, and custom reference names. Fixed-size ordinary properties remain unchanged. |
| [#1002](https://github.com/tscircuit/circuit-json-to-kicad/pull/1002) | 🐌 Tiny | MustafaMulla29 | Adds a focused reproduction of oversized schematic titles in KiCad compared with tscircuit. It does not change production implementation. |

</details>

### [tscircuit/core](https://github.com/tscircuit/core)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#6259](https://github.com/tscircuit/core/pull/6259) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Corrects inversion of bottom-side PCB placement transforms during pin-1 frame recovery, fixing fabrication rotation output while leaving PCB geometry and native CAD poses unchanged. Adds focused orientation and fabrication regression coverage. |

<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6273](https://github.com/tscircuit/core/pull/6273) | 🐌 Tiny | 0hmX | Updates the circuit-json dependency from 0.0.572 to 0.0.573 for DatasheetDocument compatibility with Recordstring, unknown. This is dependency adoption only; it adds no implementation in this repository. |
| [#6258](https://github.com/tscircuit/core/pull/6258) | 🐌 Tiny | ShiboSoftwareDev | Adds a focused reproduction of the public bottom-mounted SMAJ16A fabrication-export bug. The test preserves the incorrect bottom rotation and contrasts it with a correctly exported top control; it makes no production-code fix. |

</details>

### [tscircuit/docs](https://github.com/tscircuit/docs)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1067](https://github.com/tscircuit/docs/pull/1067) | 🐌 Tiny | 0hmX | Adds documentation for PCB channel signal-integrity simulation, IBIS models, eye diagrams, and CLI usage, including a two-layout example with generated plots. Extends the existing CircuitPreview component to render different code from the code used for its hosted preview when explicitly enabled. |

</details>

### [tscircuit/signal-integrity-pipeline](https://github.com/tscircuit/signal-integrity-pipeline)


<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#394](https://github.com/tscircuit/signal-integrity-pipeline/pull/394) | 🐌 Tiny | 0hmX | Splits existing parser and independent-solve tests into focused cases, extracts a shared binary waveform fixture, and adds assertions for invalid binary payloads and crossing-capacitor solve behavior. No production implementation changes. |
| [#392](https://github.com/tscircuit/signal-integrity-pipeline/pull/392) | 🐌 Tiny | ShiboSoftwareDev | Updates route-transition analysis to identify routed ground vias through the full connectivity map, allowing them to serve as return stitches. A focused test verifies the via is selected, return inductance is produced, and return-path validation succeeds. |
| [#391](https://github.com/tscircuit/signal-integrity-pipeline/pull/391) | 🐌 Tiny | ShiboSoftwareDev | Adds a focused test reproducing routed ground vias being missed as return stitches, causing an unresolved supply-reference error. No implementation fix is included. |

</details>

### [tscircuit/tscircuit-pullrequest-deterministic-checks](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#25](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/25) | 🐌 Tiny | 0hmX | Adds a dependency-policy check that flags direct tscircuitcore additions or updates when a package also directly depends on tscircuit, warns about unchanged dual declarations, and permits core-only packages to update. Also records removed-line positions to reconstruct prior manifests. |

</details>

### [tscircuit/bga-escape-routing-solver](https://github.com/tscircuit/bga-escape-routing-solver)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#26](https://github.com/tscircuit/bga-escape-routing-solver/pull/26) | 🐌 Tiny | ShiboSoftwareDev | Updates BGA terminal pairing to treat terminals connected by supplied fixed copper as one component, preserving their physical IDs and routing only missing branches. Adds a captured H616 regression test. |

</details>

### [tscircuit/product-handbook](https://github.com/tscircuit/product-handbook)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#2](https://github.com/tscircuit/product-handbook/pull/2) | 🐌 Tiny | imrishabh18 | Adds a fabrication checklist requirement for motor-controller USB-C port orientation and 12.85 mm center-to-center spacing, with verification in the PCB layout and 1:1 mechanical template. |

</details>

### [tscircuit/length-matching-solver](https://github.com/tscircuit/length-matching-solver)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#123](https://github.com/tscircuit/length-matching-solver/pull/123) | 🐌 Tiny | MustafaMulla29 | Fixes differential-pair 45-degree smoothing so it preserves the spacing selected by rerouting instead of rejecting otherwise valid wider pairs. Adds a focused regression test and updates its visual snapshot. |
| [#122](https://github.com/tscircuit/length-matching-solver/pull/122) | 🐌 Tiny | MustafaMulla29 | Adds a focused reproduction for a differential-pair rerouting failure with a 1.25 mm gap. The PR does not include the fix; it points to a separate follow-up PR. |

</details>

### [tscircuit/jlcpcb-manufacturing-specs](https://github.com/tscircuit/jlcpcb-manufacturing-specs)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#17](https://github.com/tscircuit/jlcpcb-manufacturing-specs/pull/17) | 🐌 Tiny | Abse2001 | Adds and publicly exports a typed JLCPCB BGA manufacturing rule setting the minimum pad width to 0.25 mm, with README documentation clarifying that circular pads are measured by diameter. |

</details>

### [tscircuit/tscircuit-desktop](https://github.com/tscircuit/tscircuit-desktop)


<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#70](https://github.com/tscircuit/tscircuit-desktop/pull/70) | 🐌 Tiny | Abse2001 | Excludes duplicate ConPTY DLLEXE build inputs from Windows package archives while retaining the runtime copies and license, preventing those redundant files from consuming the Windows payload budget. |
| [#68](https://github.com/tscircuit/tscircuit-desktop/pull/68) | 🐌 Tiny | Abse2001 | Fixes Linux release packaging validation to select the stable AppImage filename when an update feed is present, while retaining the versioned filename for previews. Adds tests that run the workflows Bash selection against release and preview fixtures. |
| [#54](https://github.com/tscircuit/tscircuit-desktop/pull/54) | 🐌 Tiny | Abse2001 | Polishes circuit-toolbar tooltips with compact styling and contextual hints, showing the Placement tooltip only while that action is disabled. Also adds a development-only no-cache header for generated viewer assets. |

</details>

### [tscircuit/bus-lanes-solver](https://github.com/tscircuit/bus-lanes-solver)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#364](https://github.com/tscircuit/bus-lanes-solver/pull/364) | 🐌 Tiny | AnasSarkiz | Adds a focused H616 differential-pair routing reproduction that counts search steps, verifies the pair routes, and snapshots the resulting route with the step count. It does not change production code; the fix is stated to be in a separate PR. |
| [#365](https://github.com/tscircuit/bus-lanes-solver/pull/365) | 🐌 Tiny | AnasSarkiz | Caches first-end escape results across equivalent escape orders in coupled-pair routing, reducing repeated search work while preserving routes. The PR reports 329 to 209 search steps for the H616 pair, with no meaningful overall H616 phase-time improvement. |

</details>

## Changes by Contributor

### [tscircuitbot](https://github.com/tscircuitbot)


<details>
<summary>🐌 Tiny Contributions (20)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6800](https://github.com/tscircuit/tscircuit/pull/6800) | 🐌 Tiny | Updates the package version from 0.0.3368 to 0.0.3369; no implementation changes are included. |
| [#6799](https://github.com/tscircuit/tscircuit/pull/6799) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2537 to 0.0.2538; no implementation changes are shown. |
| [#6798](https://github.com/tscircuit/tscircuit/pull/6798) | 🐌 Tiny | Updates the package version from 0.0.3367 to 0.0.3368; no implementation changes are shown. |
| [#6797](https://github.com/tscircuit/tscircuit/pull/6797) | 🐌 Tiny | Updates the pinned circuit-json dependency from 0.0.572 to 0.0.573; no implementation changes are shown. |
| [#6796](https://github.com/tscircuit/tscircuit/pull/6796) | 🐌 Tiny | Updates the package version from 0.0.3366 to 0.0.3367; no runtime implementation changes are shown. |
| [#6795](https://github.com/tscircuit/tscircuit/pull/6795) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2536 to 0.0.2537; no implementation changes are shown. |
| [#6794](https://github.com/tscircuit/tscircuit/pull/6794) | 🐌 Tiny | Updates the package version from 0.0.3365 to 0.0.3366; no runtime implementation changes are shown. |
| [#6793](https://github.com/tscircuit/tscircuit/pull/6793) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3399 to 0.0.3400; no implementation changes are shown. |
| [#6792](https://github.com/tscircuit/tscircuit/pull/6792) | 🐌 Tiny | Automated package version bump from 0.0.3364 to 0.0.3365; no implementation changes. |
| [#6791](https://github.com/tscircuit/tscircuit/pull/6791) | 🐌 Tiny | Updates the tscircuitcore and tscircuitcapacity-autorouter dependency versions. |
| [#1110](https://github.com/tscircuit/circuit-json/pull/1110) | 🐌 Tiny | Bumps the circuit-json package version from 0.0.572 to 0.0.573; no implementation changes are included. |
| [#6666](https://github.com/tscircuit/runframe/pull/6666) | 🐌 Tiny | Bumps the package version from 0.0.3399 to 0.0.3400; no implementation changes. |
| [#6665](https://github.com/tscircuit/runframe/pull/6665) | 🐌 Tiny | Updates the circuit-json-to-kicad dependency from 0.0.285 to 0.0.287; no implementation changes are included. |
| [#3103](https://github.com/tscircuit/svg.tscircuit.com/pull/3103) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3365 to 0.0.3366; no implementation changes are shown. |
| [#3101](https://github.com/tscircuit/svg.tscircuit.com/pull/3101) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3363 to 0.0.3364; no implementation changes are shown. |
| [#3102](https://github.com/tscircuit/svg.tscircuit.com/pull/3102) | 🐌 Tiny | Updates the pinned tscircuit package version from 0.0.3364 to 0.0.3365; no implementation changes are included. |
| [#3100](https://github.com/tscircuit/svg.tscircuit.com/pull/3100) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3362 to 0.0.3363; no implementation changes are shown. |
| [#4292](https://github.com/tscircuit/tscircuit-autorouter/pull/4292) | 🐌 Tiny | Bumps the package version from 0.0.1181 to 0.0.1182; no implementation changes are included. |
| [#4290](https://github.com/tscircuit/tscircuit-autorouter/pull/4290) | 🐌 Tiny | Bumps the package version from 0.0.1180 to 0.0.1181; no implementation changes are included. |
| [#1008](https://github.com/tscircuit/circuit-json-to-kicad/pull/1008) | 🐌 Tiny | Bumps the package version from 0.0.287 to 0.0.288; no implementation changes are included. |

</details>

### [0hmX](https://github.com/0hmX)


<details>
<summary>🐌 Tiny Contributions (5)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#1108](https://github.com/tscircuit/circuit-json/pull/1108) | 🐌 Tiny | Changes DatasheetDocument from an interface to a type alias so it is assignable to Recordstring, unknown. The schema and runtime output remain unchanged; consumers relying on declaration merging must adapt. |
| [#6273](https://github.com/tscircuit/core/pull/6273) | 🐌 Tiny | Updates the circuit-json dependency from 0.0.572 to 0.0.573 for DatasheetDocument compatibility with Recordstring, unknown. This is dependency adoption only; it adds no implementation in this repository. |
| [#1067](https://github.com/tscircuit/docs/pull/1067) | 🐌 Tiny | Adds documentation for PCB channel signal-integrity simulation, IBIS models, eye diagrams, and CLI usage, including a two-layout example with generated plots. Extends the existing CircuitPreview component to render different code from the code used for its hosted preview when explicitly enabled. |
| [#394](https://github.com/tscircuit/signal-integrity-pipeline/pull/394) | 🐌 Tiny | Splits existing parser and independent-solve tests into focused cases, extracts a shared binary waveform fixture, and adds assertions for invalid binary payloads and crossing-capacitor solve behavior. No production implementation changes. |
| [#25](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/25) | 🐌 Tiny | Adds a dependency-policy check that flags direct tscircuitcore additions or updates when a package also directly depends on tscircuit, warns about unchanged dual declarations, and permits core-only packages to update. Also records removed-line positions to reconstruct prior manifests. |

</details>

### [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#6259](https://github.com/tscircuit/core/pull/6259) | 🐙 Minor | ⭐⭐ | Corrects inversion of bottom-side PCB placement transforms during pin-1 frame recovery, fixing fabrication rotation output while leaving PCB geometry and native CAD poses unchanged. Adds focused orientation and fabrication regression coverage. |

<details>
<summary>🐌 Tiny Contributions (6)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6258](https://github.com/tscircuit/core/pull/6258) | 🐌 Tiny | Adds a focused reproduction of the public bottom-mounted SMAJ16A fabrication-export bug. The test preserves the incorrect bottom rotation and contrasts it with a correctly exported top control; it makes no production-code fix. |
| [#4289](https://github.com/tscircuit/tscircuit-autorouter/pull/4289) | 🐌 Tiny | Updates BGA escape-input construction to account for pads already connected by fixed copper, calculate only remaining routing branches, and use surface-start routing when via access is unavailable. Also updates the BGA solver dependency. |
| [#4288](https://github.com/tscircuit/tscircuit-autorouter/pull/4288) | 🐌 Tiny | Adds a runnable H616 remaining-routing reproduction using captured Core input, asserting five new clock branches and snapshotting the resulting routing. No autorouter implementation changes are included; the full-board timeout remains unresolved. |
| [#26](https://github.com/tscircuit/bga-escape-routing-solver/pull/26) | 🐌 Tiny | Updates BGA terminal pairing to treat terminals connected by supplied fixed copper as one component, preserving their physical IDs and routing only missing branches. Adds a captured H616 regression test. |
| [#392](https://github.com/tscircuit/signal-integrity-pipeline/pull/392) | 🐌 Tiny | Updates route-transition analysis to identify routed ground vias through the full connectivity map, allowing them to serve as return stitches. A focused test verifies the via is selected, return inductance is produced, and return-path validation succeeds. |
| [#391](https://github.com/tscircuit/signal-integrity-pipeline/pull/391) | 🐌 Tiny | Adds a focused test reproducing routed ground vias being missed as return stitches, causing an unresolved supply-reference error. No implementation fix is included. |

</details>

### [imrishabh18](https://github.com/imrishabh18)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#4287](https://github.com/tscircuit/tscircuit-autorouter/pull/4287) | 🐌 Tiny | Adds a focused reproduction of Pipeline 9 port-point iteration exhaustion on the original six-layer scanner board, with a compressed input fixture and CI full-board test grouping. It does not change the solver or fix the routing failure. |
| [#2](https://github.com/tscircuit/product-handbook/pull/2) | 🐌 Tiny | Adds a fabrication checklist requirement for motor-controller USB-C port orientation and 12.85 mm center-to-center spacing, with verification in the PCB layout and 1:1 mechanical template. |

</details>

### [MustafaMulla29](https://github.com/MustafaMulla29)


<details>
<summary>🐌 Tiny Contributions (4)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#1003](https://github.com/tscircuit/circuit-json-to-kicad/pull/1003) | 🐌 Tiny | Corrects schematic text-size conversion in the KiCad exporter: a shared helper applies the 34 capital-height factor and a measured 0.8 width-to-height ratio to notes, titles, custom-symbol text, and custom reference names. Fixed-size ordinary properties remain unchanged. |
| [#1002](https://github.com/tscircuit/circuit-json-to-kicad/pull/1002) | 🐌 Tiny | Adds a focused reproduction of oversized schematic titles in KiCad compared with tscircuit. It does not change production implementation. |
| [#123](https://github.com/tscircuit/length-matching-solver/pull/123) | 🐌 Tiny | Fixes differential-pair 45-degree smoothing so it preserves the spacing selected by rerouting instead of rejecting otherwise valid wider pairs. Adds a focused regression test and updates its visual snapshot. |
| [#122](https://github.com/tscircuit/length-matching-solver/pull/122) | 🐌 Tiny | Adds a focused reproduction for a differential-pair rerouting failure with a 1.25 mm gap. The PR does not include the fix; it points to a separate follow-up PR. |

</details>

### [Abse2001](https://github.com/Abse2001)


<details>
<summary>🐌 Tiny Contributions (4)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#17](https://github.com/tscircuit/jlcpcb-manufacturing-specs/pull/17) | 🐌 Tiny | Adds and publicly exports a typed JLCPCB BGA manufacturing rule setting the minimum pad width to 0.25 mm, with README documentation clarifying that circular pads are measured by diameter. |
| [#70](https://github.com/tscircuit/tscircuit-desktop/pull/70) | 🐌 Tiny | Excludes duplicate ConPTY DLLEXE build inputs from Windows package archives while retaining the runtime copies and license, preventing those redundant files from consuming the Windows payload budget. |
| [#68](https://github.com/tscircuit/tscircuit-desktop/pull/68) | 🐌 Tiny | Fixes Linux release packaging validation to select the stable AppImage filename when an update feed is present, while retaining the versioned filename for previews. Adds tests that run the workflows Bash selection against release and preview fixtures. |
| [#54](https://github.com/tscircuit/tscircuit-desktop/pull/54) | 🐌 Tiny | Polishes circuit-toolbar tooltips with compact styling and contextual hints, showing the Placement tooltip only while that action is disabled. Also adds a development-only no-cache header for generated viewer assets. |

</details>

### [AnasSarkiz](https://github.com/AnasSarkiz)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#364](https://github.com/tscircuit/bus-lanes-solver/pull/364) | 🐌 Tiny | Adds a focused H616 differential-pair routing reproduction that counts search steps, verifies the pair routes, and snapshots the resulting route with the step count. It does not change production code; the fix is stated to be in a separate PR. |
| [#365](https://github.com/tscircuit/bus-lanes-solver/pull/365) | 🐌 Tiny | Caches first-end escape results across equivalent escape orders in coupled-pair routing, reducing repeated search work while preserving routes. The PR reports 329 to 209 search steps for the H616 pair, with no meaningful overall H616 phase-time improvement. |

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
