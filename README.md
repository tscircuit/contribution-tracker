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

## Run sponsorship payouts

Authorized operators can use **Actions → Sponsorship Payouts** to choose a completed month or leave `latest`, preview the current monthly CSV, and send all eligible expense invitations in one run. November 2026 is skipped; production payouts begin with December 2026.

See the [production payout guide](./docs/sponsorship-payouts.md) for protected-environment setup, access restrictions and duplicate checks. The workflow requires admin setup before it can run.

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
    "tscircuit/krt-wasm" : 5
    "tscircuit/core" : 21
    "tscircuit/tscircuit-autorouter" : 17
    "tscircuit/bus-lanes-solver" : 80
    "tscircuit/rfc" : 3
    "tscircuit/tscircuit.com" : 6
    "tscircuit/eval" : 8
    "tscircuit/svg.tscircuit.com" : 19
    "tscircuit/docs" : 5
    "tscircuit/solver-utils" : 2
    "tscircuit/trace-simplification-solver" : 2
    "tscircuit/bga-escape-routing-solver" : 3
    "tscircuit/signal-integrity-pipeline" : 9
    "tscircuit/tscircuit" : 38
    "tscircuit/circuit-json" : 5
    "tscircuit/runframe" : 7
    "tscircuit/cli" : 6
    "tscircuit/circuit-json-to-kicad" : 9
    "tscircuit/circuit-json-to-jlcpcb-quote" : 3
    "tscircuit/motorcontrol" : 14
    "tscircuit/props" : 2
    "tscircuit/circuit-to-svg" : 1
    "tscircuit/devices.tscircuit.com" : 8
    "tscircuit/jlcpcb-manufacturing-specs" : 4
    "tscircuit/tscircuit-pullrequest-deterministic-checks" : 1
    "tscircuit/length-matching-solver" : 3
    "tscircuit/contribution-tracker" : 3
    "tscircuit/tscircuit-desktop" : 5
    "tscircuit/checks" : 1
    "tscircuit/jlcsearch" : 2
    "tscircuit/models.tscircuit.com" : 1
    "tscircuit/product-handbook" : 1
```

## Contributor Overview

| Contributor | 🐳 Major | 🐙 Minor | 🐌 Tiny | Score | ⭐ |
|-------------|---------|---------|---------|-------|-----|
| [ShiboSoftwareDev](#ShiboSoftwareDev) | 1 | 10 | 102 | 58 | ⭐⭐⭐ |
| [seveibar](#seveibar) | 0 | 2 | 30 | 22 | ⭐⭐ |
| [0hmX](#0hmX) | 0 | 0 | 12 | 12 | ⭐⭐ |
| [Abse2001](#Abse2001) | 0 | 1 | 8 | 9.5 | ⭐ |
| [MustafaMulla29](#MustafaMulla29) | 0 | 0 | 8 | 9 | ⭐ |
| [imrishabh18](#imrishabh18) | 0 | 0 | 6 | 5.5 | ⭐ |
| [AnasSarkiz](#AnasSarkiz) | 0 | 1 | 2 | 4.5 | ⭐ |
| [Titas-Ghosh](#Titas-Ghosh) | 0 | 0 | 1 | 1 |  |
| [GokulPandi-M](#GokulPandi-M) | 0 | 0 | 1 | 1 |  |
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
| [0hmX](#0hmX) | 7 | 5 | 0 | 56 | 0 | 66 | 15 | 0 |
| [2k5shubham](#2k5shubham) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [3more102](#3more102) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [850236771wl-source](#850236771wl-source) | 0 | 0 | 0 | 0 | 0 | 14 | 0 | 0 |
| [aakanshajagga14](#aakanshajagga14) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [Abse2001](#Abse2001) | 10 | 8 | 0 | 45 | 0 | 20 | 12 | 0 |
| [Aleph1-9012](#Aleph1-9012) | 0 | 0 | 0 | 0 | 0 | 6 | 0 | 0 |
| [alext512](#alext512) | 2 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [Aman4563](#Aman4563) | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 0 |
| [AnasSarkiz](#AnasSarkiz) | 4 | 4 | 0 | 1 | 0 | 12 | 5 | 0 |
| [aswadi](#aswadi) | 0 | 0 | 0 | 0 | 0 | 14 | 0 | 0 |
| [bekazuro](#bekazuro) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [brainportagency040-tech](#brainportagency040-tech) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [dhruvmakhija2006-tech](#dhruvmakhija2006-tech) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [FarazGolshahii](#FarazGolshahii) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [FranprzDev](#FranprzDev) | 0 | 0 | 0 | 0 | 0 | 12 | 0 | 0 |
| [fukabori233](#fukabori233) | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [gaoyangwolf-star](#gaoyangwolf-star) | 0 | 0 | 0 | 0 | 0 | 14 | 0 | 0 |
| [GokulPandi-M](#GokulPandi-M) | 4 | 2 | 0 | 0 | 0 | 3 | 1 | 0 |
| [HuppoTa](#HuppoTa) | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [imrishabh18](#imrishabh18) | 1 | 0 | 0 | 6 | 1 | 26 | 6 | 0 |
| [kcodweb](#kcodweb) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [kholid749](#kholid749) | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [krishna-bairagi](#krishna-bairagi) | 1 | 0 | 0 | 0 | 0 | 244 | 0 | 0 |
| [medlabib](#medlabib) | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [MoAccelerator](#MoAccelerator) | 0 | 0 | 0 | 0 | 0 | 10 | 0 | 0 |
| [Mohamed-elgypaly](#Mohamed-elgypaly) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [MoshiSam](#MoshiSam) | 0 | 0 | 0 | 0 | 0 | 10 | 0 | 0 |
| [mukesh-dev-git](#mukesh-dev-git) | 5 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [musestudio-ops](#musestudio-ops) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [MustafaMulla29](#MustafaMulla29) | 2 | 2 | 0 | 2 | 0 | 20 | 8 | 0 |
| [mutizumi-netizen](#mutizumi-netizen) | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [naveen-010](#naveen-010) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [peteruithoven](#peteruithoven) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [PohpeDJH](#PohpeDJH) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [potatameister](#potatameister) | 0 | 0 | 0 | 0 | 0 | 12 | 0 | 0 |
| [Pt-KiteretsuShastri](#Pt-KiteretsuShastri) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [seveibar](#seveibar) | 2 | 2 | 0 | 6 | 0 | 55 | 33 | 0 |
| [ShiboSoftwareDev](#ShiboSoftwareDev) | 103 | 102 | 0 | 11 | 0 | 250 | 127 | 0 |
| [Titas-Ghosh](#Titas-Ghosh) | 3 | 1 | 1 | 0 | 0 | 3 | 1 | 0 |
| [tscircuitbot](#tscircuitbot) | 1 | 1 | 0 | 0 | 0 | 151 | 90 | 0 |
| [xieluyao60-coder](#xieluyao60-coder) | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 0 |
| [yangyyangg](#yangyyangg) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [yasirusman85](#yasirusman85) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [yy3350008-lgtm](#yy3350008-lgtm) | 0 | 0 | 0 | 0 | 0 | 9 | 0 | 0 |
| [zhitongblog](#zhitongblog) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [ZhouJunCheng99](#ZhouJunCheng99) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [ZiJW](#ZiJW) | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 0 |

## Changes by Repository

### [tscircuit/krt-wasm](https://github.com/tscircuit/krt-wasm)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#76](https://github.com/tscircuit/krt-wasm/pull/76) | 🐳 Major | ⭐⭐⭐ | ShiboSoftwareDev | Adds adaptive recovery to the standard KRT autorouter: retries blocked routes on finer grids, repairs branch connectivity, audits clearance and required connections, and preserves rotated-pad escape bends. Includes focused routing and copper-audit tests plus visual snapshot tests. |
| [#70](https://github.com/tscircuit/krt-wasm/pull/70) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Improves autorouting with pad-clearance checks, legal pad-center vias, same-net via spacing, blocked-net prioritization, and targeted rip-upretry behavior. Adds focused routing tests and visual snapshots for the cases described. |

<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#73](https://github.com/tscircuit/krt-wasm/pull/73) | 🐌 Tiny | ShiboSoftwareDev | Adds benchmark tooling for trying shared KRT routing profiles and recovering blocked branches, with checks for missing nets and zero-length traces. Includes a camera-board recovery replay and benchmark documentation; it does not demonstrate a change to the production autorouter implementation. |
| [#68](https://github.com/tscircuit/krt-wasm/pull/68) | 🐌 Tiny | ShiboSoftwareDev | Updates the vendored KRT kernel and routing adapter to preserve retained copper as an obstacle, handle omitted buses and same-net aliases, and avoid trace-ID collisions. Adds focused routing tests and visual snapshots for the changed cases. |
| [#69](https://github.com/tscircuit/krt-wasm/pull/69) | 🐌 Tiny | ShiboSoftwareDev | Updates autorouting behavior to preserve SRJ identifiers and pad layers across WASM, emit distinct multipin branches, join existing net trees at nearby terminals, handle rotated obstacles and legal pad escapes, and report or adapt search-budget exhaustion. |

</details>

### [tscircuit/core](https://github.com/tscircuit/core)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#6331](https://github.com/tscircuit/core/pull/6331) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Passes copper-layer center depths from the board stackup into routing data and uses known via spans when calculating trace lengths, retaining the existing fallback when depths are unavailable. This supports more accurate bus length matching on stacked boards. |
| [#6259](https://github.com/tscircuit/core/pull/6259) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Corrects inversion of bottom-side PCB placement transforms during pin-1 frame recovery, fixing fabrication rotation output while leaving PCB geometry and native CAD poses unchanged. Adds focused orientation and fabrication regression coverage. |
| [#6100](https://github.com/tscircuit/core/pull/6100) | 🐙 Minor | ⭐⭐ | seveibar | Adds a datasheet JSX namespace to author datasheet documents and compiles its blocks, references, tables, plots, and embedded schematics into Circuit JSON, with datasheet SVG rendering support. Includes a TPS2117 datasheet example and focused tests for record generation, references, validation, and schematic behavior. |

<details>
<summary>🐌 Tiny Contributions (18)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6335](https://github.com/tscircuit/core/pull/6335) | 🐌 Tiny | ShiboSoftwareDev | Updates bus-lane routing to reserve access for connections in the next phase and aligns via-length tuning with Cores default estimate when stackup depths are unavailable. Also adopts published autorouter, Bus Lanes, and Solver Utils versions. |
| [#6329](https://github.com/tscircuit/core/pull/6329) | 🐌 Tiny | ShiboSoftwareDev | Adds ten SRJ13 autorouting benchmark board fixtures and documents their bus groups and routing-request counts; it does not change production implementation. |
| [#6324](https://github.com/tscircuit/core/pull/6324) | 🐌 Tiny | ShiboSoftwareDev | Updates the pinned tscircuitbus-lanes-solver package from 0.0.96 to 0.0.97. The PR reports upstream routing fixes and performance gains, but this repository change contains only a dependency update. |
| [#6328](https://github.com/tscircuit/core/pull/6328) | 🐌 Tiny | ShiboSoftwareDev | Updates three solver dependency pins to published versions containing upstream bus-routing and Pipeline9 fixes. No production implementation changes are included in this PR. |
| [#6327](https://github.com/tscircuit/core/pull/6327) | 🐌 Tiny | ShiboSoftwareDev | Adds five runnable SRJ13 board examples and a local runnerverifier for exercising mixed bus-lane and ordinary routing. No production routing implementation is changed; the examples are outside the regular test suite. |
| [#6306](https://github.com/tscircuit/core/pull/6306) | 🐌 Tiny | ShiboSoftwareDev | Pins tscircuitbus-lanes-solver to version 0.0.96; the PR contains no in-repository implementation changes. |
| [#6293](https://github.com/tscircuit/core/pull/6293) | 🐌 Tiny | ShiboSoftwareDev | Updates the pinned bus-lanes-solver package from 0.0.91 to 0.0.92. The PR reports improved bus routing behavior from the published package, but makes no implementation changes in this repository. |
| [#6305](https://github.com/tscircuit/core/pull/6305) | 🐌 Tiny | ShiboSoftwareDev | Updates only the pinned tscircuitbus-lanes-solver dependency from 0.0.93 to 0.0.94. The reported routing improvements come from the dependency; this PR changes no Core implementation, fixtures, snapshots, or assertions. |
| [#6294](https://github.com/tscircuit/core/pull/6294) | 🐌 Tiny | ShiboSoftwareDev | Updates only the pinned tscircuitbus-lanes-solver package from 0.0.92 to 0.0.93. The PR reports improved solver results, but Cores API and routing phases are unchanged and this diff adds no implementation. |
| [#6288](https://github.com/tscircuit/core/pull/6288) | 🐌 Tiny | ShiboSoftwareDev | Updates the pinned tscircuitbus-lanes-solver version from 0.0.86 to 0.0.91. The reported routing improvements come from the upstream dependency; this PR changes no implementation, tests, or snapshots in this repository. |
| [#6258](https://github.com/tscircuit/core/pull/6258) | 🐌 Tiny | ShiboSoftwareDev | Adds a focused reproduction of the public bottom-mounted SMAJ16A fabrication-export bug. The test preserves the incorrect bottom rotation and contrasts it with a correctly exported top control; it makes no production-code fix. |
| [#6318](https://github.com/tscircuit/core/pull/6318) | 🐌 Tiny | tscircuitbot | Updates the tscircuitkrt-wasm dependency from 0.1.11 to 0.1.12; no implementation changes are shown. |
| [#6291](https://github.com/tscircuit/core/pull/6291) | 🐌 Tiny | tscircuitbot | Updates the tscircuitchecks dependency from 0.0.285 to 0.0.286; no implementation changes are shown. |
| [#6290](https://github.com/tscircuit/core/pull/6290) | 🐌 Tiny | tscircuitbot | Updates the tscircuitkrt-wasm dependency from 0.1.10 to 0.1.11; no implementation changes are shown. |
| [#6287](https://github.com/tscircuit/core/pull/6287) | 🐌 Tiny | 0hmX | Updates the JLCPCB manufacturing-specs and circuit-json dependency pins, with stackup expectations updated for added dielectric-loss and copper-roughness data. No production implementation changes are shown. |
| [#6273](https://github.com/tscircuit/core/pull/6273) | 🐌 Tiny | 0hmX | Updates the circuit-json dependency from 0.0.572 to 0.0.573 for DatasheetDocument compatibility with Recordstring, unknown. This is dependency adoption only; it adds no implementation in this repository. |
| [#6348](https://github.com/tscircuit/core/pull/6348) | 🐌 Tiny | AnasSarkiz | Updates Cores development dependency on tscircuitcapacity-autorouter from 0.0.1186 to 0.0.1187; the peer dependency is unchanged. The reported length-matching optimization is in the upstream package, not implemented in this repository. |
| [#6312](https://github.com/tscircuit/core/pull/6312) | 🐌 Tiny | Titas-Ghosh | Adds a focused reproduction for op-amp supply traces causing inconsistent pin numbering and missing schematic supply wiring. It does not change runtime behavior. |

</details>

### [tscircuit/tscircuit-autorouter](https://github.com/tscircuit/tscircuit-autorouter)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#4300](https://github.com/tscircuit/tscircuit-autorouter/pull/4300) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Fixes DRC conversion of imported circular SRJ pads so their copper geometry remains circular instead of being treated as a square. Adds focused clearance checks and a visual snapshot for the corner case. |

<details>
<summary>🐌 Tiny Contributions (16)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#4324](https://github.com/tscircuit/tscircuit-autorouter/pull/4324) | 🐌 Tiny | ShiboSoftwareDev | Adds a preloaded-trace tap planner to Pipeline 9, allowing remaining pads to connect to fixed bus traces across multiple copper layers. It validates port identities and physical endpoints, preserves the existing two-layer planners priority, and falls back when routing-grid requirements are not met. |
| [#4322](https://github.com/tscircuit/tscircuit-autorouter/pull/4322) | 🐌 Tiny | ShiboSoftwareDev | Adds a final chamfering pass after Pipeline 9 repair and width refinement, keeping chamfers disabled during repair search. It validates the finished routes and tightens the RP2040 motor-controller route-length assertion. |
| [#4319](https://github.com/tscircuit/tscircuit-autorouter/pull/4319) | 🐌 Tiny | ShiboSoftwareDev | Adds post-via-removal shortcutting for doubled-back routes, accepting a shorter path only if board validation passes. Also preserves connection IDs for preloaded copper checks. |
| [#4317](https://github.com/tscircuit/tscircuit-autorouter/pull/4317) | 🐌 Tiny | ShiboSoftwareDev | Adds Pipeline9 routing for remaining branches that attach to either endpoint of fixed copper, while preserving existing traces and validating clearance. Also registers the region-distance solver in both worker runtimes and updates the solver-utils dependency. |
| [#4299](https://github.com/tscircuit/tscircuit-autorouter/pull/4299) | 🐌 Tiny | ShiboSoftwareDev | Separates legacy KRT short stitches into individual traces and validates them against existing board geometry before publishing routed output. Unsafe overlaps now fail the solve without exposing stitched traces; legal interior-terminal stitches are retained. |
| [#4289](https://github.com/tscircuit/tscircuit-autorouter/pull/4289) | 🐌 Tiny | ShiboSoftwareDev | Updates BGA escape-input construction to account for pads already connected by fixed copper, calculate only remaining routing branches, and use surface-start routing when via access is unavailable. Also updates the BGA solver dependency. |
| [#4288](https://github.com/tscircuit/tscircuit-autorouter/pull/4288) | 🐌 Tiny | ShiboSoftwareDev | Adds a runnable H616 remaining-routing reproduction using captured Core input, asserting five new clock branches and snapshotting the resulting routing. No autorouter implementation changes are included; the full-board timeout remains unresolved. |
| [#4329](https://github.com/tscircuit/tscircuit-autorouter/pull/4329) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1186 to 0.0.1187; no implementation changes are included. |
| [#4326](https://github.com/tscircuit/tscircuit-autorouter/pull/4326) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1185 to 0.0.1186; no runtime implementation changes are shown. |
| [#4321](https://github.com/tscircuit/tscircuit-autorouter/pull/4321) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1184 to 0.0.1185; no implementation changes are included. |
| [#4318](https://github.com/tscircuit/tscircuit-autorouter/pull/4318) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1183 to 0.0.1184; no runtime implementation changes. |
| [#4308](https://github.com/tscircuit/tscircuit-autorouter/pull/4308) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1182 to 0.0.1183; no implementation changes are shown. |
| [#4292](https://github.com/tscircuit/tscircuit-autorouter/pull/4292) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.1181 to 0.0.1182; no implementation changes are included. |
| [#4290](https://github.com/tscircuit/tscircuit-autorouter/pull/4290) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.1180 to 0.0.1181; no implementation changes are included. |
| [#4327](https://github.com/tscircuit/tscircuit-autorouter/pull/4327) | 🐌 Tiny | AnasSarkiz | Updates the pinned tscircuitlength-matching-solver revision. The PR reports substantial DDR length-matching speedups, but the diff contains only a dependency pin change, not implementation changes in this repository. |
| [#4287](https://github.com/tscircuit/tscircuit-autorouter/pull/4287) | 🐌 Tiny | imrishabh18 | Adds a focused reproduction of Pipeline 9 port-point iteration exhaustion on the original six-layer scanner board, with a compressed input fixture and CI full-board test grouping. It does not change the solver or fix the routing failure. |

</details>

### [tscircuit/bus-lanes-solver](https://github.com/tscircuit/bus-lanes-solver)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#455](https://github.com/tscircuit/bus-lanes-solver/pull/455) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Adds via-aware trace length accounting to envelope compaction and surface-bus shortcuts, plus post-negotiation passes to recover outer-layer detours and preserve achieved timing compensation. The PR reports improved iCEPi DDR3 length matching and comparable AM3352 routing results. |
| [#449](https://github.com/tscircuit/bus-lanes-solver/pull/449) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Fixes branch routing so reached pads remain trace endpoints, branches can connect through existing same-net drills, and congestion checks distinguish a trees own copper from other trees. The changes address three focused autorouting cases and include tests for each. |
| [#451](https://github.com/tscircuit/bus-lanes-solver/pull/451) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Adds coordinated BGA bus landing and local package-exit planning: neighboring banks are placed together, bus copper is checked against remaining pad escapes, and a finer package-local grid handles large boards that exceed the full-board subdivision budget. Includes a fix for cropped-grid cell aliasing. |
| [#448](https://github.com/tscircuit/bus-lanes-solver/pull/448) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Improves bus-lane planning and surface-access preservation: landing selection considers total escape distance, compaction leaves planned pad escapes fixed, and access negotiation protects nearby pad exits, including surface pads with plated peers. Adds focused regression cases for long escapes and plated-peer access. |
| [#447](https://github.com/tscircuit/bus-lanes-solver/pull/447) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Improves fine-grid branch routing by checking diagonal segments against pad and via clearances, preserving legal tangents, sharing bidirectional-search queue storage, and counting both search fronts against the expansion budget. |
| [#391](https://github.com/tscircuit/bus-lanes-solver/pull/391) | 🐙 Minor | ⭐⭐ | ShiboSoftwareDev | Fixes bus-lane ordering when a bus wraps around both package corners, allowing the 17 J2-to-U1 signals in the SRJ13 example to route. Adds a focused routing regression test and SVG snapshot. |

<details>
<summary>🐌 Tiny Contributions (74)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#467](https://github.com/tscircuit/bus-lanes-solver/pull/467) | 🐌 Tiny | ShiboSoftwareDev | Improves smooth length tuning by preferring wider return loops where space permits, retrying at the original pitch when wider loops block neighboring lanes, and allowing a constrained retry that omits estimated via travel when that estimate prevents tuning. Adds focused tuning tests for return spacing, crowded lanes, and via-travel fallback. |
| [#466](https://github.com/tscircuit/bus-lanes-solver/pull/466) | 🐌 Tiny | ShiboSoftwareDev | Adds a bounded post-matching search that tries to shorten one bus lanes detour while preserving its via count, neighboring traces, length constraints, geometry, and surface-timing validity. The PR reports a shorter H616 address trace and recovered reference checks, with other DDR boards unchanged. |
| [#465](https://github.com/tscircuit/bus-lanes-solver/pull/465) | 🐌 Tiny | ShiboSoftwareDev | Adds differential-pair routing improvements: reserves adjacent lanes for skew-only pairs, aligns surface escape launches, and adjusts eligible bends to reduce pair skew while preserving routing constraints. |
| [#464](https://github.com/tscircuit/bus-lanes-solver/pull/464) | 🐌 Tiny | ShiboSoftwareDev | Adds estimated via travel to bus-length target matching when stackup depths are unavailable, while retaining planar constraints and explicit-depth precedence. Also adjusts carrier-layer retry ordering and smooth-length tuning behavior. The PR reports eliminating three H616 bus-skew errors without changing its via count. |
| [#462](https://github.com/tscircuit/bus-lanes-solver/pull/462) | 🐌 Tiny | ShiboSoftwareDev | Adds a timing-finishing pass that first attempts to equalize differential-pair lengths, then falls back to the configured tolerance if exact matching cannot be achieved. Used for fresh surface routes and branch-channel pair matching; board constraints remain unchanged. |
| [#461](https://github.com/tscircuit/bus-lanes-solver/pull/461) | 🐌 Tiny | ShiboSoftwareDev | Adds branch-access reservations and coordinated signal-layer and pair-transition planning so branched bus routing can preserve access for later taps without emitting extra traces. The PR reports improved end-to-end completion on several DDR samples and paired AM3352 benchmark results. |
| [#459](https://github.com/tscircuit/bus-lanes-solver/pull/459) | 🐌 Tiny | ShiboSoftwareDev | Adds matched differential-pair balancing and paired-detour trimming to surface-channel routing, tightens control-route refinement acceptance, and uses a single shallow lobe for small independent length corrections. Focused tests assert pair skew reduction, preservation of coupled sections and endpoints, paired trimming, and the small-correction target length. |
| [#458](https://github.com/tscircuit/bus-lanes-solver/pull/458) | 🐌 Tiny | ShiboSoftwareDev | Adds surface-channel negotiation for matched buses: it reserves paired crossings, routes data and control channels together, permits a lane to leave and return to another layer once, and falls back when the plan fails. The PR reports improved iCEPi routing metrics and successful AM3352 comparisons. |
| [#457](https://github.com/tscircuit/bus-lanes-solver/pull/457) | 🐌 Tiny | ShiboSoftwareDev | Adds pad-layer routing shortcuts for eligible bus signals and uses available through-via barrel span to reduce layer changes while respecting bus length and layer constraints. Also limits generated-escape tuning to explicitly permitted layers. |
| [#454](https://github.com/tscircuit/bus-lanes-solver/pull/454) | 🐌 Tiny | ShiboSoftwareDev | Adds stackup-aware via travel to signal-length measurement and length matching. Via distance is measured between the copper layers actually traversed; without layer depths, existing planar measurement remains unchanged. |
| [#445](https://github.com/tscircuit/bus-lanes-solver/pull/445) | 🐌 Tiny | ShiboSoftwareDev | Adds bidirectional branch search and local conflict repair for congested routes around fixed copper, with clearance certification and branch-bend shortening. The PR reports improved results on SRJ13 sample 25 and an AM3352 comparison, but the shown test diff does not establish focused routing-regression coverage. |
| [#453](https://github.com/tscircuit/bus-lanes-solver/pull/453) | 🐌 Tiny | ShiboSoftwareDev | Replaces the local branch-routing implementation with exports from the published tscircuitsolver-utils package, retaining Bus Lanes board selection and ownershipclearance responsibilities. The PR describes routing validation, but the final AM3352 comparison is pending. |
| [#444](https://github.com/tscircuit/bus-lanes-solver/pull/444) | 🐌 Tiny | ShiboSoftwareDev | Adds runtime support for untimed bus-lane terminal references, preserves terminal ordering, and searches for surface access around nearby pads. Also exposes branch routing for use with existing pad-to-pad copper. |
| [#442](https://github.com/tscircuit/bus-lanes-solver/pull/442) | 🐌 Tiny | ShiboSoftwareDev | Replaces the grid searchs heap queue with an indexed tournament tree, updating winners along a cells path and reusing freed slots. The PR reports faster queue-only workloads, with mixed end-to-end benchmark results and an acknowledged memory tradeoff. |
| [#433](https://github.com/tscircuit/bus-lanes-solver/pull/433) | 🐌 Tiny | ShiboSoftwareDev | Reworks dense-field bus planning to detect BGA pitch from pad locations, support rotatedreflected package coordinates and mixed trace widths, and restore requested widths and terminal order before validating the routed copper. |
| [#450](https://github.com/tscircuit/bus-lanes-solver/pull/450) | 🐌 Tiny | ShiboSoftwareDev | Fixes branch routing behavior in the bus-lanes solver: chamfered branch taps stay aligned with their original segment, short tap-to-via wires can be reconnected, fixed-terminal ordering is stabilized, and surface-access planning can handle shared exits. The PR reports substantially improved routing on two SRJ13 boards, with no DRC violations. |
| [#446](https://github.com/tscircuit/bus-lanes-solver/pull/446) | 🐌 Tiny | ShiboSoftwareDev | Improves bus-lane routing around crowded pad arrays by refining the grid when needed, reserving a pads sole reachable drill exit, and negotiating surface access while keeping temporary escape paths out of the bus output. |
| [#440](https://github.com/tscircuit/bus-lanes-solver/pull/440) | 🐌 Tiny | ShiboSoftwareDev | Optimizes bus-lane planning by stopping corridor expansion at the first invalid lane, caching first-plan attempts across bank orders, and avoiding a redundant span retry. The reported benchmark results are mixed: some SRJ13 samples improve, one regresses, and AM3352 timings are essentially unchanged. |
| [#438](https://github.com/tscircuit/bus-lanes-solver/pull/438) | 🐌 Tiny | ShiboSoftwareDev | Fixes dense-field routing when a side bus is omitted: return taps are identified from connector direction and folded using return depth, keeping the six affected vias in one column. Adds a focused regression test for the omission case. |
| [#443](https://github.com/tscircuit/bus-lanes-solver/pull/443) | 🐌 Tiny | ShiboSoftwareDev | Updates parallel-span scanning to classify each cross section once for both pin orders, distinguishing wire blockage that interrupts a span from drill keepouts that only prohibit launch or landing sites. Adds focused regression coverage for both cases. |
| [#436](https://github.com/tscircuit/bus-lanes-solver/pull/436) | 🐌 Tiny | ShiboSoftwareDev | Updates dense-field routing to plan folded rows from the selected branches, support selections with fewer branches or no shared tap, and finish tap connections before routing the crossing. The PR reports successful routing and zero DRC findings for three SRJ13-07 selections; it also reports no matched performance change for the AM3352 cases. |
| [#441](https://github.com/tscircuit/bus-lanes-solver/pull/441) | 🐌 Tiny | ShiboSoftwareDev | Adds solve-local caching of failed surface escape searches, keyed by gridlayout and occupancy, to avoid repeating negotiations across bank orders. The cache is bounded to one grids worth of cells and only records failures when both search directions fail before negotiation; successful candidates still undergo current geometry checks. |
| [#434](https://github.com/tscircuit/bus-lanes-solver/pull/434) | 🐌 Tiny | ShiboSoftwareDev | Replaces fixed-coordinate side-row detours with shared-window routing that routes the side rows and crossing return tracks together, reconnecting on a common straight section without extra vias. Also adjusts dense-row routing order and a ramp bank-size guard. |
| [#432](https://github.com/tscircuit/bus-lanes-solver/pull/432) | 🐌 Tiny | ShiboSoftwareDev | Changes dense-field escape planning so each shared BGA bridge receives one unit of flow and the solver can choose among interchangeable contacts; also rejects incompatible through-row placements before graph construction. The change updates production routing logic and adds a focused dense-bridge test. |
| [#437](https://github.com/tscircuit/bus-lanes-solver/pull/437) | 🐌 Tiny | ShiboSoftwareDev | Adds a BGA bridge-landing strategy that turns the via row as a group when ordinary landing routing fails, then reuses feasible landings across launch columns. The PR reports improved completion for two SRJ13 selections without DRC findings and no material regression in the AM3352 comparison. |
| [#435](https://github.com/tscircuit/bus-lanes-solver/pull/435) | 🐌 Tiny | ShiboSoftwareDev | Fixes dense-field pad-array detection for large, rotated grids by using consistent coordinate rounding, enlarges packed cut-coordinate stride, rejects impossible perimeter capacities before flow search, and indexes bank leads while validating missing or duplicate pins. |
| [#430](https://github.com/tscircuit/bus-lanes-solver/pull/430) | 🐌 Tiny | ShiboSoftwareDev | Adds coordinated routing for facing connector banks in dense BGA layouts, reserving the perpendicular connector approach during the joint search. The reported SRJ13 case improves selected-bus coverage from 5960 to 6060; the changes are in bus-lanes-solver, not tscircuitcore. |
| [#428](https://github.com/tscircuit/bus-lanes-solver/pull/428) | 🐌 Tiny | ShiboSoftwareDev | Adds a specialized interlocking-column routing path for neighboring ball-grid escapes, allowing selected buses in SRJ13 example 22 to route through shared row openings. The PR reports 1313 buses and 105105 signals connected with zero DRC findings; it also adds an executable reproduction case. |
| [#419](https://github.com/tscircuit/bus-lanes-solver/pull/419) | 🐌 Tiny | ShiboSoftwareDev | Adds blocked-edge replanning for bus routing: it completes affected package-edge escapes before planning neighboring banks, while preserving unaffected buses and rejecting incomplete retries. The SRJ13-09 case routes all 15 requested buses (140140 signals, zero reported DRC findings); the described AM3352 comparison reports no routing-quality change and a 7.1 P50 solve-time increase. |
| [#418](https://github.com/tscircuit/bus-lanes-solver/pull/418) | 🐌 Tiny | ShiboSoftwareDev | Adds package-row routing strategies and free-row search to route buses whose opposing connector exits would otherwise block one another. The SRJ13-13 case improves from 1111 buses incomplete to 1111 routed, with 9999 signals connected and zero DRC findings; this is a focused solver fix, not a broad autorouter improvement. |
| [#408](https://github.com/tscircuit/bus-lanes-solver/pull/408) | 🐌 Tiny | ShiboSoftwareDev | Adds a fallback that retries blocked bus routing by temporarily moving nearby routed banks, restoring displaced banks before accepting the attempt. The change includes an SRJ13 multi-bus routing regression case. |
| [#429](https://github.com/tscircuit/bus-lanes-solver/pull/429) | 🐌 Tiny | ShiboSoftwareDev | Adds a flow-based escape-row assignment and dense-field routing path for regular BGA grids with interleaved taps, improving the explicitly selected SRJ13SRJ12 bus coverage from 5860 to 5960. |
| [#427](https://github.com/tscircuit/bus-lanes-solver/pull/427) | 🐌 Tiny | ShiboSoftwareDev | Adds specialized routing for folded BGA ball rows and diagonal taps, splitting the escape at the via row and joining the surface routes back to the parallel section. The PR reports that SRJ13 example 02 routes all 13 selected buses with all 97 signals connected and zero DRC findings. |
| [#426](https://github.com/tscircuit/bus-lanes-solver/pull/426) | 🐌 Tiny | ShiboSoftwareDev | Adds specialized wrapped-channel routing so banks that wrap around a package edge can share a reserved channel, and adds an SRJ13 case showing the previously incomplete routing now connects all selected signals. This is a focused autorouter improvement, not a broad algorithm change. |
| [#425](https://github.com/tscircuit/bus-lanes-solver/pull/425) | 🐌 Tiny | ShiboSoftwareDev | Adds coordinated routing for adjacent edge banks, reopening and replanning two affected approaches together while keeping neighboring banks fixed. The SRJ13 case improves explicitly selected-bus coverage from 5460 to 5560; this is a focused autorouting improvement, not a broad algorithmic change. |
| [#424](https://github.com/tscircuit/bus-lanes-solver/pull/424) | 🐌 Tiny | ShiboSoftwareDev | Adds channel-aware planning and routing for parallel buses, allowing a bus to pass between pad rows when the outside route is blocked. The SRJ13-11 case is reported fully routed with all signals connected and no DRC findings. |
| [#421](https://github.com/tscircuit/bus-lanes-solver/pull/421) | 🐌 Tiny | ShiboSoftwareDev | Adds wrapped-bus routing layouts that reserve space inside a BGA turn for shorter taps, improving the SRJ13 example from incomplete routing to 1313 buses and 7979 signals connected. This is a focused routing improvement, not a systemic autorouter change. |
| [#416](https://github.com/tscircuit/bus-lanes-solver/pull/416) | 🐌 Tiny | ShiboSoftwareDev | Adds bus-routing logic to reserve separate drill clearances for branches sharing a pad, with staggered routing strategies for crowded pin fields. Includes a focused shared-pad drill-clearance test and two SRJ13 reproductions. |
| [#414](https://github.com/tscircuit/bus-lanes-solver/pull/414) | 🐌 Tiny | ShiboSoftwareDev | Adds joint planning for selected buses with interleaved pads or shared package ports, routes each bus as offsets of a common path, and handles terminals whose rounded grid locations differ from their pads. The change improves routing results on the cited SRJ13 cases without a measured AM3352 performance regression. |
| [#411](https://github.com/tscircuit/bus-lanes-solver/pull/411) | 🐌 Tiny | ShiboSoftwareDev | Adds shared-row BGA bus routing: it assembles neighboring bus lanes together, searches for surface connections while preserving parallel trunks, and validates the completed board before accepting the layout. The PR reports successful SRJ13 routes where the previous solver produced no complete route. |
| [#409](https://github.com/tscircuit/bus-lanes-solver/pull/409) | 🐌 Tiny | ShiboSoftwareDev | Adds a targeted fallback for moving a neighboring via row outward when a long surface detour blocks pads needed by the last bus. The SRJ13-05 regression test routes all 17 buses and checks completed routing, 136 traces, two vias per trace, and an SVG snapshot. |
| [#422](https://github.com/tscircuit/bus-lanes-solver/pull/422) | 🐌 Tiny | ShiboSoftwareDev | Adds opposing-row routing and covered-pad prioritization so selected SRJ13 buses can keep a return channel open around packages, improving routing coverage for examples 23 and 36. |
| [#415](https://github.com/tscircuit/bus-lanes-solver/pull/415) | 🐌 Tiny | ShiboSoftwareDev | Adds a targeted bus-routing retry that preserves a wide corridor and relocates crossing bus rows, improving the number of verified SRJ12SRJ13 selections from 4260 to 4360. The PR includes the SRJ13-19 repro fixture and reports connectivity, copper, and DRC results for the routed case. |
| [#412](https://github.com/tscircuit/bus-lanes-solver/pull/412) | 🐌 Tiny | ShiboSoftwareDev | Adds a bus-routing fallback that keeps two incoming via rows in place and shifts a neighboring row when competing layouts conflict. The change targets SRJ13 example 18 and reports routing all 83 requested signals with zero copper DRC findings. |
| [#410](https://github.com/tscircuit/bus-lanes-solver/pull/410) | 🐌 Tiny | ShiboSoftwareDev | Adds a retry strategy for one or two blocked bus banks: it slides the launch row and permits a return route around the package, retaining the plan only when the displaced bank also fits. The SRJ13 reproduction reports routing all 138 signals with zero copper DRC findings; the existing 14-bus result remains unchanged. |
| [#423](https://github.com/tscircuit/bus-lanes-solver/pull/423) | 🐌 Tiny | ShiboSoftwareDev | Adds routing strategies for buses sharing corner pads, including outer-corner reservations, branch and crossing rows, and ownership-aware trace searches. The change targets two SRJ13 cases where all selected buses and signals can now be routed. |
| [#417](https://github.com/tscircuit/bus-lanes-solver/pull/417) | 🐌 Tiny | ShiboSoftwareDev | Adds package-corner bus-row planning and routing, including row expansion that shifts complete drill rows while keeping pads fixed, plus retry alternatives for shared-port conflicts. It targets the SRJ13-40 case and adjusts surface-routing trial options. |
| [#384](https://github.com/tscircuit/bus-lanes-solver/pull/384) | 🐌 Tiny | ShiboSoftwareDev | Improves bus routing by trying planar routes before via-row routes, keeping neighboring lanes within their pitch through bends, and rejecting compaction moves that split a valid bundle. Adds focused lane-violation and routing assertions; reported SRJ12 completion rises from 510 to 1010. |
| [#397](https://github.com/tscircuit/bus-lanes-solver/pull/397) | 🐌 Tiny | ShiboSoftwareDev | Adds a grid-based branch-routing path for eligible two-layer boards with buses, routing remaining multi-terminal connections around fixed bus lanes. The path negotiates congestion, can assign escape vias for dense pad arrays, shortens branches, and validates connectivity and DRC before returning routes. |
| [#405](https://github.com/tscircuit/bus-lanes-solver/pull/405) | 🐌 Tiny | ShiboSoftwareDev | Expands bus-bank routing to try turned launches, narrower via-row spacing, alternate bank orders, and copper reservation. Updates the SRJ13 Example 25 regression test to require all 126 signals to route with two vias each and verify the rendered SVG snapshot. |
| [#402](https://github.com/tscircuit/bus-lanes-solver/pull/402) | 🐌 Tiny | ShiboSoftwareDev | Adds two SRJ13 routing reproductions for parallel-bus planning failures: an 8-signal J8U2 request and a 17-signal J2U1 request. No solver implementation is changed. |
| [#401](https://github.com/tscircuit/bus-lanes-solver/pull/401) | 🐌 Tiny | ShiboSoftwareDev | Adds shared-pad ownership handling when planning parallel buses and a side-exit via-row candidate for BGA pad rows. Updates the SRJ13 example 49 regression case from expecting routing failure to asserting completion, trace IDs, via counts, and an SVG snapshot. |
| [#399](https://github.com/tscircuit/bus-lanes-solver/pull/399) | 🐌 Tiny | ShiboSoftwareDev | Adds folded via-row projections, prioritizes facing launch rows, and rejects corridors whose lanes are not self-clear. The SRJ13 example 48 regression now routes all 14 bus connections; a full-board reproduction is also provided. |
| [#396](https://github.com/tscircuit/bus-lanes-solver/pull/396) | 🐌 Tiny | ShiboSoftwareDev | Adjusts parallel bus corridor generation and candidate scoring to avoid covering package-grid drill sites needed for inner-pad escapes. It adds wrappedreturn corridor options, identifies drill sites, and penalizes routes that block them. |
| [#392](https://github.com/tscircuit/bus-lanes-solver/pull/392) | 🐌 Tiny | ShiboSoftwareDev | Updates via-row projection so pins on the rear face of a package route around the nearest side and can join the same via row as front-face pins. Adds a focused SRJ13 example-04 regression test and SVG snapshot. |
| [#389](https://github.com/tscircuit/bus-lanes-solver/pull/389) | 🐌 Tiny | ShiboSoftwareDev | Fixes bus-lane pitch validation for tuning waves that contain a straight section between arcs. Adds an eight-bit trainer regression fixture and test that checks routing completion, trace count, and rendered output. |
| [#386](https://github.com/tscircuit/bus-lanes-solver/pull/386) | 🐌 Tiny | ShiboSoftwareDev | Retries parallel bus planning with a blocked bus first, allowing a narrow bus to yield a corridor to a wider one. Adds an SRJ13 example 20 regression case using board connection order. |
| [#406](https://github.com/tscircuit/bus-lanes-solver/pull/406) | 🐌 Tiny | ShiboSoftwareDev | Adds a fallback parallel-span planner for blocked buses. It searches for clear, aligned via-row channels, negotiates surface escapes to them, and keeps or discards the attempt based on complete routing validity. The SRJ13 example 16 regression test now asserts all 116 signals route with two vias each and checks an SVG snapshot. |
| [#403](https://github.com/tscircuit/bus-lanes-solver/pull/403) | 🐌 Tiny | ShiboSoftwareDev | Adds a multi-row BGA bus-routing strategy for qualifying two-layer buses. It reserves aligned landing vias and negotiates surface-layer escape routes, then integrates those candidates into bus-bank routing. The two SRJ13 reproductions now exercise complete routing, lane endpoints, via counts, clearance checks, and SVG snapshots. |
| [#400](https://github.com/tscircuit/bus-lanes-solver/pull/400) | 🐌 Tiny | ShiboSoftwareDev | Adds a focused, runnable reproduction using the SRJ13 example 49 fixture. It selects 15 connections across three buses that share U1 pads and asserts that the solver fails with no_planar_route; no implementation changes are included. |
| [#398](https://github.com/tscircuit/bus-lanes-solver/pull/398) | 🐌 Tiny | ShiboSoftwareDev | Adds a focused test-only reproduction using SRJ13 example 48, preserving the board obstacles and clearances while selecting 14 signals across two buses. It asserts that the solver reports bus_lane_violation; no implementation fix is included. |
| [#395](https://github.com/tscircuit/bus-lanes-solver/pull/395) | 🐌 Tiny | ShiboSoftwareDev | Fixes bus-via row projection when the first ordered pin falls on the preceding BGA row, allowing all eight J3U1 lanes to route while preserving lane order. Adds focused routing assertions and an SVG snapshot for the SRJ13 example. |
| [#394](https://github.com/tscircuit/bus-lanes-solver/pull/394) | 🐌 Tiny | ShiboSoftwareDev | Adds a focused reproduction using SRJ13 example 44 to show the J3 bus crossing a U1 row boundary is rejected with bus_lane_violation. The PR adds test and fixture data only; it does not implement the fix described in the PR text. |
| [#390](https://github.com/tscircuit/bus-lanes-solver/pull/390) | 🐌 Tiny | ShiboSoftwareDev | Adjusts via-row projection so short sideways offsets can use a single diagonal between turns, allowing the six J1-to-U1 lanes in SRJ13 example 46 to route. Adds a focused routing regression test and SVG snapshot. |
| [#385](https://github.com/tscircuit/bus-lanes-solver/pull/385) | 🐌 Tiny | ShiboSoftwareDev | Improves via-row selection for opposing pin rows: when no clear via row is available, routes can stay at tighter channel pitch longer before spreading. Adds an SRJ13 J1-to-U1 regression case and visual snapshot. |
| [#383](https://github.com/tscircuit/bus-lanes-solver/pull/383) | 🐌 Tiny | ShiboSoftwareDev | Adds two test-only reproductions for separated HDMI bus lanes in SRJ12 samples 006 and 009. Each test declares the bus, runs the pipeline solver, checks routing completion, and snapshots the visualization; solver implementation and behavior are unchanged. |
| [#404](https://github.com/tscircuit/bus-lanes-solver/pull/404) | 🐌 Tiny | ShiboSoftwareDev | Adds two focused SRJ13 bus-planning failure reproductions using preserved board obstacles and explicitly selected buses. No planner implementation changes are included. |
| [#387](https://github.com/tscircuit/bus-lanes-solver/pull/387) | 🐌 Tiny | ShiboSoftwareDev | Adds fallback routing at pad-grid pitch, generates diagonal via dogbones for square-pad rows, and prevents converging lanes from doubling back past prior bends. Focused SRJ13 reproductions cover BGA-pad clearance and bend spacing. |
| [#379](https://github.com/tscircuit/bus-lanes-solver/pull/379) | 🐌 Tiny | ShiboSoftwareDev | Adds grouped parallel routing for disjoint, untimed two-layer buses, placing aligned via rows and reserving each buss copper before routing the next. If a group cannot fit, planning falls back to the existing search. Adds an SRJ13 example 20 regression case. |
| [#382](https://github.com/tscircuit/bus-lanes-solver/pull/382) | 🐌 Tiny | ShiboSoftwareDev | Adds a guard in independent bus routing that rejects a paired route when it would push other lanes in a length-range-matched bus beyond the compact routing budget, allowing joint negotiation to find a better route. This is a focused autorouting improvement, not a systemic algorithm fix. |
| [#381](https://github.com/tscircuit/bus-lanes-solver/pull/381) | 🐌 Tiny | ShiboSoftwareDev | Updates bus-lane validation to accept ordered planar routes with differing pin pitches and length-tuning bends, while retaining the existing parallel-path check and via constraints. Adds a two-lane regression case and SVG snapshot. |
| [#377](https://github.com/tscircuit/bus-lanes-solver/pull/377) | 🐌 Tiny | ShiboSoftwareDev | Adds a constrained parallel-bus planner for aligned two-layer pin banks, preserving lane spacing through bends and shared via rows. Adds final route validation, including cached routes, plus an SRJ13 routing case and focused violation tests. |
| [#364](https://github.com/tscircuit/bus-lanes-solver/pull/364) | 🐌 Tiny | AnasSarkiz | Adds a focused H616 differential-pair routing reproduction that counts search steps, verifies the pair routes, and snapshots the resulting route with the step count. It does not change production code; the fix is stated to be in a separate PR. |
| [#365](https://github.com/tscircuit/bus-lanes-solver/pull/365) | 🐌 Tiny | AnasSarkiz | Caches first-end escape results across equivalent escape orders in coupled-pair routing, reducing repeated search work while preserving routes. The PR reports 329 to 209 search steps for the H616 pair, with no meaningful overall H616 phase-time improvement. |

</details>

### [tscircuit/rfc](https://github.com/tscircuit/rfc)


<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#34](https://github.com/tscircuit/rfc/pull/34) | 🐌 Tiny | ShiboSoftwareDev | Updates the transient channel simulation RFC to document implemented routed branches that meet at a pad, clarify unsupported junction types, and list the corresponding routed-trace and routed-loop diagnostics. No production implementation changes are included. |
| [#31](https://github.com/tscircuit/rfc/pull/31) | 🐌 Tiny | ShiboSoftwareDev | Updates the PCB transient channel simulation RFC to specify an ibisCorner option, corner-dependent rails, and handling of conflicting shared-reference voltages. No runtime implementation is included. |
| [#30](https://github.com/tscircuit/rfc/pull/30) | 🐌 Tiny | ShiboSoftwareDev | Updates the transient-channel-simulation RFC to specify an optional receiver-die waveform probe, its behavior, example usage, and alternatives. No runtime implementation or automated test is included. |

</details>

### [tscircuit/tscircuit.com](https://github.com/tscircuit/tscircuit.com)


<details>
<summary>🐌 Tiny Contributions (6)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6237](https://github.com/tscircuit/tscircuit.com/pull/6237) | 🐌 Tiny | ShiboSoftwareDev | Renames the Power Designer page to Power Design with a redirect that preserves URL state, and adds four bundled, editable regulator circuit examples with PCB previews. Updates the reference catalog and adds browser tests for navigation, filtering, registry failure handling, and rendered circuit data. |
| [#6252](https://github.com/tscircuit/tscircuit.com/pull/6252) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1898 to 0.0.1899; no repository implementation changes are shown. |
| [#6249](https://github.com/tscircuit/tscircuit.com/pull/6249) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1897 to 0.0.1898; no implementation change is included. |
| [#6247](https://github.com/tscircuit/tscircuit.com/pull/6247) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1896 to 0.0.1897; no implementation changes are shown. |
| [#6238](https://github.com/tscircuit/tscircuit.com/pull/6238) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1895 to 0.0.1896; no implementation changes are shown. |
| [#6251](https://github.com/tscircuit/tscircuit.com/pull/6251) | 🐌 Tiny | imrishabh18 | Updates package cards to fall back from an unavailable 3D preview to the PCB preview, and to show the circuit icon if neither image loads. Explicit PCB and schematic selections remain unchanged. This is a minor user-facing fix, not a core-library change. |

</details>

### [tscircuit/eval](https://github.com/tscircuit/eval)


<details>
<summary>🐌 Tiny Contributions (8)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6330](https://github.com/tscircuit/eval/pull/6330) | 🐌 Tiny | ShiboSoftwareDev | Updates Evals direct tscircuitkrt-wasm dependency from 0.1.11 to 0.1.12; no implementation changes are shown. |
| [#6316](https://github.com/tscircuit/eval/pull/6316) | 🐌 Tiny | ShiboSoftwareDev | Pins tscircuitkrt-wasm to version 0.1.11; the PR also includes a refreshed routing SVG snapshot. It does not change production implementation in this repository. |
| [#6351](https://github.com/tscircuit/eval/pull/6351) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1899 to 0.0.1900; no implementation changes are included. |
| [#6350](https://github.com/tscircuit/eval/pull/6350) | 🐌 Tiny | tscircuitbot | Updates versions of five tscircuit packages; no repository implementation changes are shown. |
| [#6347](https://github.com/tscircuit/eval/pull/6347) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.1898 to 0.0.1899; no implementation changes. |
| [#6337](https://github.com/tscircuit/eval/pull/6337) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.1897 to 0.0.1898; no implementation changes. |
| [#6317](https://github.com/tscircuit/eval/pull/6317) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.1896 to 0.0.1897; no implementation changes are included. |
| [#6346](https://github.com/tscircuit/eval/pull/6346) | 🐌 Tiny | seveibar | Updates project dependencies, including Core to 0.0.2551, and refreshes the expected C11337 supplier-warning snapshot. No production implementation changes are shown. |

</details>

### [tscircuit/svg.tscircuit.com](https://github.com/tscircuit/svg.tscircuit.com)


<details>
<summary>🐌 Tiny Contributions (19)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#3123](https://github.com/tscircuit/svg.tscircuit.com/pull/3123) | 🐌 Tiny | ShiboSoftwareDev | Updates Core and related rendering dependencies, refreshes two system-diagram snapshots, and adjusts the Biscuit Board test fixture to allow the edge-mounted USB-C connector shell to extend beyond the board outline. No production implementation is changed in this repository. |
| [#3122](https://github.com/tscircuit/svg.tscircuit.com/pull/3122) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3382 to 0.0.3383; no implementation changes are shown. |
| [#3119](https://github.com/tscircuit/svg.tscircuit.com/pull/3119) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3380 to 0.0.3381; no implementation changes are included. |
| [#3118](https://github.com/tscircuit/svg.tscircuit.com/pull/3118) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3379 to 0.0.3380. |
| [#3117](https://github.com/tscircuit/svg.tscircuit.com/pull/3117) | 🐌 Tiny | tscircuitbot | Updates the tscircuit package dependency from 0.0.3378 to 0.0.3379; no implementation changes are shown. |
| [#3116](https://github.com/tscircuit/svg.tscircuit.com/pull/3116) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuit dependency from 0.0.3377 to 0.0.3378; no repository implementation changes are shown. |
| [#3115](https://github.com/tscircuit/svg.tscircuit.com/pull/3115) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3376 to 0.0.3377; no implementation changes are included. |
| [#3114](https://github.com/tscircuit/svg.tscircuit.com/pull/3114) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuit dependency from 0.0.3375 to 0.0.3376; no implementation changes are included. |
| [#3120](https://github.com/tscircuit/svg.tscircuit.com/pull/3120) | 🐌 Tiny | tscircuitbot | Updates the tscircuit package dependency from 0.0.3381 to 0.0.3382; no implementation changes are included. |
| [#3111](https://github.com/tscircuit/svg.tscircuit.com/pull/3111) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3374 to 0.0.3375; no implementation changes are included. |
| [#3110](https://github.com/tscircuit/svg.tscircuit.com/pull/3110) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3373 to 0.0.3374; no implementation changes are included. |
| [#3109](https://github.com/tscircuit/svg.tscircuit.com/pull/3109) | 🐌 Tiny | tscircuitbot | Updates the tscircuit package from 0.0.3372 to 0.0.3373; no implementation changes are shown. |
| [#3108](https://github.com/tscircuit/svg.tscircuit.com/pull/3108) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuit package from 0.0.3370 to 0.0.3372; no repository implementation changes are shown. |
| [#3107](https://github.com/tscircuit/svg.tscircuit.com/pull/3107) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3369 to 0.0.3370; no implementation changes are included. |
| [#3106](https://github.com/tscircuit/svg.tscircuit.com/pull/3106) | 🐌 Tiny | tscircuitbot | Updates the tscircuit package dependency from 0.0.3366 to 0.0.3369; no implementation changes are shown. |
| [#3103](https://github.com/tscircuit/svg.tscircuit.com/pull/3103) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3365 to 0.0.3366; no implementation changes are shown. |
| [#3101](https://github.com/tscircuit/svg.tscircuit.com/pull/3101) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3363 to 0.0.3364; no implementation changes are shown. |
| [#3102](https://github.com/tscircuit/svg.tscircuit.com/pull/3102) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuit package version from 0.0.3364 to 0.0.3365; no implementation changes are included. |
| [#3100](https://github.com/tscircuit/svg.tscircuit.com/pull/3100) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3362 to 0.0.3363; no implementation changes are shown. |

</details>

### [tscircuit/docs](https://github.com/tscircuit/docs)


<details>
<summary>🐌 Tiny Contributions (5)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1086](https://github.com/tscircuit/docs/pull/1086) | 🐌 Tiny | ShiboSoftwareDev | Adds documentation for the krt autorouter preset, including a runnable board example and instructions for using the KRT factory directly with tscircuitcore. |
| [#1083](https://github.com/tscircuit/docs/pull/1083) | 🐌 Tiny | ShiboSoftwareDev | Renames the Power Designer guide to Power Design, updates links to the live page, replaces the guide screenshot, and clarifies how to open built-in examples in the editor. |
| [#1088](https://github.com/tscircuit/docs/pull/1088) | 🐌 Tiny | seveibar | Adds reference documentation for 20 datasheet elements, a fictional two-page datasheet example with downloadable source and SVGs, and a Docusaurus static-file configuration change. It documents existing functionality rather than implementing it. |
| [#1085](https://github.com/tscircuit/docs/pull/1085) | 🐌 Tiny | seveibar | Adds an overview of tsci quote and four command-reference pages, with a NEMA17 estimate example and a linked terminal screenshot. This is documentation-only; it does not change CLI behavior. |
| [#1067](https://github.com/tscircuit/docs/pull/1067) | 🐌 Tiny | 0hmX | Adds documentation for PCB channel signal-integrity simulation, IBIS models, eye diagrams, and CLI usage, including a two-layout example with generated plots. Extends the existing CircuitPreview component to render different code from the code used for its hosted preview when explicitly enabled. |

</details>

### [tscircuit/solver-utils](https://github.com/tscircuit/solver-utils)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#66](https://github.com/tscircuit/solver-utils/pull/66) | 🐌 Tiny | ShiboSoftwareDev | Adds shared surface-channel grid and congestion routing to connection-tree internals, supporting pending taps, attached copper and via-aware routing for branch searches. No board, schematic, footprint or UI change is shown. |
| [#65](https://github.com/tscircuit/solver-utils/pull/65) | 🐌 Tiny | ShiboSoftwareDev | Extracts shared two-layer grid routing for connection-tree branches into solver-utils, allowing callers such as Pipeline9 to route around fixed copper without depending on the bus solver. Adds a focused regression test for attaching at the nearer end of a fixed trace while preserving that trace. |

</details>

### [tscircuit/trace-simplification-solver](https://github.com/tscircuit/trace-simplification-solver)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#86](https://github.com/tscircuit/trace-simplification-solver/pull/86) | 🐌 Tiny | ShiboSoftwareDev | Adds a deferred chamfer-finishing pass for repaired right-angle routes, preserving junctions and avoiding cuts blocked by existing copper. Standalone simplification retains its existing order. |
| [#85](https://github.com/tscircuit/trace-simplification-solver/pull/85) | 🐌 Tiny | ShiboSoftwareDev | Adds a final-pass chamfer for clear right-angle joins between simplified trace paths, while avoiding corners near same-net junctions and vias. A focused test checks endpoint preservation, path validity, and turn angles near a pad. |

</details>

### [tscircuit/bga-escape-routing-solver](https://github.com/tscircuit/bga-escape-routing-solver)


<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#28](https://github.com/tscircuit/bga-escape-routing-solver/pull/28) | 🐌 Tiny | ShiboSoftwareDev | Adds native-connection routing when callers omit pointPairs, while retaining explicit pair graphs and supporting supplied copper. Also adds fixed-via drill-clearance handling and a debugger page for the STM32 routing case. |
| [#27](https://github.com/tscircuit/bga-escape-routing-solver/pull/27) | 🐌 Tiny | ShiboSoftwareDev | Adds BGA routing support for starting tracks directly on permitted signal-layer pads when local via drilling is blocked, with joint escape qualification and connectivity checks. |
| [#26](https://github.com/tscircuit/bga-escape-routing-solver/pull/26) | 🐌 Tiny | ShiboSoftwareDev | Updates BGA terminal pairing to treat terminals connected by supplied fixed copper as one component, preserving their physical IDs and routing only missing branches. Adds a captured H616 regression test. |

</details>

### [tscircuit/signal-integrity-pipeline](https://github.com/tscircuit/signal-integrity-pipeline)


<details>
<summary>🐌 Tiny Contributions (9)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#399](https://github.com/tscircuit/signal-integrity-pipeline/pull/399) | 🐌 Tiny | ShiboSoftwareDev | Adds support for simulating routed branches made from separate two-port traces meeting at a pad. Copper loops and traces with other than two ports remain rejected, with updated diagnostics and documentation. |
| [#398](https://github.com/tscircuit/signal-integrity-pipeline/pull/398) | 🐌 Tiny | ShiboSoftwareDev | Adds a routed tee board fixture and a focused test reproducing the planners rejection of a branch at a receiver pad. No runtime implementation change or fix is included. |
| [#392](https://github.com/tscircuit/signal-integrity-pipeline/pull/392) | 🐌 Tiny | ShiboSoftwareDev | Updates route-transition analysis to identify routed ground vias through the full connectivity map, allowing them to serve as return stitches. A focused test verifies the via is selected, return inductance is produced, and return-path validation succeeds. |
| [#391](https://github.com/tscircuit/signal-integrity-pipeline/pull/391) | 🐌 Tiny | ShiboSoftwareDev | Adds a focused test reproducing routed ground vias being missed as return stitches, causing an unresolved supply-reference error. No implementation fix is included. |
| [#412](https://github.com/tscircuit/signal-integrity-pipeline/pull/412) | 🐌 Tiny | 0hmX | Requires dielectric-characteristic rows to determine a shared stackup frequency and uses measured row values when constructing the simulation stackup, rather than writing a scalar frequency onto the simulation copy. Updates documentation and fixtures accordingly. |
| [#413](https://github.com/tscircuit/signal-integrity-pipeline/pull/413) | 🐌 Tiny | 0hmX | Adds per-laminate loss tangent support to routed RLGC and workbench solves, including nearest-laminate inheritance for copper gaps and diagnostics for missing or invalid values. |
| [#390](https://github.com/tscircuit/signal-integrity-pipeline/pull/390) | 🐌 Tiny | 0hmX | Updates simulation planning and copper-geometry extraction to derive material properties from Circuit JSON pcb_stackup, reject ambiguous or incomplete stackups with structured diagnostics, and preserve resolved values for simulation results. |
| [#389](https://github.com/tscircuit/signal-integrity-pipeline/pull/389) | 🐌 Tiny | 0hmX | Updates the development dependency and minimum peer requirement for circuit-json to 0.0.572 so the package accepts the schema version containing dielectric measurement-frequency fields. No material values or runtime implementation are added. |
| [#394](https://github.com/tscircuit/signal-integrity-pipeline/pull/394) | 🐌 Tiny | 0hmX | Splits existing parser and independent-solve tests into focused cases, extracts a shared binary waveform fixture, and adds assertions for invalid binary payloads and crossing-capacitor solve behavior. No production implementation changes. |

</details>

### [tscircuit/tscircuit](https://github.com/tscircuit/tscircuit)


<details>
<summary>🐌 Tiny Contributions (38)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6838](https://github.com/tscircuit/tscircuit/pull/6838) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3383 to 0.0.3384; no implementation changes are included. |
| [#6837](https://github.com/tscircuit/tscircuit/pull/6837) | 🐌 Tiny | tscircuitbot | Updates versions of several tscircuit packages and circuit-to-svg; no implementation changes are shown. |
| [#6833](https://github.com/tscircuit/tscircuit/pull/6833) | 🐌 Tiny | tscircuitbot | Updates versions of tscircuitcapacity-autorouter, tscircuitcore, and tscircuitsolver-utils; no implementation changes are shown. |
| [#6824](https://github.com/tscircuit/tscircuit/pull/6824) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcli dependency from 0.1.2513 to 0.1.2514; no repository implementation changes are shown. |
| [#6834](https://github.com/tscircuit/tscircuit/pull/6834) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3382 to 0.0.3383; no implementation changes are included. |
| [#6832](https://github.com/tscircuit/tscircuit/pull/6832) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3381 to 0.0.3382; no runtime implementation changes are included. |
| [#6831](https://github.com/tscircuit/tscircuit/pull/6831) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcli dependency from 0.1.2514 to 0.1.2515; no implementation changes are included. |
| [#6830](https://github.com/tscircuit/tscircuit/pull/6830) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3380 to 0.0.3381; no implementation changes are included. |
| [#6829](https://github.com/tscircuit/tscircuit/pull/6829) | 🐌 Tiny | tscircuitbot | Automated package update for tscircuitcli; no implementation changes are shown. |
| [#6827](https://github.com/tscircuit/tscircuit/pull/6827) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3379 to 0.0.3380; no implementation changes. |
| [#6826](https://github.com/tscircuit/tscircuit/pull/6826) | 🐌 Tiny | tscircuitbot | Automated update of tscircuit dependencies; no implementation changes are shown. |
| [#6825](https://github.com/tscircuit/tscircuit/pull/6825) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3378 to 0.0.3379; no implementation changes are shown. |
| [#6823](https://github.com/tscircuit/tscircuit/pull/6823) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3377 to 0.0.3378; no implementation changes are included. |
| [#6822](https://github.com/tscircuit/tscircuit/pull/6822) | 🐌 Tiny | tscircuitbot | Automated update of the tscircuitcli package; no implementation changes are shown. |
| [#6821](https://github.com/tscircuit/tscircuit/pull/6821) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3376 to 0.0.3377; no implementation changes. |
| [#6820](https://github.com/tscircuit/tscircuit/pull/6820) | 🐌 Tiny | tscircuitbot | Updates versions of three tscircuit packages in package.json; no implementation changes are included. |
| [#6817](https://github.com/tscircuit/tscircuit/pull/6817) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3375 to 0.0.3376; no implementation changes are included. |
| [#6815](https://github.com/tscircuit/tscircuit/pull/6815) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3374 to 0.0.3375; no implementation changes are included. |
| [#6814](https://github.com/tscircuit/tscircuit/pull/6814) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2544 to 0.0.2545; no implementation changes are included. |
| [#6813](https://github.com/tscircuit/tscircuit/pull/6813) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3373 to 0.0.3374; no implementation changes. |
| [#6812](https://github.com/tscircuit/tscircuit/pull/6812) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2543 to 0.0.2544; the diff contains no implementation changes. |
| [#6811](https://github.com/tscircuit/tscircuit/pull/6811) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3371 to 0.0.3373; no implementation changes. |
| [#6810](https://github.com/tscircuit/tscircuit/pull/6810) | 🐌 Tiny | tscircuitbot | Updates the tscircuitchecks and tscircuitcore dependency versions; no implementation changes are included. |
| [#6816](https://github.com/tscircuit/tscircuit/pull/6816) | 🐌 Tiny | tscircuitbot | Automated dependency update; no implementation changes are shown. |
| [#6809](https://github.com/tscircuit/tscircuit/pull/6809) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3370 to 0.0.3371; no runtime code changes. |
| [#6808](https://github.com/tscircuit/tscircuit/pull/6808) | 🐌 Tiny | tscircuitbot | Updates package versions for tscircuitcli and several related tscircuit packages; no repository implementation changes are shown. |
| [#6803](https://github.com/tscircuit/tscircuit/pull/6803) | 🐌 Tiny | tscircuitbot | Updates tscircuitcore from 0.0.2538 to 0.0.2539 and circuit-json from 0.0.573 to 0.0.574; no in-repository implementation changes are shown. |
| [#6804](https://github.com/tscircuit/tscircuit/pull/6804) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3369 to 0.0.3370; no implementation changes. |
| [#6800](https://github.com/tscircuit/tscircuit/pull/6800) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3368 to 0.0.3369; no implementation changes are included. |
| [#6798](https://github.com/tscircuit/tscircuit/pull/6798) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3367 to 0.0.3368; no implementation changes are shown. |
| [#6796](https://github.com/tscircuit/tscircuit/pull/6796) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3366 to 0.0.3367; no runtime implementation changes are shown. |
| [#6799](https://github.com/tscircuit/tscircuit/pull/6799) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2537 to 0.0.2538; no implementation changes are shown. |
| [#6797](https://github.com/tscircuit/tscircuit/pull/6797) | 🐌 Tiny | tscircuitbot | Updates the pinned circuit-json dependency from 0.0.572 to 0.0.573; no implementation changes are shown. |
| [#6795](https://github.com/tscircuit/tscircuit/pull/6795) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore dependency from 0.0.2536 to 0.0.2537; no implementation changes are shown. |
| [#6794](https://github.com/tscircuit/tscircuit/pull/6794) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3365 to 0.0.3366; no runtime implementation changes are shown. |
| [#6793](https://github.com/tscircuit/tscircuit/pull/6793) | 🐌 Tiny | tscircuitbot | Updates the tscircuitrunframe dependency from 0.0.3399 to 0.0.3400; no implementation changes are shown. |
| [#6792](https://github.com/tscircuit/tscircuit/pull/6792) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3364 to 0.0.3365; no implementation changes. |
| [#6791](https://github.com/tscircuit/tscircuit/pull/6791) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcore and tscircuitcapacity-autorouter dependency versions. |

</details>

### [tscircuit/circuit-json](https://github.com/tscircuit/circuit-json)


<details>
<summary>🐌 Tiny Contributions (5)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1118](https://github.com/tscircuit/circuit-json/pull/1118) | 🐌 Tiny | tscircuitbot | Updates the package version in package.json from 0.0.573 to 0.0.575; no implementation changes are shown. |
| [#1110](https://github.com/tscircuit/circuit-json/pull/1110) | 🐌 Tiny | tscircuitbot | Bumps the circuit-json package version from 0.0.572 to 0.0.573; no implementation changes are included. |
| [#1116](https://github.com/tscircuit/circuit-json/pull/1116) | 🐌 Tiny | seveibar | Adds schema support for independent nominal-voltage and charging-current limits on source nets, do_not_place on source components, and structured power-inrush warning paths. Includes focused round-trip and validation tests for partial limits, explicit zero current, and warning paths. |
| [#1113](https://github.com/tscircuit/circuit-json/pull/1113) | 🐌 Tiny | 0hmX | Removes the obsolete dielectric measurement-frequency field from the PCB stackup schema, TypeScript interface, README, and tests. Frequency-specific measurements are represented in dielectric_characteristics instead; parsing no longer converts the removed field. |
| [#1108](https://github.com/tscircuit/circuit-json/pull/1108) | 🐌 Tiny | 0hmX | Changes DatasheetDocument from an interface to a type alias so it is assignable to Recordstring, unknown. The schema and runtime output remain unchanged; consumers relying on declaration merging must adapt. |

</details>

### [tscircuit/runframe](https://github.com/tscircuit/runframe)


<details>
<summary>🐌 Tiny Contributions (7)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6686](https://github.com/tscircuit/runframe/pull/6686) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3402 to 0.0.3403; no runtime implementation changes are shown. |
| [#6685](https://github.com/tscircuit/runframe/pull/6685) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1898 to 0.0.1899; no implementation changes are shown. |
| [#6683](https://github.com/tscircuit/runframe/pull/6683) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3400 to 0.0.3402; no runtime implementation changes. |
| [#6682](https://github.com/tscircuit/runframe/pull/6682) | 🐌 Tiny | tscircuitbot | Updates the tscircuiteval dependency from 0.0.1895 to 0.0.1898; no implementation changes are included. |
| [#6666](https://github.com/tscircuit/runframe/pull/6666) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.3399 to 0.0.3400; no implementation changes. |
| [#6665](https://github.com/tscircuit/runframe/pull/6665) | 🐌 Tiny | tscircuitbot | Updates the circuit-json-to-kicad dependency from 0.0.285 to 0.0.287; no implementation changes are included. |
| [#6680](https://github.com/tscircuit/runframe/pull/6680) | 🐌 Tiny | seveibar | Adds jsdoms EventTarget to the isolated globals in three viewer test fixtures so Radix dropdown interactions work without ERR_INVALID_THIS. No production code changes. |

</details>

### [tscircuit/cli](https://github.com/tscircuit/cli)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#6063](https://github.com/tscircuit/cli/pull/6063) | 🐙 Minor | ⭐⭐ | Abse2001 | Updates the CircuitHub CLI integration to normalize current and legacy uploadsession IDs, use current import tags, recover safely from ambiguous imports, and read current pricing fields while preserving exact totals, nulls, currency, and offer ordering. |

<details>
<summary>🐌 Tiny Contributions (5)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6102](https://github.com/tscircuit/cli/pull/6102) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2514 to 0.1.2515; no implementation changes. |
| [#6097](https://github.com/tscircuit/cli/pull/6097) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2513 to 0.1.2514; no runtime behavior changes. |
| [#6082](https://github.com/tscircuit/cli/pull/6082) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.1.2512 to 0.1.2513; no implementation changes. |
| [#6051](https://github.com/tscircuit/cli/pull/6051) | 🐌 Tiny | 0hmX | Adds tsci simulate --workers for PCB simulations, validates worker counts and supported simulation inputs, checks PCB stackup materials before IBIS loading, and configures typical IBIS and ideal supply defaults. Also upgrades simulation-related dependencies. |
| [#6096](https://github.com/tscircuit/cli/pull/6096) | 🐌 Tiny | Abse2001 | Updates the JLCPCB quote dependency from 0.0.6 to 0.0.7 and adds a CLI regression test for carrier freight pricing at 7.62 kg. |

</details>

### [tscircuit/circuit-json-to-kicad](https://github.com/tscircuit/circuit-json-to-kicad)


<details>
<summary>🐌 Tiny Contributions (9)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1023](https://github.com/tscircuit/circuit-json-to-kicad/pull/1023) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.289 to 0.0.290; no implementation changes. |
| [#1022](https://github.com/tscircuit/circuit-json-to-kicad/pull/1022) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.288 to 0.0.289; no implementation changes are included. |
| [#1008](https://github.com/tscircuit/circuit-json-to-kicad/pull/1008) | 🐌 Tiny | tscircuitbot | Bumps the package version from 0.0.287 to 0.0.288; no implementation changes are included. |
| [#1014](https://github.com/tscircuit/circuit-json-to-kicad/pull/1014) | 🐌 Tiny | MustafaMulla29 | Adds a focused reproduction for capacitor legs shifting when an unrelated wire crosses above them; no implementation fix is included. |
| [#1006](https://github.com/tscircuit/circuit-json-to-kicad/pull/1006) | 🐌 Tiny | MustafaMulla29 | Allows bends belonging to the same schematic wire to share KiCad grid rows or columns, reducing unnecessary displacement of pins and other components while retaining connection checks. Also omits zero-length wires produced when endpoints snap to the same grid point. |
| [#1005](https://github.com/tscircuit/circuit-json-to-kicad/pull/1005) | 🐌 Tiny | MustafaMulla29 | Adds a focused schematic-export reproduction for a crowded chip distorting pins on unrelated parts in KiCad. The PR documents the failure but does not fix it. |
| [#1015](https://github.com/tscircuit/circuit-json-to-kicad/pull/1015) | 🐌 Tiny | MustafaMulla29 | Adjusts schematic grid alignment so symbol bodies shift to reduce slanted pin leads while preserving pin and wire placement. Adds focused coverage for straightened capacitor legs and a symbol-body boundary case, with updated schematic snapshots. |
| [#1003](https://github.com/tscircuit/circuit-json-to-kicad/pull/1003) | 🐌 Tiny | MustafaMulla29 | Corrects schematic text-size conversion in the KiCad exporter: a shared helper applies the 34 capital-height factor and a measured 0.8 width-to-height ratio to notes, titles, custom-symbol text, and custom reference names. Fixed-size ordinary properties remain unchanged. |
| [#1002](https://github.com/tscircuit/circuit-json-to-kicad/pull/1002) | 🐌 Tiny | MustafaMulla29 | Adds a focused reproduction of oversized schematic titles in KiCad compared with tscircuit. It does not change production implementation. |

</details>

### [tscircuit/circuit-json-to-jlcpcb-quote](https://github.com/tscircuit/circuit-json-to-jlcpcb-quote)


<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#22](https://github.com/tscircuit/circuit-json-to-jlcpcb-quote/pull/22) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.6 to 0.0.7; no implementation changes are included. |
| [#20](https://github.com/tscircuit/circuit-json-to-jlcpcb-quote/pull/20) | 🐌 Tiny | seveibar | Reworks JLCPCB quote freight and billable-weight estimation using sampled carrier-specific US rates, area-dependent assembly weight, and explicit freight-only overrides. Updates quote documentation, site labels, and focused shipping and quote tests. |
| [#19](https://github.com/tscircuit/circuit-json-to-jlcpcb-quote/pull/19) | 🐌 Tiny | seveibar | Replaces the shipping-cost heuristic with sampled JLCPCB US freight brackets, updates billable-weight estimation, and clarifies that freight overrides exclude separately calculated duties, fees, and taxes. Adds NEMA17 quote and freight-calibration cases. The development circuit-json dependency is also updated. |

</details>

### [tscircuit/motorcontrol](https://github.com/tscircuit/motorcontrol)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#96](https://github.com/tscircuit/motorcontrol/pull/96) | 🐙 Minor | ⭐⭐ | seveibar | Fixes false motion-supervision stops during telemetry reporting on the CH32X035SS8812T NEMA17 firmware. It precomputes invariant telemetry fields, timestamps motion checks after foreground processing, retries refused USB packets without advancing the transmit offset, and adds timing and trip diagnostics. |

<details>
<summary>🐌 Tiny Contributions (13)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#100](https://github.com/tscircuit/motorcontrol/pull/100) | 🐌 Tiny | seveibar | Updates the Motorcontrol Desktop download page with a new signed-release tag, macOS minimum-version information, platform-specific usage instructions, and a Mac screenshot showing an eight-board simulation while retaining the browser example link. |
| [#99](https://github.com/tscircuit/motorcontrol/pull/99) | 🐌 Tiny | seveibar | Adds a native AppKitWebKit window for the packaged Mac app, including navigation, menus, dialogs, downloads, and window restoration. It also binds the local server to numeric loopback to avoid a reverse-DNS startup delay. Windows and explicit browser launches retain the browser workflow. |
| [#98](https://github.com/tscircuit/motorcontrol/pull/98) | 🐌 Tiny | seveibar | Adds a Motorcontrol Desktop download page with installer links, checksums, bulk-flashing information, and a mobile navigation link; updates documentation to point to the page. |
| [#97](https://github.com/tscircuit/motorcontrol/pull/97) | 🐌 Tiny | seveibar | Adds a desktop bulk-flashing and motor spin-test workflow for SS8812T NEMA17 controllers, including parallel programming, device identity and startup verification, cancellation, and CSV result export. Also bundles a Rust USB programmer and exposes the batch station through the desktop and website. |
| [#95](https://github.com/tscircuit/motorcontrol/pull/95) | 🐌 Tiny | seveibar | Adds support for the SS8812Ts advertised 800 RPM ceiling across microstepping resolutions, including resolution-aware speed limits in the motor bench while preserving older firmware and board limits. The PR also describes firmware timing and safety-interlock changes. |
| [#94](https://github.com/tscircuit/motorcontrol/pull/94) | 🐌 Tiny | seveibar | Adds session-scoped unsafe-voltage confirmation for NEMA17 controls, clears consent on session interruptions, and displays an unsafe-mode warning. Also handles the boards fixed alarm threshold and firmware version classification, and updates voltage documentation. |
| [#93](https://github.com/tscircuit/motorcontrol/pull/93) | 🐌 Tiny | seveibar | Adds guarded 9121520 V USB-PD control for the SS8812T motor, including firmware integration and dashboard safeguards that require explicit confirmation for elevated voltage, plus telemetry and buildtest changes. |
| [#90](https://github.com/tscircuit/motorcontrol/pull/90) | 🐌 Tiny | seveibar | Adds a downloadable two-color Bambu Studio project and exteriorinterior rendering for the NEMA17 R5 cover, with catalog information for the printer, nozzle, materials, and part assignments. The R3 spacer remains a separate download. |
| [#54](https://github.com/tscircuit/motorcontrol/pull/54) | 🐌 Tiny | seveibar | Adds CH32 NEMA8 firmware and integrates NEMA8NEMA17 devices with Motorcontrols existing detection, motion, settings, and firmware flows. Also prevents a pending Step from starting after Stop during power-up. |
| [#89](https://github.com/tscircuit/motorcontrol/pull/89) | 🐌 Tiny | seveibar | Adds a downloadable NEMA17 Variant 2 cover with a 2 mm roof, CAD files, and an interactive preview entry on the existing Assets page. The change also adds geometry, hash, and link regression tests; physical fit remains unverified. |
| [#88](https://github.com/tscircuit/motorcontrol/pull/88) | 🐌 Tiny | seveibar | Adds a separate Test buzzer action for controllers advertising both LED identification and buzzer support, while retaining the existing find action for single-capability boards. The action sends the beep command and is intended to be unavailable during motion or holding. Updates the checked-in dashboard bundle and tests. |
| [#87](https://github.com/tscircuit/motorcontrol/pull/87) | 🐌 Tiny | seveibar | Removes the grid-reinforced 2 mm NEMA17 cover from the catalog and Assets page and removes its STL and STEP downloads. Other NEMA17 cover variants and the NEMA23 catalog remain unchanged. |
| [#86](https://github.com/tscircuit/motorcontrol/pull/86) | 🐌 Tiny | seveibar | Adds STEP-format downloads for four existing NEMA17 flat-top cover variants, updates the asset catalog and generated Assets page, and adds regression checks for paired filenames, links, checksums, and solid records. |

</details>

### [tscircuit/props](https://github.com/tscircuit/props)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1149](https://github.com/tscircuit/props/pull/1149) | 🐌 Tiny | seveibar | Adds optional nominalVoltage and maxChargingCurrent net properties, validating units and normalizing values to SI units. This provides schema support for charging checks but does not implement the checks themselves. |
| [#1143](https://github.com/tscircuit/props/pull/1143) | 🐌 Tiny | seveibar | Adds datasheet schema validation for unique physical pin numbers and strictly increasing plot ticks within explicit axis domains. Includes focused regression tests and removes a duplicate PR-preview workflow; generated overview changes include unrelated stale simulation comments. |

</details>

### [tscircuit/circuit-to-svg](https://github.com/tscircuit/circuit-to-svg)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1032](https://github.com/tscircuit/circuit-to-svg/pull/1032) | 🐌 Tiny | seveibar | Adds Circuit JSON datasheet rendering, producing standalone, paginated SVGs with text, tables, figures, schematics, and cross-page references. Includes usage documentation, a timer fixture, and focused tests for ordering, selection, pagination, links, and invalid relationships. |

</details>

### [tscircuit/devices.tscircuit.com](https://github.com/tscircuit/devices.tscircuit.com)


<details>
<summary>🐌 Tiny Contributions (8)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#15](https://github.com/tscircuit/devices.tscircuit.com/pull/15) | 🐌 Tiny | seveibar | Updates the Motorcontrol Desktop link on the devices page to open the platform-specific installer page. |
| [#14](https://github.com/tscircuit/devices.tscircuit.com/pull/14) | 🐌 Tiny | seveibar | Adds a Motorcontrol Desktop releases link beside Documentation in the Devices header, with responsive wrapping for narrow screens. No device behavior changes. |
| [#9](https://github.com/tscircuit/devices.tscircuit.com/pull/9) | 🐌 Tiny | seveibar | Adds a NEMA17 USB-C stepper-driver guide, datasheet, and CAD mounting materials to the device documentation. The guide explains connections, power-supply cautions, serial commands, and mounting dimensions for an existing board revision. |
| [#10](https://github.com/tscircuit/devices.tscircuit.com/pull/10) | 🐌 Tiny | seveibar | Updates the NEMA17 device guide, datasheet, and listings to identify the SS8812T variant and show its revised cover artwork. |
| [#13](https://github.com/tscircuit/devices.tscircuit.com/pull/13) | 🐌 Tiny | seveibar | Clarifies the NEMA17 guides USB PD power requirements and tested voltage points, and updates the Rev. C datasheet. This is a documentation-only change; it does not change runtime behavior or introduce a new page or component. |
| [#11](https://github.com/tscircuit/devices.tscircuit.com/pull/11) | 🐌 Tiny | seveibar | Adds documentation for the StepperOnline 17HE15-1504S motor, including an assembly illustration, connector compatibility guidance, and a clarification about rated versus board-set current. No runtime implementation changes are shown. |
| [#7](https://github.com/tscircuit/devices.tscircuit.com/pull/7) | 🐌 Tiny | seveibar | Adds an Auto Detect flow for supported USB devices, including interactive contact-switch identification, serial identity checks, confirmationretry, and a default follow-mode LED preference that preserves explicit overrides. Adds browser simulation coverage and updates user documentation. |
| [#6](https://github.com/tscircuit/devices.tscircuit.com/pull/6) | 🐌 Tiny | seveibar | Adds manual and follow-mode status LED controls to Toggle Switch cards, saves LED preferences per card, and drives the CH340C active-low DTR output through WebUSB or Web Serial. LED write failures leave switch readings available, and disconnect turns the LED off. Updates the picker and documentation naming. |

</details>

### [tscircuit/jlcpcb-manufacturing-specs](https://github.com/tscircuit/jlcpcb-manufacturing-specs)


<details>
<summary>🐌 Tiny Contributions (4)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#21](https://github.com/tscircuit/jlcpcb-manufacturing-specs/pull/21) | 🐌 Tiny | 0hmX | Updates JLCPCB stackup data to represent dielectric properties as frequency-indexed characteristics, adds prepreg-specific loss and permittivity values, and migrates away from the obsolete frequency field. Also updates documentation and the circuit-json development dependency. |
| [#22](https://github.com/tscircuit/jlcpcb-manufacturing-specs/pull/22) | 🐌 Tiny | 0hmX | Adds construction-specific dielectric loss values and frequency rows to JLCPCB stackup presets, replacing uniform prepreg loss estimates while preserving existing core estimates. |
| [#20](https://github.com/tscircuit/jlcpcb-manufacturing-specs/pull/20) | 🐌 Tiny | 0hmX | Adds estimated 1 GHz dielectric loss, soldermask loss, and copper roughness properties to all JLCPCB stackup presets, including soldermask on previously uncovered presets. Documents the material estimates and updates the circuit-json development dependency; the public lookup API remains unchanged. |
| [#17](https://github.com/tscircuit/jlcpcb-manufacturing-specs/pull/17) | 🐌 Tiny | Abse2001 | Adds and publicly exports a typed JLCPCB BGA manufacturing rule setting the minimum pad width to 0.25 mm, with README documentation clarifying that circular pads are measured by diameter. |

</details>

### [tscircuit/tscircuit-pullrequest-deterministic-checks](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#25](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/25) | 🐌 Tiny | 0hmX | Adds a dependency-policy check that flags direct tscircuitcore additions or updates when a package also directly depends on tscircuit, warns about unchanged dual declarations, and permits core-only packages to update. Also records removed-line positions to reconstruct prior manifests. |

</details>

### [tscircuit/length-matching-solver](https://github.com/tscircuit/length-matching-solver)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#129](https://github.com/tscircuit/length-matching-solver/pull/129) | 🐙 Minor | ⭐⭐ | AnasSarkiz | Caches nearby copper geometry and clearance bounds across meander-depth probes, substantially reducing repeated scans while preserving route output and clearance decisions. Adds focused work-count and geometry-validation regressions. |

<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#123](https://github.com/tscircuit/length-matching-solver/pull/123) | 🐌 Tiny | MustafaMulla29 | Fixes differential-pair 45-degree smoothing so it preserves the spacing selected by rerouting instead of rejecting otherwise valid wider pairs. Adds a focused regression test and updates its visual snapshot. |
| [#122](https://github.com/tscircuit/length-matching-solver/pull/122) | 🐌 Tiny | MustafaMulla29 | Adds a focused reproduction for a differential-pair rerouting failure with a 1.25 mm gap. The PR does not include the fix; it points to a separate follow-up PR. |

</details>

### [tscircuit/contribution-tracker](https://github.com/tscircuit/contribution-tracker)


<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#473](https://github.com/tscircuit/contribution-tracker/pull/473) | 🐌 Tiny | Abse2001 | Adds a protected, manually initiated monthly sponsorship workflow that previews and reconciles eligible invoice invitations from the selected months CSV, with authorization, environment, and duplicate-send safeguards. Includes operating documentation and focused automated tests. |
| [#468](https://github.com/tscircuit/contribution-tracker/pull/468) | 🐌 Tiny | Abse2001 | Adds month- and recipient-scoped exclusions for six verified prior payments, with the same checks in preview and sending. Changed, hidden, duplicate, or current-period expenses are rejected; preview reports excluded payments separately so they neither block a new invitation nor count as October sponsorship payments. |
| [#464](https://github.com/tscircuit/contribution-tracker/pull/464) | 🐌 Tiny | Abse2001 | Moves the Open Collective sponsorship workflows and supporting code, data, tests, and documentation from September to October 2026. It also scopes reviewed test-expense exclusions to September so they cannot silently affect October, while retaining period-specific payment matching and create-once behavior. |

</details>

### [tscircuit/tscircuit-desktop](https://github.com/tscircuit/tscircuit-desktop)


<details>
<summary>🐌 Tiny Contributions (5)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#67](https://github.com/tscircuit/tscircuit-desktop/pull/67) | 🐌 Tiny | Abse2001 | Migrates the shared CircuitHub quote service to normalize new and legacy offer-price fields while preserving the saved-quote format. It validates required subtotals and keeps prices separated by revision; the UI layout is unchanged. |
| [#66](https://github.com/tscircuit/tscircuit-desktop/pull/66) | 🐌 Tiny | Abse2001 | Migrates CircuitHub design uploads to upload sessions, adds compatibility and recovery handling, updates existing-project classification and import-note UI, and fixes generated-viewer cache behavior in preview captures. |
| [#54](https://github.com/tscircuit/tscircuit-desktop/pull/54) | 🐌 Tiny | Abse2001 | Polishes circuit-toolbar tooltips with compact styling and contextual hints, showing the Placement tooltip only while that action is disabled. Also adds a development-only no-cache header for generated viewer assets. |
| [#68](https://github.com/tscircuit/tscircuit-desktop/pull/68) | 🐌 Tiny | Abse2001 | Fixes Linux release packaging validation to select the stable AppImage filename when an update feed is present, while retaining the versioned filename for previews. Adds tests that run the workflows Bash selection against release and preview fixtures. |
| [#70](https://github.com/tscircuit/tscircuit-desktop/pull/70) | 🐌 Tiny | Abse2001 | Excludes duplicate ConPTY DLLEXE build inputs from Windows package archives while retaining the runtime copies and license, preventing those redundant files from consuming the Windows payload budget. |

</details>

### [tscircuit/checks](https://github.com/tscircuit/checks)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#641](https://github.com/tscircuit/checks/pull/641) | 🐌 Tiny | GokulPandi-M | Adds a focused reproduction of a false circular-keepout clearance error for an audio-player VBUS trace. It does not change production code or fix the checker. |

</details>

### [tscircuit/jlcsearch](https://github.com/tscircuit/jlcsearch)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#697](https://github.com/tscircuit/jlcsearch/pull/697) | 🐌 Tiny | imrishabh18 | Adds a Humidity Sensors HTMLJSON listing, derived archive table, live JLCPCB catalog refresh, filtering, and automated sync integration. Includes humidity and moisture categories, specifications, stock-state handling, and documented exclusionsdefaults. |
| [#696](https://github.com/tscircuit/jlcsearch/pull/696) | 🐌 Tiny | imrishabh18 | Adds a Pressure Sensors category page and JSON endpoint, backed by a derived table built from archive and live JLCPCB listings. Includes pressure-specific filters, preservation of unknown versus zero stock, metadata enrichment and exclusions, sync workflow integration, documentation, and focused tests. |

</details>

### [tscircuit/models.tscircuit.com](https://github.com/tscircuit/models.tscircuit.com)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#14](https://github.com/tscircuit/models.tscircuit.com/pull/14) | 🐌 Tiny | imrishabh18 | Adds a STEPPERONLINE 34HS31-6004S1-specific NEMA34 previewexport model, including its keyed shaft, flange details, rear casting, and shortened cable. Preserves configurable variants and separates NEMA34 download-cache identities by spec. |

</details>

### [tscircuit/product-handbook](https://github.com/tscircuit/product-handbook)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#2](https://github.com/tscircuit/product-handbook/pull/2) | 🐌 Tiny | imrishabh18 | Adds a fabrication checklist requirement for motor-controller USB-C port orientation and 12.85 mm center-to-center spacing, with verification in the PCB layout and 1:1 mechanical template. |

</details>

## Changes by Contributor

### [ShiboSoftwareDev](https://github.com/ShiboSoftwareDev)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#76](https://github.com/tscircuit/krt-wasm/pull/76) | 🐳 Major | ⭐⭐⭐ | Adds adaptive recovery to the standard KRT autorouter: retries blocked routes on finer grids, repairs branch connectivity, audits clearance and required connections, and preserves rotated-pad escape bends. Includes focused routing and copper-audit tests plus visual snapshot tests. |
| [#6331](https://github.com/tscircuit/core/pull/6331) | 🐙 Minor | ⭐⭐ | Passes copper-layer center depths from the board stackup into routing data and uses known via spans when calculating trace lengths, retaining the existing fallback when depths are unavailable. This supports more accurate bus length matching on stacked boards. |
| [#6259](https://github.com/tscircuit/core/pull/6259) | 🐙 Minor | ⭐⭐ | Corrects inversion of bottom-side PCB placement transforms during pin-1 frame recovery, fixing fabrication rotation output while leaving PCB geometry and native CAD poses unchanged. Adds focused orientation and fabrication regression coverage. |
| [#4300](https://github.com/tscircuit/tscircuit-autorouter/pull/4300) | 🐙 Minor | ⭐⭐ | Fixes DRC conversion of imported circular SRJ pads so their copper geometry remains circular instead of being treated as a square. Adds focused clearance checks and a visual snapshot for the corner case. |
| [#70](https://github.com/tscircuit/krt-wasm/pull/70) | 🐙 Minor | ⭐⭐ | Improves autorouting with pad-clearance checks, legal pad-center vias, same-net via spacing, blocked-net prioritization, and targeted rip-upretry behavior. Adds focused routing tests and visual snapshots for the cases described. |
| [#455](https://github.com/tscircuit/bus-lanes-solver/pull/455) | 🐙 Minor | ⭐⭐ | Adds via-aware trace length accounting to envelope compaction and surface-bus shortcuts, plus post-negotiation passes to recover outer-layer detours and preserve achieved timing compensation. The PR reports improved iCEPi DDR3 length matching and comparable AM3352 routing results. |
| [#449](https://github.com/tscircuit/bus-lanes-solver/pull/449) | 🐙 Minor | ⭐⭐ | Fixes branch routing so reached pads remain trace endpoints, branches can connect through existing same-net drills, and congestion checks distinguish a trees own copper from other trees. The changes address three focused autorouting cases and include tests for each. |
| [#451](https://github.com/tscircuit/bus-lanes-solver/pull/451) | 🐙 Minor | ⭐⭐ | Adds coordinated BGA bus landing and local package-exit planning: neighboring banks are placed together, bus copper is checked against remaining pad escapes, and a finer package-local grid handles large boards that exceed the full-board subdivision budget. Includes a fix for cropped-grid cell aliasing. |
| [#448](https://github.com/tscircuit/bus-lanes-solver/pull/448) | 🐙 Minor | ⭐⭐ | Improves bus-lane planning and surface-access preservation: landing selection considers total escape distance, compaction leaves planned pad escapes fixed, and access negotiation protects nearby pad exits, including surface pads with plated peers. Adds focused regression cases for long escapes and plated-peer access. |
| [#447](https://github.com/tscircuit/bus-lanes-solver/pull/447) | 🐙 Minor | ⭐⭐ | Improves fine-grid branch routing by checking diagonal segments against pad and via clearances, preserving legal tangents, sharing bidirectional-search queue storage, and counting both search fronts against the expansion budget. |
| [#391](https://github.com/tscircuit/bus-lanes-solver/pull/391) | 🐙 Minor | ⭐⭐ | Fixes bus-lane ordering when a bus wraps around both package corners, allowing the 17 J2-to-U1 signals in the SRJ13 example to route. Adds a focused routing regression test and SVG snapshot. |

<details>
<summary>🐌 Tiny Contributions (113)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#34](https://github.com/tscircuit/rfc/pull/34) | 🐌 Tiny | Updates the transient channel simulation RFC to document implemented routed branches that meet at a pad, clarify unsupported junction types, and list the corresponding routed-trace and routed-loop diagnostics. No production implementation changes are included. |
| [#31](https://github.com/tscircuit/rfc/pull/31) | 🐌 Tiny | Updates the PCB transient channel simulation RFC to specify an ibisCorner option, corner-dependent rails, and handling of conflicting shared-reference voltages. No runtime implementation is included. |
| [#30](https://github.com/tscircuit/rfc/pull/30) | 🐌 Tiny | Updates the transient-channel-simulation RFC to specify an optional receiver-die waveform probe, its behavior, example usage, and alternatives. No runtime implementation or automated test is included. |
| [#6335](https://github.com/tscircuit/core/pull/6335) | 🐌 Tiny | Updates bus-lane routing to reserve access for connections in the next phase and aligns via-length tuning with Cores default estimate when stackup depths are unavailable. Also adopts published autorouter, Bus Lanes, and Solver Utils versions. |
| [#6329](https://github.com/tscircuit/core/pull/6329) | 🐌 Tiny | Adds ten SRJ13 autorouting benchmark board fixtures and documents their bus groups and routing-request counts; it does not change production implementation. |
| [#6324](https://github.com/tscircuit/core/pull/6324) | 🐌 Tiny | Updates the pinned tscircuitbus-lanes-solver package from 0.0.96 to 0.0.97. The PR reports upstream routing fixes and performance gains, but this repository change contains only a dependency update. |
| [#6328](https://github.com/tscircuit/core/pull/6328) | 🐌 Tiny | Updates three solver dependency pins to published versions containing upstream bus-routing and Pipeline9 fixes. No production implementation changes are included in this PR. |
| [#6327](https://github.com/tscircuit/core/pull/6327) | 🐌 Tiny | Adds five runnable SRJ13 board examples and a local runnerverifier for exercising mixed bus-lane and ordinary routing. No production routing implementation is changed; the examples are outside the regular test suite. |
| [#6306](https://github.com/tscircuit/core/pull/6306) | 🐌 Tiny | Pins tscircuitbus-lanes-solver to version 0.0.96; the PR contains no in-repository implementation changes. |
| [#6293](https://github.com/tscircuit/core/pull/6293) | 🐌 Tiny | Updates the pinned bus-lanes-solver package from 0.0.91 to 0.0.92. The PR reports improved bus routing behavior from the published package, but makes no implementation changes in this repository. |
| [#6305](https://github.com/tscircuit/core/pull/6305) | 🐌 Tiny | Updates only the pinned tscircuitbus-lanes-solver dependency from 0.0.93 to 0.0.94. The reported routing improvements come from the dependency; this PR changes no Core implementation, fixtures, snapshots, or assertions. |
| [#6294](https://github.com/tscircuit/core/pull/6294) | 🐌 Tiny | Updates only the pinned tscircuitbus-lanes-solver package from 0.0.92 to 0.0.93. The PR reports improved solver results, but Cores API and routing phases are unchanged and this diff adds no implementation. |
| [#6288](https://github.com/tscircuit/core/pull/6288) | 🐌 Tiny | Updates the pinned tscircuitbus-lanes-solver version from 0.0.86 to 0.0.91. The reported routing improvements come from the upstream dependency; this PR changes no implementation, tests, or snapshots in this repository. |
| [#6258](https://github.com/tscircuit/core/pull/6258) | 🐌 Tiny | Adds a focused reproduction of the public bottom-mounted SMAJ16A fabrication-export bug. The test preserves the incorrect bottom rotation and contrasts it with a correctly exported top control; it makes no production-code fix. |
| [#6237](https://github.com/tscircuit/tscircuit.com/pull/6237) | 🐌 Tiny | Renames the Power Designer page to Power Design with a redirect that preserves URL state, and adds four bundled, editable regulator circuit examples with PCB previews. Updates the reference catalog and adds browser tests for navigation, filtering, registry failure handling, and rendered circuit data. |
| [#6330](https://github.com/tscircuit/eval/pull/6330) | 🐌 Tiny | Updates Evals direct tscircuitkrt-wasm dependency from 0.1.11 to 0.1.12; no implementation changes are shown. |
| [#6316](https://github.com/tscircuit/eval/pull/6316) | 🐌 Tiny | Pins tscircuitkrt-wasm to version 0.1.11; the PR also includes a refreshed routing SVG snapshot. It does not change production implementation in this repository. |
| [#3123](https://github.com/tscircuit/svg.tscircuit.com/pull/3123) | 🐌 Tiny | Updates Core and related rendering dependencies, refreshes two system-diagram snapshots, and adjusts the Biscuit Board test fixture to allow the edge-mounted USB-C connector shell to extend beyond the board outline. No production implementation is changed in this repository. |
| [#1086](https://github.com/tscircuit/docs/pull/1086) | 🐌 Tiny | Adds documentation for the krt autorouter preset, including a runnable board example and instructions for using the KRT factory directly with tscircuitcore. |
| [#1083](https://github.com/tscircuit/docs/pull/1083) | 🐌 Tiny | Renames the Power Designer guide to Power Design, updates links to the live page, replaces the guide screenshot, and clarifies how to open built-in examples in the editor. |
| [#4324](https://github.com/tscircuit/tscircuit-autorouter/pull/4324) | 🐌 Tiny | Adds a preloaded-trace tap planner to Pipeline 9, allowing remaining pads to connect to fixed bus traces across multiple copper layers. It validates port identities and physical endpoints, preserves the existing two-layer planners priority, and falls back when routing-grid requirements are not met. |
| [#4322](https://github.com/tscircuit/tscircuit-autorouter/pull/4322) | 🐌 Tiny | Adds a final chamfering pass after Pipeline 9 repair and width refinement, keeping chamfers disabled during repair search. It validates the finished routes and tightens the RP2040 motor-controller route-length assertion. |
| [#4319](https://github.com/tscircuit/tscircuit-autorouter/pull/4319) | 🐌 Tiny | Adds post-via-removal shortcutting for doubled-back routes, accepting a shorter path only if board validation passes. Also preserves connection IDs for preloaded copper checks. |
| [#4317](https://github.com/tscircuit/tscircuit-autorouter/pull/4317) | 🐌 Tiny | Adds Pipeline9 routing for remaining branches that attach to either endpoint of fixed copper, while preserving existing traces and validating clearance. Also registers the region-distance solver in both worker runtimes and updates the solver-utils dependency. |
| [#4299](https://github.com/tscircuit/tscircuit-autorouter/pull/4299) | 🐌 Tiny | Separates legacy KRT short stitches into individual traces and validates them against existing board geometry before publishing routed output. Unsafe overlaps now fail the solve without exposing stitched traces; legal interior-terminal stitches are retained. |
| [#4289](https://github.com/tscircuit/tscircuit-autorouter/pull/4289) | 🐌 Tiny | Updates BGA escape-input construction to account for pads already connected by fixed copper, calculate only remaining routing branches, and use surface-start routing when via access is unavailable. Also updates the BGA solver dependency. |
| [#4288](https://github.com/tscircuit/tscircuit-autorouter/pull/4288) | 🐌 Tiny | Adds a runnable H616 remaining-routing reproduction using captured Core input, asserting five new clock branches and snapshotting the resulting routing. No autorouter implementation changes are included; the full-board timeout remains unresolved. |
| [#66](https://github.com/tscircuit/solver-utils/pull/66) | 🐌 Tiny | Adds shared surface-channel grid and congestion routing to connection-tree internals, supporting pending taps, attached copper and via-aware routing for branch searches. No board, schematic, footprint or UI change is shown. |
| [#65](https://github.com/tscircuit/solver-utils/pull/65) | 🐌 Tiny | Extracts shared two-layer grid routing for connection-tree branches into solver-utils, allowing callers such as Pipeline9 to route around fixed copper without depending on the bus solver. Adds a focused regression test for attaching at the nearer end of a fixed trace while preserving that trace. |
| [#73](https://github.com/tscircuit/krt-wasm/pull/73) | 🐌 Tiny | Adds benchmark tooling for trying shared KRT routing profiles and recovering blocked branches, with checks for missing nets and zero-length traces. Includes a camera-board recovery replay and benchmark documentation; it does not demonstrate a change to the production autorouter implementation. |
| [#68](https://github.com/tscircuit/krt-wasm/pull/68) | 🐌 Tiny | Updates the vendored KRT kernel and routing adapter to preserve retained copper as an obstacle, handle omitted buses and same-net aliases, and avoid trace-ID collisions. Adds focused routing tests and visual snapshots for the changed cases. |
| [#69](https://github.com/tscircuit/krt-wasm/pull/69) | 🐌 Tiny | Updates autorouting behavior to preserve SRJ identifiers and pad layers across WASM, emit distinct multipin branches, join existing net trees at nearby terminals, handle rotated obstacles and legal pad escapes, and report or adapt search-budget exhaustion. |
| [#467](https://github.com/tscircuit/bus-lanes-solver/pull/467) | 🐌 Tiny | Improves smooth length tuning by preferring wider return loops where space permits, retrying at the original pitch when wider loops block neighboring lanes, and allowing a constrained retry that omits estimated via travel when that estimate prevents tuning. Adds focused tuning tests for return spacing, crowded lanes, and via-travel fallback. |
| [#466](https://github.com/tscircuit/bus-lanes-solver/pull/466) | 🐌 Tiny | Adds a bounded post-matching search that tries to shorten one bus lanes detour while preserving its via count, neighboring traces, length constraints, geometry, and surface-timing validity. The PR reports a shorter H616 address trace and recovered reference checks, with other DDR boards unchanged. |
| [#465](https://github.com/tscircuit/bus-lanes-solver/pull/465) | 🐌 Tiny | Adds differential-pair routing improvements: reserves adjacent lanes for skew-only pairs, aligns surface escape launches, and adjusts eligible bends to reduce pair skew while preserving routing constraints. |
| [#464](https://github.com/tscircuit/bus-lanes-solver/pull/464) | 🐌 Tiny | Adds estimated via travel to bus-length target matching when stackup depths are unavailable, while retaining planar constraints and explicit-depth precedence. Also adjusts carrier-layer retry ordering and smooth-length tuning behavior. The PR reports eliminating three H616 bus-skew errors without changing its via count. |
| [#462](https://github.com/tscircuit/bus-lanes-solver/pull/462) | 🐌 Tiny | Adds a timing-finishing pass that first attempts to equalize differential-pair lengths, then falls back to the configured tolerance if exact matching cannot be achieved. Used for fresh surface routes and branch-channel pair matching; board constraints remain unchanged. |
| [#461](https://github.com/tscircuit/bus-lanes-solver/pull/461) | 🐌 Tiny | Adds branch-access reservations and coordinated signal-layer and pair-transition planning so branched bus routing can preserve access for later taps without emitting extra traces. The PR reports improved end-to-end completion on several DDR samples and paired AM3352 benchmark results. |
| [#459](https://github.com/tscircuit/bus-lanes-solver/pull/459) | 🐌 Tiny | Adds matched differential-pair balancing and paired-detour trimming to surface-channel routing, tightens control-route refinement acceptance, and uses a single shallow lobe for small independent length corrections. Focused tests assert pair skew reduction, preservation of coupled sections and endpoints, paired trimming, and the small-correction target length. |
| [#458](https://github.com/tscircuit/bus-lanes-solver/pull/458) | 🐌 Tiny | Adds surface-channel negotiation for matched buses: it reserves paired crossings, routes data and control channels together, permits a lane to leave and return to another layer once, and falls back when the plan fails. The PR reports improved iCEPi routing metrics and successful AM3352 comparisons. |
| [#457](https://github.com/tscircuit/bus-lanes-solver/pull/457) | 🐌 Tiny | Adds pad-layer routing shortcuts for eligible bus signals and uses available through-via barrel span to reduce layer changes while respecting bus length and layer constraints. Also limits generated-escape tuning to explicitly permitted layers. |
| [#454](https://github.com/tscircuit/bus-lanes-solver/pull/454) | 🐌 Tiny | Adds stackup-aware via travel to signal-length measurement and length matching. Via distance is measured between the copper layers actually traversed; without layer depths, existing planar measurement remains unchanged. |
| [#445](https://github.com/tscircuit/bus-lanes-solver/pull/445) | 🐌 Tiny | Adds bidirectional branch search and local conflict repair for congested routes around fixed copper, with clearance certification and branch-bend shortening. The PR reports improved results on SRJ13 sample 25 and an AM3352 comparison, but the shown test diff does not establish focused routing-regression coverage. |
| [#453](https://github.com/tscircuit/bus-lanes-solver/pull/453) | 🐌 Tiny | Replaces the local branch-routing implementation with exports from the published tscircuitsolver-utils package, retaining Bus Lanes board selection and ownershipclearance responsibilities. The PR describes routing validation, but the final AM3352 comparison is pending. |
| [#444](https://github.com/tscircuit/bus-lanes-solver/pull/444) | 🐌 Tiny | Adds runtime support for untimed bus-lane terminal references, preserves terminal ordering, and searches for surface access around nearby pads. Also exposes branch routing for use with existing pad-to-pad copper. |
| [#442](https://github.com/tscircuit/bus-lanes-solver/pull/442) | 🐌 Tiny | Replaces the grid searchs heap queue with an indexed tournament tree, updating winners along a cells path and reusing freed slots. The PR reports faster queue-only workloads, with mixed end-to-end benchmark results and an acknowledged memory tradeoff. |
| [#433](https://github.com/tscircuit/bus-lanes-solver/pull/433) | 🐌 Tiny | Reworks dense-field bus planning to detect BGA pitch from pad locations, support rotatedreflected package coordinates and mixed trace widths, and restore requested widths and terminal order before validating the routed copper. |
| [#450](https://github.com/tscircuit/bus-lanes-solver/pull/450) | 🐌 Tiny | Fixes branch routing behavior in the bus-lanes solver: chamfered branch taps stay aligned with their original segment, short tap-to-via wires can be reconnected, fixed-terminal ordering is stabilized, and surface-access planning can handle shared exits. The PR reports substantially improved routing on two SRJ13 boards, with no DRC violations. |
| [#446](https://github.com/tscircuit/bus-lanes-solver/pull/446) | 🐌 Tiny | Improves bus-lane routing around crowded pad arrays by refining the grid when needed, reserving a pads sole reachable drill exit, and negotiating surface access while keeping temporary escape paths out of the bus output. |
| [#440](https://github.com/tscircuit/bus-lanes-solver/pull/440) | 🐌 Tiny | Optimizes bus-lane planning by stopping corridor expansion at the first invalid lane, caching first-plan attempts across bank orders, and avoiding a redundant span retry. The reported benchmark results are mixed: some SRJ13 samples improve, one regresses, and AM3352 timings are essentially unchanged. |
| [#438](https://github.com/tscircuit/bus-lanes-solver/pull/438) | 🐌 Tiny | Fixes dense-field routing when a side bus is omitted: return taps are identified from connector direction and folded using return depth, keeping the six affected vias in one column. Adds a focused regression test for the omission case. |
| [#443](https://github.com/tscircuit/bus-lanes-solver/pull/443) | 🐌 Tiny | Updates parallel-span scanning to classify each cross section once for both pin orders, distinguishing wire blockage that interrupts a span from drill keepouts that only prohibit launch or landing sites. Adds focused regression coverage for both cases. |
| [#436](https://github.com/tscircuit/bus-lanes-solver/pull/436) | 🐌 Tiny | Updates dense-field routing to plan folded rows from the selected branches, support selections with fewer branches or no shared tap, and finish tap connections before routing the crossing. The PR reports successful routing and zero DRC findings for three SRJ13-07 selections; it also reports no matched performance change for the AM3352 cases. |
| [#441](https://github.com/tscircuit/bus-lanes-solver/pull/441) | 🐌 Tiny | Adds solve-local caching of failed surface escape searches, keyed by gridlayout and occupancy, to avoid repeating negotiations across bank orders. The cache is bounded to one grids worth of cells and only records failures when both search directions fail before negotiation; successful candidates still undergo current geometry checks. |
| [#434](https://github.com/tscircuit/bus-lanes-solver/pull/434) | 🐌 Tiny | Replaces fixed-coordinate side-row detours with shared-window routing that routes the side rows and crossing return tracks together, reconnecting on a common straight section without extra vias. Also adjusts dense-row routing order and a ramp bank-size guard. |
| [#432](https://github.com/tscircuit/bus-lanes-solver/pull/432) | 🐌 Tiny | Changes dense-field escape planning so each shared BGA bridge receives one unit of flow and the solver can choose among interchangeable contacts; also rejects incompatible through-row placements before graph construction. The change updates production routing logic and adds a focused dense-bridge test. |
| [#437](https://github.com/tscircuit/bus-lanes-solver/pull/437) | 🐌 Tiny | Adds a BGA bridge-landing strategy that turns the via row as a group when ordinary landing routing fails, then reuses feasible landings across launch columns. The PR reports improved completion for two SRJ13 selections without DRC findings and no material regression in the AM3352 comparison. |
| [#435](https://github.com/tscircuit/bus-lanes-solver/pull/435) | 🐌 Tiny | Fixes dense-field pad-array detection for large, rotated grids by using consistent coordinate rounding, enlarges packed cut-coordinate stride, rejects impossible perimeter capacities before flow search, and indexes bank leads while validating missing or duplicate pins. |
| [#430](https://github.com/tscircuit/bus-lanes-solver/pull/430) | 🐌 Tiny | Adds coordinated routing for facing connector banks in dense BGA layouts, reserving the perpendicular connector approach during the joint search. The reported SRJ13 case improves selected-bus coverage from 5960 to 6060; the changes are in bus-lanes-solver, not tscircuitcore. |
| [#428](https://github.com/tscircuit/bus-lanes-solver/pull/428) | 🐌 Tiny | Adds a specialized interlocking-column routing path for neighboring ball-grid escapes, allowing selected buses in SRJ13 example 22 to route through shared row openings. The PR reports 1313 buses and 105105 signals connected with zero DRC findings; it also adds an executable reproduction case. |
| [#419](https://github.com/tscircuit/bus-lanes-solver/pull/419) | 🐌 Tiny | Adds blocked-edge replanning for bus routing: it completes affected package-edge escapes before planning neighboring banks, while preserving unaffected buses and rejecting incomplete retries. The SRJ13-09 case routes all 15 requested buses (140140 signals, zero reported DRC findings); the described AM3352 comparison reports no routing-quality change and a 7.1 P50 solve-time increase. |
| [#418](https://github.com/tscircuit/bus-lanes-solver/pull/418) | 🐌 Tiny | Adds package-row routing strategies and free-row search to route buses whose opposing connector exits would otherwise block one another. The SRJ13-13 case improves from 1111 buses incomplete to 1111 routed, with 9999 signals connected and zero DRC findings; this is a focused solver fix, not a broad autorouter improvement. |
| [#408](https://github.com/tscircuit/bus-lanes-solver/pull/408) | 🐌 Tiny | Adds a fallback that retries blocked bus routing by temporarily moving nearby routed banks, restoring displaced banks before accepting the attempt. The change includes an SRJ13 multi-bus routing regression case. |
| [#429](https://github.com/tscircuit/bus-lanes-solver/pull/429) | 🐌 Tiny | Adds a flow-based escape-row assignment and dense-field routing path for regular BGA grids with interleaved taps, improving the explicitly selected SRJ13SRJ12 bus coverage from 5860 to 5960. |
| [#427](https://github.com/tscircuit/bus-lanes-solver/pull/427) | 🐌 Tiny | Adds specialized routing for folded BGA ball rows and diagonal taps, splitting the escape at the via row and joining the surface routes back to the parallel section. The PR reports that SRJ13 example 02 routes all 13 selected buses with all 97 signals connected and zero DRC findings. |
| [#426](https://github.com/tscircuit/bus-lanes-solver/pull/426) | 🐌 Tiny | Adds specialized wrapped-channel routing so banks that wrap around a package edge can share a reserved channel, and adds an SRJ13 case showing the previously incomplete routing now connects all selected signals. This is a focused autorouter improvement, not a broad algorithm change. |
| [#425](https://github.com/tscircuit/bus-lanes-solver/pull/425) | 🐌 Tiny | Adds coordinated routing for adjacent edge banks, reopening and replanning two affected approaches together while keeping neighboring banks fixed. The SRJ13 case improves explicitly selected-bus coverage from 5460 to 5560; this is a focused autorouting improvement, not a broad algorithmic change. |
| [#424](https://github.com/tscircuit/bus-lanes-solver/pull/424) | 🐌 Tiny | Adds channel-aware planning and routing for parallel buses, allowing a bus to pass between pad rows when the outside route is blocked. The SRJ13-11 case is reported fully routed with all signals connected and no DRC findings. |
| [#421](https://github.com/tscircuit/bus-lanes-solver/pull/421) | 🐌 Tiny | Adds wrapped-bus routing layouts that reserve space inside a BGA turn for shorter taps, improving the SRJ13 example from incomplete routing to 1313 buses and 7979 signals connected. This is a focused routing improvement, not a systemic autorouter change. |
| [#416](https://github.com/tscircuit/bus-lanes-solver/pull/416) | 🐌 Tiny | Adds bus-routing logic to reserve separate drill clearances for branches sharing a pad, with staggered routing strategies for crowded pin fields. Includes a focused shared-pad drill-clearance test and two SRJ13 reproductions. |
| [#414](https://github.com/tscircuit/bus-lanes-solver/pull/414) | 🐌 Tiny | Adds joint planning for selected buses with interleaved pads or shared package ports, routes each bus as offsets of a common path, and handles terminals whose rounded grid locations differ from their pads. The change improves routing results on the cited SRJ13 cases without a measured AM3352 performance regression. |
| [#411](https://github.com/tscircuit/bus-lanes-solver/pull/411) | 🐌 Tiny | Adds shared-row BGA bus routing: it assembles neighboring bus lanes together, searches for surface connections while preserving parallel trunks, and validates the completed board before accepting the layout. The PR reports successful SRJ13 routes where the previous solver produced no complete route. |
| [#409](https://github.com/tscircuit/bus-lanes-solver/pull/409) | 🐌 Tiny | Adds a targeted fallback for moving a neighboring via row outward when a long surface detour blocks pads needed by the last bus. The SRJ13-05 regression test routes all 17 buses and checks completed routing, 136 traces, two vias per trace, and an SVG snapshot. |
| [#422](https://github.com/tscircuit/bus-lanes-solver/pull/422) | 🐌 Tiny | Adds opposing-row routing and covered-pad prioritization so selected SRJ13 buses can keep a return channel open around packages, improving routing coverage for examples 23 and 36. |
| [#415](https://github.com/tscircuit/bus-lanes-solver/pull/415) | 🐌 Tiny | Adds a targeted bus-routing retry that preserves a wide corridor and relocates crossing bus rows, improving the number of verified SRJ12SRJ13 selections from 4260 to 4360. The PR includes the SRJ13-19 repro fixture and reports connectivity, copper, and DRC results for the routed case. |
| [#412](https://github.com/tscircuit/bus-lanes-solver/pull/412) | 🐌 Tiny | Adds a bus-routing fallback that keeps two incoming via rows in place and shifts a neighboring row when competing layouts conflict. The change targets SRJ13 example 18 and reports routing all 83 requested signals with zero copper DRC findings. |
| [#410](https://github.com/tscircuit/bus-lanes-solver/pull/410) | 🐌 Tiny | Adds a retry strategy for one or two blocked bus banks: it slides the launch row and permits a return route around the package, retaining the plan only when the displaced bank also fits. The SRJ13 reproduction reports routing all 138 signals with zero copper DRC findings; the existing 14-bus result remains unchanged. |
| [#423](https://github.com/tscircuit/bus-lanes-solver/pull/423) | 🐌 Tiny | Adds routing strategies for buses sharing corner pads, including outer-corner reservations, branch and crossing rows, and ownership-aware trace searches. The change targets two SRJ13 cases where all selected buses and signals can now be routed. |
| [#417](https://github.com/tscircuit/bus-lanes-solver/pull/417) | 🐌 Tiny | Adds package-corner bus-row planning and routing, including row expansion that shifts complete drill rows while keeping pads fixed, plus retry alternatives for shared-port conflicts. It targets the SRJ13-40 case and adjusts surface-routing trial options. |
| [#384](https://github.com/tscircuit/bus-lanes-solver/pull/384) | 🐌 Tiny | Improves bus routing by trying planar routes before via-row routes, keeping neighboring lanes within their pitch through bends, and rejecting compaction moves that split a valid bundle. Adds focused lane-violation and routing assertions; reported SRJ12 completion rises from 510 to 1010. |
| [#397](https://github.com/tscircuit/bus-lanes-solver/pull/397) | 🐌 Tiny | Adds a grid-based branch-routing path for eligible two-layer boards with buses, routing remaining multi-terminal connections around fixed bus lanes. The path negotiates congestion, can assign escape vias for dense pad arrays, shortens branches, and validates connectivity and DRC before returning routes. |
| [#405](https://github.com/tscircuit/bus-lanes-solver/pull/405) | 🐌 Tiny | Expands bus-bank routing to try turned launches, narrower via-row spacing, alternate bank orders, and copper reservation. Updates the SRJ13 Example 25 regression test to require all 126 signals to route with two vias each and verify the rendered SVG snapshot. |
| [#402](https://github.com/tscircuit/bus-lanes-solver/pull/402) | 🐌 Tiny | Adds two SRJ13 routing reproductions for parallel-bus planning failures: an 8-signal J8U2 request and a 17-signal J2U1 request. No solver implementation is changed. |
| [#401](https://github.com/tscircuit/bus-lanes-solver/pull/401) | 🐌 Tiny | Adds shared-pad ownership handling when planning parallel buses and a side-exit via-row candidate for BGA pad rows. Updates the SRJ13 example 49 regression case from expecting routing failure to asserting completion, trace IDs, via counts, and an SVG snapshot. |
| [#399](https://github.com/tscircuit/bus-lanes-solver/pull/399) | 🐌 Tiny | Adds folded via-row projections, prioritizes facing launch rows, and rejects corridors whose lanes are not self-clear. The SRJ13 example 48 regression now routes all 14 bus connections; a full-board reproduction is also provided. |
| [#396](https://github.com/tscircuit/bus-lanes-solver/pull/396) | 🐌 Tiny | Adjusts parallel bus corridor generation and candidate scoring to avoid covering package-grid drill sites needed for inner-pad escapes. It adds wrappedreturn corridor options, identifies drill sites, and penalizes routes that block them. |
| [#392](https://github.com/tscircuit/bus-lanes-solver/pull/392) | 🐌 Tiny | Updates via-row projection so pins on the rear face of a package route around the nearest side and can join the same via row as front-face pins. Adds a focused SRJ13 example-04 regression test and SVG snapshot. |
| [#389](https://github.com/tscircuit/bus-lanes-solver/pull/389) | 🐌 Tiny | Fixes bus-lane pitch validation for tuning waves that contain a straight section between arcs. Adds an eight-bit trainer regression fixture and test that checks routing completion, trace count, and rendered output. |
| [#386](https://github.com/tscircuit/bus-lanes-solver/pull/386) | 🐌 Tiny | Retries parallel bus planning with a blocked bus first, allowing a narrow bus to yield a corridor to a wider one. Adds an SRJ13 example 20 regression case using board connection order. |
| [#406](https://github.com/tscircuit/bus-lanes-solver/pull/406) | 🐌 Tiny | Adds a fallback parallel-span planner for blocked buses. It searches for clear, aligned via-row channels, negotiates surface escapes to them, and keeps or discards the attempt based on complete routing validity. The SRJ13 example 16 regression test now asserts all 116 signals route with two vias each and checks an SVG snapshot. |
| [#403](https://github.com/tscircuit/bus-lanes-solver/pull/403) | 🐌 Tiny | Adds a multi-row BGA bus-routing strategy for qualifying two-layer buses. It reserves aligned landing vias and negotiates surface-layer escape routes, then integrates those candidates into bus-bank routing. The two SRJ13 reproductions now exercise complete routing, lane endpoints, via counts, clearance checks, and SVG snapshots. |
| [#400](https://github.com/tscircuit/bus-lanes-solver/pull/400) | 🐌 Tiny | Adds a focused, runnable reproduction using the SRJ13 example 49 fixture. It selects 15 connections across three buses that share U1 pads and asserts that the solver fails with no_planar_route; no implementation changes are included. |
| [#398](https://github.com/tscircuit/bus-lanes-solver/pull/398) | 🐌 Tiny | Adds a focused test-only reproduction using SRJ13 example 48, preserving the board obstacles and clearances while selecting 14 signals across two buses. It asserts that the solver reports bus_lane_violation; no implementation fix is included. |
| [#395](https://github.com/tscircuit/bus-lanes-solver/pull/395) | 🐌 Tiny | Fixes bus-via row projection when the first ordered pin falls on the preceding BGA row, allowing all eight J3U1 lanes to route while preserving lane order. Adds focused routing assertions and an SVG snapshot for the SRJ13 example. |
| [#394](https://github.com/tscircuit/bus-lanes-solver/pull/394) | 🐌 Tiny | Adds a focused reproduction using SRJ13 example 44 to show the J3 bus crossing a U1 row boundary is rejected with bus_lane_violation. The PR adds test and fixture data only; it does not implement the fix described in the PR text. |
| [#390](https://github.com/tscircuit/bus-lanes-solver/pull/390) | 🐌 Tiny | Adjusts via-row projection so short sideways offsets can use a single diagonal between turns, allowing the six J1-to-U1 lanes in SRJ13 example 46 to route. Adds a focused routing regression test and SVG snapshot. |
| [#385](https://github.com/tscircuit/bus-lanes-solver/pull/385) | 🐌 Tiny | Improves via-row selection for opposing pin rows: when no clear via row is available, routes can stay at tighter channel pitch longer before spreading. Adds an SRJ13 J1-to-U1 regression case and visual snapshot. |
| [#383](https://github.com/tscircuit/bus-lanes-solver/pull/383) | 🐌 Tiny | Adds two test-only reproductions for separated HDMI bus lanes in SRJ12 samples 006 and 009. Each test declares the bus, runs the pipeline solver, checks routing completion, and snapshots the visualization; solver implementation and behavior are unchanged. |
| [#404](https://github.com/tscircuit/bus-lanes-solver/pull/404) | 🐌 Tiny | Adds two focused SRJ13 bus-planning failure reproductions using preserved board obstacles and explicitly selected buses. No planner implementation changes are included. |
| [#387](https://github.com/tscircuit/bus-lanes-solver/pull/387) | 🐌 Tiny | Adds fallback routing at pad-grid pitch, generates diagonal via dogbones for square-pad rows, and prevents converging lanes from doubling back past prior bends. Focused SRJ13 reproductions cover BGA-pad clearance and bend spacing. |
| [#379](https://github.com/tscircuit/bus-lanes-solver/pull/379) | 🐌 Tiny | Adds grouped parallel routing for disjoint, untimed two-layer buses, placing aligned via rows and reserving each buss copper before routing the next. If a group cannot fit, planning falls back to the existing search. Adds an SRJ13 example 20 regression case. |
| [#382](https://github.com/tscircuit/bus-lanes-solver/pull/382) | 🐌 Tiny | Adds a guard in independent bus routing that rejects a paired route when it would push other lanes in a length-range-matched bus beyond the compact routing budget, allowing joint negotiation to find a better route. This is a focused autorouting improvement, not a systemic algorithm fix. |
| [#381](https://github.com/tscircuit/bus-lanes-solver/pull/381) | 🐌 Tiny | Updates bus-lane validation to accept ordered planar routes with differing pin pitches and length-tuning bends, while retaining the existing parallel-path check and via constraints. Adds a two-lane regression case and SVG snapshot. |
| [#377](https://github.com/tscircuit/bus-lanes-solver/pull/377) | 🐌 Tiny | Adds a constrained parallel-bus planner for aligned two-layer pin banks, preserving lane spacing through bends and shared via rows. Adds final route validation, including cached routes, plus an SRJ13 routing case and focused violation tests. |
| [#86](https://github.com/tscircuit/trace-simplification-solver/pull/86) | 🐌 Tiny | Adds a deferred chamfer-finishing pass for repaired right-angle routes, preserving junctions and avoiding cuts blocked by existing copper. Standalone simplification retains its existing order. |
| [#85](https://github.com/tscircuit/trace-simplification-solver/pull/85) | 🐌 Tiny | Adds a final-pass chamfer for clear right-angle joins between simplified trace paths, while avoiding corners near same-net junctions and vias. A focused test checks endpoint preservation, path validity, and turn angles near a pad. |
| [#28](https://github.com/tscircuit/bga-escape-routing-solver/pull/28) | 🐌 Tiny | Adds native-connection routing when callers omit pointPairs, while retaining explicit pair graphs and supporting supplied copper. Also adds fixed-via drill-clearance handling and a debugger page for the STM32 routing case. |
| [#27](https://github.com/tscircuit/bga-escape-routing-solver/pull/27) | 🐌 Tiny | Adds BGA routing support for starting tracks directly on permitted signal-layer pads when local via drilling is blocked, with joint escape qualification and connectivity checks. |
| [#26](https://github.com/tscircuit/bga-escape-routing-solver/pull/26) | 🐌 Tiny | Updates BGA terminal pairing to treat terminals connected by supplied fixed copper as one component, preserving their physical IDs and routing only missing branches. Adds a captured H616 regression test. |
| [#399](https://github.com/tscircuit/signal-integrity-pipeline/pull/399) | 🐌 Tiny | Adds support for simulating routed branches made from separate two-port traces meeting at a pad. Copper loops and traces with other than two ports remain rejected, with updated diagnostics and documentation. |
| [#398](https://github.com/tscircuit/signal-integrity-pipeline/pull/398) | 🐌 Tiny | Adds a routed tee board fixture and a focused test reproducing the planners rejection of a branch at a receiver pad. No runtime implementation change or fix is included. |
| [#392](https://github.com/tscircuit/signal-integrity-pipeline/pull/392) | 🐌 Tiny | Updates route-transition analysis to identify routed ground vias through the full connectivity map, allowing them to serve as return stitches. A focused test verifies the via is selected, return inductance is produced, and return-path validation succeeds. |
| [#391](https://github.com/tscircuit/signal-integrity-pipeline/pull/391) | 🐌 Tiny | Adds a focused test reproducing routed ground vias being missed as return stitches, causing an unresolved supply-reference error. No implementation fix is included. |

</details>

### [tscircuitbot](https://github.com/tscircuitbot)


<details>
<summary>🐌 Tiny Contributions (90)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6838](https://github.com/tscircuit/tscircuit/pull/6838) | 🐌 Tiny | Bumps the package version from 0.0.3383 to 0.0.3384; no implementation changes are included. |
| [#6837](https://github.com/tscircuit/tscircuit/pull/6837) | 🐌 Tiny | Updates versions of several tscircuit packages and circuit-to-svg; no implementation changes are shown. |
| [#6833](https://github.com/tscircuit/tscircuit/pull/6833) | 🐌 Tiny | Updates versions of tscircuitcapacity-autorouter, tscircuitcore, and tscircuitsolver-utils; no implementation changes are shown. |
| [#6824](https://github.com/tscircuit/tscircuit/pull/6824) | 🐌 Tiny | Updates the tscircuitcli dependency from 0.1.2513 to 0.1.2514; no repository implementation changes are shown. |
| [#6834](https://github.com/tscircuit/tscircuit/pull/6834) | 🐌 Tiny | Updates the package version from 0.0.3382 to 0.0.3383; no implementation changes are included. |
| [#6832](https://github.com/tscircuit/tscircuit/pull/6832) | 🐌 Tiny | Updates the package version from 0.0.3381 to 0.0.3382; no runtime implementation changes are included. |
| [#6831](https://github.com/tscircuit/tscircuit/pull/6831) | 🐌 Tiny | Updates the tscircuitcli dependency from 0.1.2514 to 0.1.2515; no implementation changes are included. |
| [#6830](https://github.com/tscircuit/tscircuit/pull/6830) | 🐌 Tiny | Updates the package version from 0.0.3380 to 0.0.3381; no implementation changes are included. |
| [#6829](https://github.com/tscircuit/tscircuit/pull/6829) | 🐌 Tiny | Automated package update for tscircuitcli; no implementation changes are shown. |
| [#6827](https://github.com/tscircuit/tscircuit/pull/6827) | 🐌 Tiny | Automated package version bump from 0.0.3379 to 0.0.3380; no implementation changes. |
| [#6826](https://github.com/tscircuit/tscircuit/pull/6826) | 🐌 Tiny | Automated update of tscircuit dependencies; no implementation changes are shown. |
| [#6825](https://github.com/tscircuit/tscircuit/pull/6825) | 🐌 Tiny | Updates the package version from 0.0.3378 to 0.0.3379; no implementation changes are shown. |
| [#6823](https://github.com/tscircuit/tscircuit/pull/6823) | 🐌 Tiny | Bumps the package version from 0.0.3377 to 0.0.3378; no implementation changes are included. |
| [#6822](https://github.com/tscircuit/tscircuit/pull/6822) | 🐌 Tiny | Automated update of the tscircuitcli package; no implementation changes are shown. |
| [#6821](https://github.com/tscircuit/tscircuit/pull/6821) | 🐌 Tiny | Automated package version bump from 0.0.3376 to 0.0.3377; no implementation changes. |
| [#6820](https://github.com/tscircuit/tscircuit/pull/6820) | 🐌 Tiny | Updates versions of three tscircuit packages in package.json; no implementation changes are included. |
| [#6817](https://github.com/tscircuit/tscircuit/pull/6817) | 🐌 Tiny | Updates the package version from 0.0.3375 to 0.0.3376; no implementation changes are included. |
| [#6815](https://github.com/tscircuit/tscircuit/pull/6815) | 🐌 Tiny | Updates the package version from 0.0.3374 to 0.0.3375; no implementation changes are included. |
| [#6814](https://github.com/tscircuit/tscircuit/pull/6814) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2544 to 0.0.2545; no implementation changes are included. |
| [#6813](https://github.com/tscircuit/tscircuit/pull/6813) | 🐌 Tiny | Automated package version bump from 0.0.3373 to 0.0.3374; no implementation changes. |
| [#6812](https://github.com/tscircuit/tscircuit/pull/6812) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2543 to 0.0.2544; the diff contains no implementation changes. |
| [#6811](https://github.com/tscircuit/tscircuit/pull/6811) | 🐌 Tiny | Automated package version bump from 0.0.3371 to 0.0.3373; no implementation changes. |
| [#6810](https://github.com/tscircuit/tscircuit/pull/6810) | 🐌 Tiny | Updates the tscircuitchecks and tscircuitcore dependency versions; no implementation changes are included. |
| [#6816](https://github.com/tscircuit/tscircuit/pull/6816) | 🐌 Tiny | Automated dependency update; no implementation changes are shown. |
| [#6809](https://github.com/tscircuit/tscircuit/pull/6809) | 🐌 Tiny | Automated package version bump from 0.0.3370 to 0.0.3371; no runtime code changes. |
| [#6808](https://github.com/tscircuit/tscircuit/pull/6808) | 🐌 Tiny | Updates package versions for tscircuitcli and several related tscircuit packages; no repository implementation changes are shown. |
| [#6803](https://github.com/tscircuit/tscircuit/pull/6803) | 🐌 Tiny | Updates tscircuitcore from 0.0.2538 to 0.0.2539 and circuit-json from 0.0.573 to 0.0.574; no in-repository implementation changes are shown. |
| [#6804](https://github.com/tscircuit/tscircuit/pull/6804) | 🐌 Tiny | Automated package version bump from 0.0.3369 to 0.0.3370; no implementation changes. |
| [#6800](https://github.com/tscircuit/tscircuit/pull/6800) | 🐌 Tiny | Updates the package version from 0.0.3368 to 0.0.3369; no implementation changes are included. |
| [#6798](https://github.com/tscircuit/tscircuit/pull/6798) | 🐌 Tiny | Updates the package version from 0.0.3367 to 0.0.3368; no implementation changes are shown. |
| [#6796](https://github.com/tscircuit/tscircuit/pull/6796) | 🐌 Tiny | Updates the package version from 0.0.3366 to 0.0.3367; no runtime implementation changes are shown. |
| [#6799](https://github.com/tscircuit/tscircuit/pull/6799) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2537 to 0.0.2538; no implementation changes are shown. |
| [#6797](https://github.com/tscircuit/tscircuit/pull/6797) | 🐌 Tiny | Updates the pinned circuit-json dependency from 0.0.572 to 0.0.573; no implementation changes are shown. |
| [#6795](https://github.com/tscircuit/tscircuit/pull/6795) | 🐌 Tiny | Updates the tscircuitcore dependency from 0.0.2536 to 0.0.2537; no implementation changes are shown. |
| [#6794](https://github.com/tscircuit/tscircuit/pull/6794) | 🐌 Tiny | Updates the package version from 0.0.3365 to 0.0.3366; no runtime implementation changes are shown. |
| [#6793](https://github.com/tscircuit/tscircuit/pull/6793) | 🐌 Tiny | Updates the tscircuitrunframe dependency from 0.0.3399 to 0.0.3400; no implementation changes are shown. |
| [#6792](https://github.com/tscircuit/tscircuit/pull/6792) | 🐌 Tiny | Automated package version bump from 0.0.3364 to 0.0.3365; no implementation changes. |
| [#6791](https://github.com/tscircuit/tscircuit/pull/6791) | 🐌 Tiny | Updates the tscircuitcore and tscircuitcapacity-autorouter dependency versions. |
| [#1118](https://github.com/tscircuit/circuit-json/pull/1118) | 🐌 Tiny | Updates the package version in package.json from 0.0.573 to 0.0.575; no implementation changes are shown. |
| [#1110](https://github.com/tscircuit/circuit-json/pull/1110) | 🐌 Tiny | Bumps the circuit-json package version from 0.0.572 to 0.0.573; no implementation changes are included. |
| [#6318](https://github.com/tscircuit/core/pull/6318) | 🐌 Tiny | Updates the tscircuitkrt-wasm dependency from 0.1.11 to 0.1.12; no implementation changes are shown. |
| [#6291](https://github.com/tscircuit/core/pull/6291) | 🐌 Tiny | Updates the tscircuitchecks dependency from 0.0.285 to 0.0.286; no implementation changes are shown. |
| [#6290](https://github.com/tscircuit/core/pull/6290) | 🐌 Tiny | Updates the tscircuitkrt-wasm dependency from 0.1.10 to 0.1.11; no implementation changes are shown. |
| [#6252](https://github.com/tscircuit/tscircuit.com/pull/6252) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1898 to 0.0.1899; no repository implementation changes are shown. |
| [#6249](https://github.com/tscircuit/tscircuit.com/pull/6249) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1897 to 0.0.1898; no implementation change is included. |
| [#6247](https://github.com/tscircuit/tscircuit.com/pull/6247) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1896 to 0.0.1897; no implementation changes are shown. |
| [#6238](https://github.com/tscircuit/tscircuit.com/pull/6238) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1895 to 0.0.1896; no implementation changes are shown. |
| [#6351](https://github.com/tscircuit/eval/pull/6351) | 🐌 Tiny | Updates the package version from 0.0.1899 to 0.0.1900; no implementation changes are included. |
| [#6350](https://github.com/tscircuit/eval/pull/6350) | 🐌 Tiny | Updates versions of five tscircuit packages; no repository implementation changes are shown. |
| [#6347](https://github.com/tscircuit/eval/pull/6347) | 🐌 Tiny | Automated package version bump from 0.0.1898 to 0.0.1899; no implementation changes. |
| [#6337](https://github.com/tscircuit/eval/pull/6337) | 🐌 Tiny | Automated package version bump from 0.0.1897 to 0.0.1898; no implementation changes. |
| [#6317](https://github.com/tscircuit/eval/pull/6317) | 🐌 Tiny | Updates the package version from 0.0.1896 to 0.0.1897; no implementation changes are included. |
| [#6686](https://github.com/tscircuit/runframe/pull/6686) | 🐌 Tiny | Updates the package version from 0.0.3402 to 0.0.3403; no runtime implementation changes are shown. |
| [#6685](https://github.com/tscircuit/runframe/pull/6685) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1898 to 0.0.1899; no implementation changes are shown. |
| [#6683](https://github.com/tscircuit/runframe/pull/6683) | 🐌 Tiny | Automated package version bump from 0.0.3400 to 0.0.3402; no runtime implementation changes. |
| [#6682](https://github.com/tscircuit/runframe/pull/6682) | 🐌 Tiny | Updates the tscircuiteval dependency from 0.0.1895 to 0.0.1898; no implementation changes are included. |
| [#6666](https://github.com/tscircuit/runframe/pull/6666) | 🐌 Tiny | Bumps the package version from 0.0.3399 to 0.0.3400; no implementation changes. |
| [#6665](https://github.com/tscircuit/runframe/pull/6665) | 🐌 Tiny | Updates the circuit-json-to-kicad dependency from 0.0.285 to 0.0.287; no implementation changes are included. |
| [#6102](https://github.com/tscircuit/cli/pull/6102) | 🐌 Tiny | Updates the CLI package version from 0.1.2514 to 0.1.2515; no implementation changes. |
| [#6097](https://github.com/tscircuit/cli/pull/6097) | 🐌 Tiny | Updates the CLI package version from 0.1.2513 to 0.1.2514; no runtime behavior changes. |
| [#6082](https://github.com/tscircuit/cli/pull/6082) | 🐌 Tiny | Automated package version bump from 0.1.2512 to 0.1.2513; no implementation changes. |
| [#3122](https://github.com/tscircuit/svg.tscircuit.com/pull/3122) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3382 to 0.0.3383; no implementation changes are shown. |
| [#3119](https://github.com/tscircuit/svg.tscircuit.com/pull/3119) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3380 to 0.0.3381; no implementation changes are included. |
| [#3118](https://github.com/tscircuit/svg.tscircuit.com/pull/3118) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3379 to 0.0.3380. |
| [#3117](https://github.com/tscircuit/svg.tscircuit.com/pull/3117) | 🐌 Tiny | Updates the tscircuit package dependency from 0.0.3378 to 0.0.3379; no implementation changes are shown. |
| [#3116](https://github.com/tscircuit/svg.tscircuit.com/pull/3116) | 🐌 Tiny | Updates the pinned tscircuit dependency from 0.0.3377 to 0.0.3378; no repository implementation changes are shown. |
| [#3115](https://github.com/tscircuit/svg.tscircuit.com/pull/3115) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3376 to 0.0.3377; no implementation changes are included. |
| [#3114](https://github.com/tscircuit/svg.tscircuit.com/pull/3114) | 🐌 Tiny | Updates the pinned tscircuit dependency from 0.0.3375 to 0.0.3376; no implementation changes are included. |
| [#3120](https://github.com/tscircuit/svg.tscircuit.com/pull/3120) | 🐌 Tiny | Updates the tscircuit package dependency from 0.0.3381 to 0.0.3382; no implementation changes are included. |
| [#3111](https://github.com/tscircuit/svg.tscircuit.com/pull/3111) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3374 to 0.0.3375; no implementation changes are included. |
| [#3110](https://github.com/tscircuit/svg.tscircuit.com/pull/3110) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3373 to 0.0.3374; no implementation changes are included. |
| [#3109](https://github.com/tscircuit/svg.tscircuit.com/pull/3109) | 🐌 Tiny | Updates the tscircuit package from 0.0.3372 to 0.0.3373; no implementation changes are shown. |
| [#3108](https://github.com/tscircuit/svg.tscircuit.com/pull/3108) | 🐌 Tiny | Updates the pinned tscircuit package from 0.0.3370 to 0.0.3372; no repository implementation changes are shown. |
| [#3107](https://github.com/tscircuit/svg.tscircuit.com/pull/3107) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3369 to 0.0.3370; no implementation changes are included. |
| [#3106](https://github.com/tscircuit/svg.tscircuit.com/pull/3106) | 🐌 Tiny | Updates the tscircuit package dependency from 0.0.3366 to 0.0.3369; no implementation changes are shown. |
| [#3103](https://github.com/tscircuit/svg.tscircuit.com/pull/3103) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3365 to 0.0.3366; no implementation changes are shown. |
| [#3101](https://github.com/tscircuit/svg.tscircuit.com/pull/3101) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3363 to 0.0.3364; no implementation changes are shown. |
| [#3102](https://github.com/tscircuit/svg.tscircuit.com/pull/3102) | 🐌 Tiny | Updates the pinned tscircuit package version from 0.0.3364 to 0.0.3365; no implementation changes are included. |
| [#3100](https://github.com/tscircuit/svg.tscircuit.com/pull/3100) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3362 to 0.0.3363; no implementation changes are shown. |
| [#4329](https://github.com/tscircuit/tscircuit-autorouter/pull/4329) | 🐌 Tiny | Updates the package version from 0.0.1186 to 0.0.1187; no implementation changes are included. |
| [#4326](https://github.com/tscircuit/tscircuit-autorouter/pull/4326) | 🐌 Tiny | Updates the package version from 0.0.1185 to 0.0.1186; no runtime implementation changes are shown. |
| [#4321](https://github.com/tscircuit/tscircuit-autorouter/pull/4321) | 🐌 Tiny | Updates the package version from 0.0.1184 to 0.0.1185; no implementation changes are included. |
| [#4318](https://github.com/tscircuit/tscircuit-autorouter/pull/4318) | 🐌 Tiny | Updates the package version from 0.0.1183 to 0.0.1184; no runtime implementation changes. |
| [#4308](https://github.com/tscircuit/tscircuit-autorouter/pull/4308) | 🐌 Tiny | Updates the package version from 0.0.1182 to 0.0.1183; no implementation changes are shown. |
| [#4292](https://github.com/tscircuit/tscircuit-autorouter/pull/4292) | 🐌 Tiny | Bumps the package version from 0.0.1181 to 0.0.1182; no implementation changes are included. |
| [#4290](https://github.com/tscircuit/tscircuit-autorouter/pull/4290) | 🐌 Tiny | Bumps the package version from 0.0.1180 to 0.0.1181; no implementation changes are included. |
| [#1023](https://github.com/tscircuit/circuit-json-to-kicad/pull/1023) | 🐌 Tiny | Automated package version bump from 0.0.289 to 0.0.290; no implementation changes. |
| [#1022](https://github.com/tscircuit/circuit-json-to-kicad/pull/1022) | 🐌 Tiny | Updates the package version from 0.0.288 to 0.0.289; no implementation changes are included. |
| [#1008](https://github.com/tscircuit/circuit-json-to-kicad/pull/1008) | 🐌 Tiny | Bumps the package version from 0.0.287 to 0.0.288; no implementation changes are included. |
| [#22](https://github.com/tscircuit/circuit-json-to-jlcpcb-quote/pull/22) | 🐌 Tiny | Updates the package version from 0.0.6 to 0.0.7; no implementation changes are included. |

</details>

### [seveibar](https://github.com/seveibar)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#6100](https://github.com/tscircuit/core/pull/6100) | 🐙 Minor | ⭐⭐ | Adds a datasheet JSX namespace to author datasheet documents and compiles its blocks, references, tables, plots, and embedded schematics into Circuit JSON, with datasheet SVG rendering support. Includes a TPS2117 datasheet example and focused tests for record generation, references, validation, and schematic behavior. |
| [#96](https://github.com/tscircuit/motorcontrol/pull/96) | 🐙 Minor | ⭐⭐ | Fixes false motion-supervision stops during telemetry reporting on the CH32X035SS8812T NEMA17 firmware. It precomputes invariant telemetry fields, timestamps motion checks after foreground processing, retries refused USB packets without advancing the transmit offset, and adds timing and trip diagnostics. |

<details>
<summary>🐌 Tiny Contributions (31)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#1116](https://github.com/tscircuit/circuit-json/pull/1116) | 🐌 Tiny | Adds schema support for independent nominal-voltage and charging-current limits on source nets, do_not_place on source components, and structured power-inrush warning paths. Includes focused round-trip and validation tests for partial limits, explicit zero current, and warning paths. |
| [#1149](https://github.com/tscircuit/props/pull/1149) | 🐌 Tiny | Adds optional nominalVoltage and maxChargingCurrent net properties, validating units and normalizing values to SI units. This provides schema support for charging checks but does not implement the checks themselves. |
| [#1143](https://github.com/tscircuit/props/pull/1143) | 🐌 Tiny | Adds datasheet schema validation for unique physical pin numbers and strictly increasing plot ticks within explicit axis domains. Includes focused regression tests and removes a duplicate PR-preview workflow; generated overview changes include unrelated stale simulation comments. |
| [#1032](https://github.com/tscircuit/circuit-to-svg/pull/1032) | 🐌 Tiny | Adds Circuit JSON datasheet rendering, producing standalone, paginated SVGs with text, tables, figures, schematics, and cross-page references. Includes usage documentation, a timer fixture, and focused tests for ordering, selection, pagination, links, and invalid relationships. |
| [#6346](https://github.com/tscircuit/eval/pull/6346) | 🐌 Tiny | Updates project dependencies, including Core to 0.0.2551, and refreshes the expected C11337 supplier-warning snapshot. No production implementation changes are shown. |
| [#6680](https://github.com/tscircuit/runframe/pull/6680) | 🐌 Tiny | Adds jsdoms EventTarget to the isolated globals in three viewer test fixtures so Radix dropdown interactions work without ERR_INVALID_THIS. No production code changes. |
| [#1088](https://github.com/tscircuit/docs/pull/1088) | 🐌 Tiny | Adds reference documentation for 20 datasheet elements, a fictional two-page datasheet example with downloadable source and SVGs, and a Docusaurus static-file configuration change. It documents existing functionality rather than implementing it. |
| [#1085](https://github.com/tscircuit/docs/pull/1085) | 🐌 Tiny | Adds an overview of tsci quote and four command-reference pages, with a NEMA17 estimate example and a linked terminal screenshot. This is documentation-only; it does not change CLI behavior. |
| [#100](https://github.com/tscircuit/motorcontrol/pull/100) | 🐌 Tiny | Updates the Motorcontrol Desktop download page with a new signed-release tag, macOS minimum-version information, platform-specific usage instructions, and a Mac screenshot showing an eight-board simulation while retaining the browser example link. |
| [#99](https://github.com/tscircuit/motorcontrol/pull/99) | 🐌 Tiny | Adds a native AppKitWebKit window for the packaged Mac app, including navigation, menus, dialogs, downloads, and window restoration. It also binds the local server to numeric loopback to avoid a reverse-DNS startup delay. Windows and explicit browser launches retain the browser workflow. |
| [#98](https://github.com/tscircuit/motorcontrol/pull/98) | 🐌 Tiny | Adds a Motorcontrol Desktop download page with installer links, checksums, bulk-flashing information, and a mobile navigation link; updates documentation to point to the page. |
| [#97](https://github.com/tscircuit/motorcontrol/pull/97) | 🐌 Tiny | Adds a desktop bulk-flashing and motor spin-test workflow for SS8812T NEMA17 controllers, including parallel programming, device identity and startup verification, cancellation, and CSV result export. Also bundles a Rust USB programmer and exposes the batch station through the desktop and website. |
| [#95](https://github.com/tscircuit/motorcontrol/pull/95) | 🐌 Tiny | Adds support for the SS8812Ts advertised 800 RPM ceiling across microstepping resolutions, including resolution-aware speed limits in the motor bench while preserving older firmware and board limits. The PR also describes firmware timing and safety-interlock changes. |
| [#94](https://github.com/tscircuit/motorcontrol/pull/94) | 🐌 Tiny | Adds session-scoped unsafe-voltage confirmation for NEMA17 controls, clears consent on session interruptions, and displays an unsafe-mode warning. Also handles the boards fixed alarm threshold and firmware version classification, and updates voltage documentation. |
| [#93](https://github.com/tscircuit/motorcontrol/pull/93) | 🐌 Tiny | Adds guarded 9121520 V USB-PD control for the SS8812T motor, including firmware integration and dashboard safeguards that require explicit confirmation for elevated voltage, plus telemetry and buildtest changes. |
| [#90](https://github.com/tscircuit/motorcontrol/pull/90) | 🐌 Tiny | Adds a downloadable two-color Bambu Studio project and exteriorinterior rendering for the NEMA17 R5 cover, with catalog information for the printer, nozzle, materials, and part assignments. The R3 spacer remains a separate download. |
| [#54](https://github.com/tscircuit/motorcontrol/pull/54) | 🐌 Tiny | Adds CH32 NEMA8 firmware and integrates NEMA8NEMA17 devices with Motorcontrols existing detection, motion, settings, and firmware flows. Also prevents a pending Step from starting after Stop during power-up. |
| [#89](https://github.com/tscircuit/motorcontrol/pull/89) | 🐌 Tiny | Adds a downloadable NEMA17 Variant 2 cover with a 2 mm roof, CAD files, and an interactive preview entry on the existing Assets page. The change also adds geometry, hash, and link regression tests; physical fit remains unverified. |
| [#88](https://github.com/tscircuit/motorcontrol/pull/88) | 🐌 Tiny | Adds a separate Test buzzer action for controllers advertising both LED identification and buzzer support, while retaining the existing find action for single-capability boards. The action sends the beep command and is intended to be unavailable during motion or holding. Updates the checked-in dashboard bundle and tests. |
| [#87](https://github.com/tscircuit/motorcontrol/pull/87) | 🐌 Tiny | Removes the grid-reinforced 2 mm NEMA17 cover from the catalog and Assets page and removes its STL and STEP downloads. Other NEMA17 cover variants and the NEMA23 catalog remain unchanged. |
| [#86](https://github.com/tscircuit/motorcontrol/pull/86) | 🐌 Tiny | Adds STEP-format downloads for four existing NEMA17 flat-top cover variants, updates the asset catalog and generated Assets page, and adds regression checks for paired filenames, links, checksums, and solid records. |
| [#20](https://github.com/tscircuit/circuit-json-to-jlcpcb-quote/pull/20) | 🐌 Tiny | Reworks JLCPCB quote freight and billable-weight estimation using sampled carrier-specific US rates, area-dependent assembly weight, and explicit freight-only overrides. Updates quote documentation, site labels, and focused shipping and quote tests. |
| [#19](https://github.com/tscircuit/circuit-json-to-jlcpcb-quote/pull/19) | 🐌 Tiny | Replaces the shipping-cost heuristic with sampled JLCPCB US freight brackets, updates billable-weight estimation, and clarifies that freight overrides exclude separately calculated duties, fees, and taxes. Adds NEMA17 quote and freight-calibration cases. The development circuit-json dependency is also updated. |
| [#15](https://github.com/tscircuit/devices.tscircuit.com/pull/15) | 🐌 Tiny | Updates the Motorcontrol Desktop link on the devices page to open the platform-specific installer page. |
| [#14](https://github.com/tscircuit/devices.tscircuit.com/pull/14) | 🐌 Tiny | Adds a Motorcontrol Desktop releases link beside Documentation in the Devices header, with responsive wrapping for narrow screens. No device behavior changes. |
| [#9](https://github.com/tscircuit/devices.tscircuit.com/pull/9) | 🐌 Tiny | Adds a NEMA17 USB-C stepper-driver guide, datasheet, and CAD mounting materials to the device documentation. The guide explains connections, power-supply cautions, serial commands, and mounting dimensions for an existing board revision. |
| [#10](https://github.com/tscircuit/devices.tscircuit.com/pull/10) | 🐌 Tiny | Updates the NEMA17 device guide, datasheet, and listings to identify the SS8812T variant and show its revised cover artwork. |
| [#13](https://github.com/tscircuit/devices.tscircuit.com/pull/13) | 🐌 Tiny | Clarifies the NEMA17 guides USB PD power requirements and tested voltage points, and updates the Rev. C datasheet. This is a documentation-only change; it does not change runtime behavior or introduce a new page or component. |
| [#11](https://github.com/tscircuit/devices.tscircuit.com/pull/11) | 🐌 Tiny | Adds documentation for the StepperOnline 17HE15-1504S motor, including an assembly illustration, connector compatibility guidance, and a clarification about rated versus board-set current. No runtime implementation changes are shown. |
| [#7](https://github.com/tscircuit/devices.tscircuit.com/pull/7) | 🐌 Tiny | Adds an Auto Detect flow for supported USB devices, including interactive contact-switch identification, serial identity checks, confirmationretry, and a default follow-mode LED preference that preserves explicit overrides. Adds browser simulation coverage and updates user documentation. |
| [#6](https://github.com/tscircuit/devices.tscircuit.com/pull/6) | 🐌 Tiny | Adds manual and follow-mode status LED controls to Toggle Switch cards, saves LED preferences per card, and drives the CH340C active-low DTR output through WebUSB or Web Serial. LED write failures leave switch readings available, and disconnect turns the LED off. Updates the picker and documentation naming. |

</details>

### [0hmX](https://github.com/0hmX)


<details>
<summary>🐌 Tiny Contributions (15)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#1113](https://github.com/tscircuit/circuit-json/pull/1113) | 🐌 Tiny | Removes the obsolete dielectric measurement-frequency field from the PCB stackup schema, TypeScript interface, README, and tests. Frequency-specific measurements are represented in dielectric_characteristics instead; parsing no longer converts the removed field. |
| [#1108](https://github.com/tscircuit/circuit-json/pull/1108) | 🐌 Tiny | Changes DatasheetDocument from an interface to a type alias so it is assignable to Recordstring, unknown. The schema and runtime output remain unchanged; consumers relying on declaration merging must adapt. |
| [#6287](https://github.com/tscircuit/core/pull/6287) | 🐌 Tiny | Updates the JLCPCB manufacturing-specs and circuit-json dependency pins, with stackup expectations updated for added dielectric-loss and copper-roughness data. No production implementation changes are shown. |
| [#6273](https://github.com/tscircuit/core/pull/6273) | 🐌 Tiny | Updates the circuit-json dependency from 0.0.572 to 0.0.573 for DatasheetDocument compatibility with Recordstring, unknown. This is dependency adoption only; it adds no implementation in this repository. |
| [#6051](https://github.com/tscircuit/cli/pull/6051) | 🐌 Tiny | Adds tsci simulate --workers for PCB simulations, validates worker counts and supported simulation inputs, checks PCB stackup materials before IBIS loading, and configures typical IBIS and ideal supply defaults. Also upgrades simulation-related dependencies. |
| [#1067](https://github.com/tscircuit/docs/pull/1067) | 🐌 Tiny | Adds documentation for PCB channel signal-integrity simulation, IBIS models, eye diagrams, and CLI usage, including a two-layout example with generated plots. Extends the existing CircuitPreview component to render different code from the code used for its hosted preview when explicitly enabled. |
| [#21](https://github.com/tscircuit/jlcpcb-manufacturing-specs/pull/21) | 🐌 Tiny | Updates JLCPCB stackup data to represent dielectric properties as frequency-indexed characteristics, adds prepreg-specific loss and permittivity values, and migrates away from the obsolete frequency field. Also updates documentation and the circuit-json development dependency. |
| [#22](https://github.com/tscircuit/jlcpcb-manufacturing-specs/pull/22) | 🐌 Tiny | Adds construction-specific dielectric loss values and frequency rows to JLCPCB stackup presets, replacing uniform prepreg loss estimates while preserving existing core estimates. |
| [#20](https://github.com/tscircuit/jlcpcb-manufacturing-specs/pull/20) | 🐌 Tiny | Adds estimated 1 GHz dielectric loss, soldermask loss, and copper roughness properties to all JLCPCB stackup presets, including soldermask on previously uncovered presets. Documents the material estimates and updates the circuit-json development dependency; the public lookup API remains unchanged. |
| [#412](https://github.com/tscircuit/signal-integrity-pipeline/pull/412) | 🐌 Tiny | Requires dielectric-characteristic rows to determine a shared stackup frequency and uses measured row values when constructing the simulation stackup, rather than writing a scalar frequency onto the simulation copy. Updates documentation and fixtures accordingly. |
| [#413](https://github.com/tscircuit/signal-integrity-pipeline/pull/413) | 🐌 Tiny | Adds per-laminate loss tangent support to routed RLGC and workbench solves, including nearest-laminate inheritance for copper gaps and diagnostics for missing or invalid values. |
| [#390](https://github.com/tscircuit/signal-integrity-pipeline/pull/390) | 🐌 Tiny | Updates simulation planning and copper-geometry extraction to derive material properties from Circuit JSON pcb_stackup, reject ambiguous or incomplete stackups with structured diagnostics, and preserve resolved values for simulation results. |
| [#389](https://github.com/tscircuit/signal-integrity-pipeline/pull/389) | 🐌 Tiny | Updates the development dependency and minimum peer requirement for circuit-json to 0.0.572 so the package accepts the schema version containing dielectric measurement-frequency fields. No material values or runtime implementation are added. |
| [#394](https://github.com/tscircuit/signal-integrity-pipeline/pull/394) | 🐌 Tiny | Splits existing parser and independent-solve tests into focused cases, extracts a shared binary waveform fixture, and adds assertions for invalid binary payloads and crossing-capacitor solve behavior. No production implementation changes. |
| [#25](https://github.com/tscircuit/tscircuit-pullrequest-deterministic-checks/pull/25) | 🐌 Tiny | Adds a dependency-policy check that flags direct tscircuitcore additions or updates when a package also directly depends on tscircuit, warns about unchanged dual declarations, and permits core-only packages to update. Also records removed-line positions to reconstruct prior manifests. |

</details>

### [AnasSarkiz](https://github.com/AnasSarkiz)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#129](https://github.com/tscircuit/length-matching-solver/pull/129) | 🐙 Minor | ⭐⭐ | Caches nearby copper geometry and clearance bounds across meander-depth probes, substantially reducing repeated scans while preserving route output and clearance decisions. Adds focused work-count and geometry-validation regressions. |

<details>
<summary>🐌 Tiny Contributions (4)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6348](https://github.com/tscircuit/core/pull/6348) | 🐌 Tiny | Updates Cores development dependency on tscircuitcapacity-autorouter from 0.0.1186 to 0.0.1187; the peer dependency is unchanged. The reported length-matching optimization is in the upstream package, not implemented in this repository. |
| [#4327](https://github.com/tscircuit/tscircuit-autorouter/pull/4327) | 🐌 Tiny | Updates the pinned tscircuitlength-matching-solver revision. The PR reports substantial DDR length-matching speedups, but the diff contains only a dependency pin change, not implementation changes in this repository. |
| [#364](https://github.com/tscircuit/bus-lanes-solver/pull/364) | 🐌 Tiny | Adds a focused H616 differential-pair routing reproduction that counts search steps, verifies the pair routes, and snapshots the resulting route with the step count. It does not change production code; the fix is stated to be in a separate PR. |
| [#365](https://github.com/tscircuit/bus-lanes-solver/pull/365) | 🐌 Tiny | Caches first-end escape results across equivalent escape orders in coupled-pair routing, reducing repeated search work while preserving routes. The PR reports 329 to 209 search steps for the H616 pair, with no meaningful overall H616 phase-time improvement. |

</details>

### [Titas-Ghosh](https://github.com/Titas-Ghosh)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6312](https://github.com/tscircuit/core/pull/6312) | 🐌 Tiny | Adds a focused reproduction for op-amp supply traces causing inconsistent pin numbering and missing schematic supply wiring. It does not change runtime behavior. |

</details>

### [Abse2001](https://github.com/Abse2001)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#6063](https://github.com/tscircuit/cli/pull/6063) | 🐙 Minor | ⭐⭐ | Updates the CircuitHub CLI integration to normalize current and legacy uploadsession IDs, use current import tags, recover safely from ambiguous imports, and read current pricing fields while preserving exact totals, nulls, currency, and offer ordering. |

<details>
<summary>🐌 Tiny Contributions (10)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#473](https://github.com/tscircuit/contribution-tracker/pull/473) | 🐌 Tiny | Adds a protected, manually initiated monthly sponsorship workflow that previews and reconciles eligible invoice invitations from the selected months CSV, with authorization, environment, and duplicate-send safeguards. Includes operating documentation and focused automated tests. |
| [#468](https://github.com/tscircuit/contribution-tracker/pull/468) | 🐌 Tiny | Adds month- and recipient-scoped exclusions for six verified prior payments, with the same checks in preview and sending. Changed, hidden, duplicate, or current-period expenses are rejected; preview reports excluded payments separately so they neither block a new invitation nor count as October sponsorship payments. |
| [#464](https://github.com/tscircuit/contribution-tracker/pull/464) | 🐌 Tiny | Moves the Open Collective sponsorship workflows and supporting code, data, tests, and documentation from September to October 2026. It also scopes reviewed test-expense exclusions to September so they cannot silently affect October, while retaining period-specific payment matching and create-once behavior. |
| [#6096](https://github.com/tscircuit/cli/pull/6096) | 🐌 Tiny | Updates the JLCPCB quote dependency from 0.0.6 to 0.0.7 and adds a CLI regression test for carrier freight pricing at 7.62 kg. |
| [#17](https://github.com/tscircuit/jlcpcb-manufacturing-specs/pull/17) | 🐌 Tiny | Adds and publicly exports a typed JLCPCB BGA manufacturing rule setting the minimum pad width to 0.25 mm, with README documentation clarifying that circular pads are measured by diameter. |
| [#67](https://github.com/tscircuit/tscircuit-desktop/pull/67) | 🐌 Tiny | Migrates the shared CircuitHub quote service to normalize new and legacy offer-price fields while preserving the saved-quote format. It validates required subtotals and keeps prices separated by revision; the UI layout is unchanged. |
| [#66](https://github.com/tscircuit/tscircuit-desktop/pull/66) | 🐌 Tiny | Migrates CircuitHub design uploads to upload sessions, adds compatibility and recovery handling, updates existing-project classification and import-note UI, and fixes generated-viewer cache behavior in preview captures. |
| [#54](https://github.com/tscircuit/tscircuit-desktop/pull/54) | 🐌 Tiny | Polishes circuit-toolbar tooltips with compact styling and contextual hints, showing the Placement tooltip only while that action is disabled. Also adds a development-only no-cache header for generated viewer assets. |
| [#68](https://github.com/tscircuit/tscircuit-desktop/pull/68) | 🐌 Tiny | Fixes Linux release packaging validation to select the stable AppImage filename when an update feed is present, while retaining the versioned filename for previews. Adds tests that run the workflows Bash selection against release and preview fixtures. |
| [#70](https://github.com/tscircuit/tscircuit-desktop/pull/70) | 🐌 Tiny | Excludes duplicate ConPTY DLLEXE build inputs from Windows package archives while retaining the runtime copies and license, preventing those redundant files from consuming the Windows payload budget. |

</details>

### [GokulPandi-M](https://github.com/GokulPandi-M)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#641](https://github.com/tscircuit/checks/pull/641) | 🐌 Tiny | Adds a focused reproduction of a false circular-keepout clearance error for an audio-player VBUS trace. It does not change production code or fix the checker. |

</details>

### [imrishabh18](https://github.com/imrishabh18)


<details>
<summary>🐌 Tiny Contributions (6)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6251](https://github.com/tscircuit/tscircuit.com/pull/6251) | 🐌 Tiny | Updates package cards to fall back from an unavailable 3D preview to the PCB preview, and to show the circuit icon if neither image loads. Explicit PCB and schematic selections remain unchanged. This is a minor user-facing fix, not a core-library change. |
| [#697](https://github.com/tscircuit/jlcsearch/pull/697) | 🐌 Tiny | Adds a Humidity Sensors HTMLJSON listing, derived archive table, live JLCPCB catalog refresh, filtering, and automated sync integration. Includes humidity and moisture categories, specifications, stock-state handling, and documented exclusionsdefaults. |
| [#696](https://github.com/tscircuit/jlcsearch/pull/696) | 🐌 Tiny | Adds a Pressure Sensors category page and JSON endpoint, backed by a derived table built from archive and live JLCPCB listings. Includes pressure-specific filters, preservation of unknown versus zero stock, metadata enrichment and exclusions, sync workflow integration, documentation, and focused tests. |
| [#4287](https://github.com/tscircuit/tscircuit-autorouter/pull/4287) | 🐌 Tiny | Adds a focused reproduction of Pipeline 9 port-point iteration exhaustion on the original six-layer scanner board, with a compressed input fixture and CI full-board test grouping. It does not change the solver or fix the routing failure. |
| [#14](https://github.com/tscircuit/models.tscircuit.com/pull/14) | 🐌 Tiny | Adds a STEPPERONLINE 34HS31-6004S1-specific NEMA34 previewexport model, including its keyed shaft, flange details, rear casting, and shortened cable. Preserves configurable variants and separates NEMA34 download-cache identities by spec. |
| [#2](https://github.com/tscircuit/product-handbook/pull/2) | 🐌 Tiny | Adds a fabrication checklist requirement for motor-controller USB-C port orientation and 12.85 mm center-to-center spacing, with verification in the PCB layout and 1:1 mechanical template. |

</details>

### [MustafaMulla29](https://github.com/MustafaMulla29)


<details>
<summary>🐌 Tiny Contributions (8)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#1014](https://github.com/tscircuit/circuit-json-to-kicad/pull/1014) | 🐌 Tiny | Adds a focused reproduction for capacitor legs shifting when an unrelated wire crosses above them; no implementation fix is included. |
| [#1006](https://github.com/tscircuit/circuit-json-to-kicad/pull/1006) | 🐌 Tiny | Allows bends belonging to the same schematic wire to share KiCad grid rows or columns, reducing unnecessary displacement of pins and other components while retaining connection checks. Also omits zero-length wires produced when endpoints snap to the same grid point. |
| [#1005](https://github.com/tscircuit/circuit-json-to-kicad/pull/1005) | 🐌 Tiny | Adds a focused schematic-export reproduction for a crowded chip distorting pins on unrelated parts in KiCad. The PR documents the failure but does not fix it. |
| [#1015](https://github.com/tscircuit/circuit-json-to-kicad/pull/1015) | 🐌 Tiny | Adjusts schematic grid alignment so symbol bodies shift to reduce slanted pin leads while preserving pin and wire placement. Adds focused coverage for straightened capacitor legs and a symbol-body boundary case, with updated schematic snapshots. |
| [#1003](https://github.com/tscircuit/circuit-json-to-kicad/pull/1003) | 🐌 Tiny | Corrects schematic text-size conversion in the KiCad exporter: a shared helper applies the 34 capital-height factor and a measured 0.8 width-to-height ratio to notes, titles, custom-symbol text, and custom reference names. Fixed-size ordinary properties remain unchanged. |
| [#1002](https://github.com/tscircuit/circuit-json-to-kicad/pull/1002) | 🐌 Tiny | Adds a focused reproduction of oversized schematic titles in KiCad compared with tscircuit. It does not change production implementation. |
| [#123](https://github.com/tscircuit/length-matching-solver/pull/123) | 🐌 Tiny | Fixes differential-pair 45-degree smoothing so it preserves the spacing selected by rerouting instead of rejecting otherwise valid wider pairs. Adds a focused regression test and updates its visual snapshot. |
| [#122](https://github.com/tscircuit/length-matching-solver/pull/122) | 🐌 Tiny | Adds a focused reproduction for a differential-pair rerouting failure with a 1.25 mm gap. The PR does not include the fix; it points to a separate follow-up PR. |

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
