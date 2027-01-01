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

# Contribution Overview 2026-12-29

The current week is shown below. There are 3 major sections:

- [Contributor Overview](#contributor-overview)
- [PRs by Repository](#prs-by-repository)
- [PRs by Contributor](#changes-by-contributor)
- [Scoring & Sponsorship Details](/docs/sponsorship-calculation-explanation.md)

## PRs by Repository

```mermaid
pie
    "tscircuit/tscircuit" : 10
    "tscircuit/cli" : 2
    "tscircuit/svg.tscircuit.com" : 6
    "tscircuit/circuit-json-to-jlcpcb-quote" : 3
    "tscircuit/core" : 1
    "tscircuit/tscircuit-desktop" : 1
    "tscircuit/trace-simplification-solver" : 3
    "tscircuit/docs" : 1
    "tscircuit/circuit-json-to-tscircuit" : 2
    "tscircuit/kicad-to-circuit-json" : 2
```

## Contributor Overview

| Contributor | 🐳 Major | 🐙 Minor | 🐌 Tiny | Score | ⭐ |
|-------------|---------|---------|---------|-------|-----|
| [AnasSarkiz](#AnasSarkiz) | 0 | 1 | 6 | 8.5 | ⭐ |
| [rushabhcodes](#rushabhcodes) | 0 | 0 | 4 | 3.5 |  |
| [Abse2001](#Abse2001) | 0 | 0 | 2 | 2 |  |
| [seveibar](#seveibar) | 0 | 0 | 1 | 1 |  |
| [tscircuitbot](#tscircuitbot) | 0 | 0 | 0 | 0 |  |

## Staff Pass Ratio (SPR)

| Contributor | Reviewed PRs | Rejections | Approvals | SPR |
|-------------|--------------|------------|-----------|-----|

> Note: AI evaluates PRs and assigns 1-3 star ratings automatically. 4 and 5 star ratings require manual staff review.

## Review Table

[reviews-received-hover]: ## "Number of reviews received for PRs for this contributor"
[approvals-received-hover]: ## "Number of approvals received for PRs this contributor authored"
[rejections-received-hover]: ## "Number of rejections received for PRs this contributor authored"
[prs-opened-hover]: ## "Number of PRs opened by this contributor"
[issues-created-hover]: ## "Number of issues created by this contributor"

| Contributor | Reviews Received | Approvals Received | Rejections Received | Approvals | Rejections Given | PRs Opened | PRs Merged | Issues Created |
|---|---|---|---|---|---|---|---|---|
| [0hmX](#0hmX) | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| [Abse2001](#Abse2001) | 2 | 2 | 0 | 7 | 0 | 2 | 2 | 0 |
| [Akshat-xe](#Akshat-xe) | 1 | 1 | 0 | 0 | 0 | 8 | 0 | 0 |
| [AnasSarkiz](#AnasSarkiz) | 7 | 7 | 0 | 1 | 0 | 7 | 7 | 0 |
| [areycruzer](#areycruzer) | 5 | 0 | 0 | 0 | 0 | 5 | 0 | 0 |
| [ArtificialXDev](#ArtificialXDev) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [bhatipoglu](#bhatipoglu) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [Billy-22](#Billy-22) | 0 | 0 | 0 | 0 | 0 | 8 | 0 | 0 |
| [cengjunxin411-code](#cengjunxin411-code) | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [cnmcftdh](#cnmcftdh) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [dhruvmakhija2006-tech](#dhruvmakhija2006-tech) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [DrG-ado](#DrG-ado) | 0 | 0 | 0 | 0 | 0 | 7 | 0 | 0 |
| [dRock-Codez](#dRock-Codez) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [espampium-cpu](#espampium-cpu) | 0 | 0 | 0 | 0 | 0 | 6 | 0 | 0 |
| [garvitkaushik-123](#garvitkaushik-123) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [imrishabh18](#imrishabh18) | 0 | 0 | 0 | 3 | 0 | 2 | 0 | 0 |
| [KamalReddy2901](#KamalReddy2901) | 0 | 0 | 0 | 0 | 0 | 10 | 0 | 0 |
| [miodayo](#miodayo) | 1 | 0 | 0 | 0 | 0 | 8 | 0 | 0 |
| [miso466](#miso466) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [MoAccelerator](#MoAccelerator) | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [mohan-bee](#mohan-bee) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [pcbeingused33](#pcbeingused33) | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| [piiiico](#piiiico) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [rushabhcodes](#rushabhcodes) | 6 | 2 | 0 | 0 | 0 | 18 | 4 | 0 |
| [scbrubaker02](#scbrubaker02) | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [seveibar](#seveibar) | 0 | 0 | 0 | 0 | 0 | 2 | 1 | 0 |
| [tscircuitbot](#tscircuitbot) | 0 | 0 | 0 | 0 | 0 | 18 | 17 | 0 |
| [vegetableleaf](#vegetableleaf) | 0 | 0 | 0 | 1 | 0 | 15 | 0 | 0 |
| [wbywby11](#wbywby11) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| [Ynotfound](#Ynotfound) | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 0 |
| [zhangjun19thu](#zhangjun19thu) | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 |
| [ZiJW](#ZiJW) | 0 | 0 | 0 | 0 | 0 | 10 | 0 | 0 |

## Changes by Repository

### [tscircuit/tscircuit](https://github.com/tscircuit/tscircuit)


<details>
<summary>🐌 Tiny Contributions (10)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6884](https://github.com/tscircuit/tscircuit/pull/6884) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3397 to 0.0.3398; no implementation changes. |
| [#6883](https://github.com/tscircuit/tscircuit/pull/6883) | 🐌 Tiny | tscircuitbot | Automated dependency update; no implementation diff is available. |
| [#6881](https://github.com/tscircuit/tscircuit/pull/6881) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3396 to 0.0.3397; no implementation changes are included. |
| [#6880](https://github.com/tscircuit/tscircuit/pull/6880) | 🐌 Tiny | tscircuitbot | Automated update to tscircuit dependencies; no implementation changes are shown. |
| [#6878](https://github.com/tscircuit/tscircuit/pull/6878) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3395 to 0.0.3396; no implementation changes. |
| [#6876](https://github.com/tscircuit/tscircuit/pull/6876) | 🐌 Tiny | tscircuitbot | Automated package version bump from 0.0.3394 to 0.0.3395; no implementation changes. |
| [#6874](https://github.com/tscircuit/tscircuit/pull/6874) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.3393 to 0.0.3394; no implementation changes are included. |
| [#6875](https://github.com/tscircuit/tscircuit/pull/6875) | 🐌 Tiny | tscircuitbot | Updates the tscircuitcli dependency from 0.1.2516 to 0.1.2517; no implementation changes are shown. |
| [#6873](https://github.com/tscircuit/tscircuit/pull/6873) | 🐌 Tiny | tscircuitbot | Automated update of tscircuitcli packages; no implementation diff is available to assess. |
| [#6877](https://github.com/tscircuit/tscircuit/pull/6877) | 🐌 Tiny | tscircuitbot | Automated dependency update; no implementation changes are shown. |

</details>

### [tscircuit/cli](https://github.com/tscircuit/cli)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#6129](https://github.com/tscircuit/cli/pull/6129) | 🐌 Tiny | tscircuitbot | Updates the CLI package version from 0.1.2516 to 0.1.2517; no other changes are shown. |
| [#6125](https://github.com/tscircuit/cli/pull/6125) | 🐌 Tiny | AnasSarkiz | Adds --panel-designs to JLCPCB quote estimates, validates it as a positive integer, forwards the count to the quote estimator, and reports assumed single-design or partial pricing where applicable. |

</details>

### [tscircuit/svg.tscircuit.com](https://github.com/tscircuit/svg.tscircuit.com)


<details>
<summary>🐌 Tiny Contributions (6)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#3136](https://github.com/tscircuit/svg.tscircuit.com/pull/3136) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuit package from 0.0.3396 to 0.0.3397; no implementation changes are shown. |
| [#3135](https://github.com/tscircuit/svg.tscircuit.com/pull/3135) | 🐌 Tiny | tscircuitbot | Updates the tscircuit package version from 0.0.3395 to 0.0.3396; no implementation changes are shown. |
| [#3133](https://github.com/tscircuit/svg.tscircuit.com/pull/3133) | 🐌 Tiny | tscircuitbot | Updates the pinned tscircuit package from 0.0.3393 to 0.0.3394; no implementation changes are included. |
| [#3134](https://github.com/tscircuit/svg.tscircuit.com/pull/3134) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3394 to 0.0.3395; no project implementation changes are shown. |
| [#3132](https://github.com/tscircuit/svg.tscircuit.com/pull/3132) | 🐌 Tiny | tscircuitbot | Updates the tscircuit dependency from 0.0.3392 to 0.0.3393; no implementation changes are shown. |
| [#3121](https://github.com/tscircuit/svg.tscircuit.com/pull/3121) | 🐌 Tiny | seveibar | Adds a datasheet SVGPNG endpoint supporting TSX, file maps, and Circuit JSON, with page selection, manifests, cross-page links, and page metadata. Also adds URL-generation helpers, embedded SVG text handling for PNG rendering, and cache support for datasheet page headers. |

</details>

### [tscircuit/circuit-json-to-jlcpcb-quote](https://github.com/tscircuit/circuit-json-to-jlcpcb-quote)


<details>
<summary>🐌 Tiny Contributions (3)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#46](https://github.com/tscircuit/circuit-json-to-jlcpcb-quote/pull/46) | 🐌 Tiny | tscircuitbot | Updates the package version from 0.0.7 to 0.0.9; no implementation changes are included. |
| [#44](https://github.com/tscircuit/circuit-json-to-jlcpcb-quote/pull/44) | 🐌 Tiny | AnasSarkiz | Updates quote estimation for mixed-design panels, explicit PCB pricing, incomplete BOMs, and assumed single-design counts. Adds validation and partial-total labeling across estimator and web-form output, with focused tests for pricing and assembly edge cases. |
| [#47](https://github.com/tscircuit/circuit-json-to-jlcpcb-quote/pull/47) | 🐌 Tiny | AnasSarkiz | Adds automatic JLCPCB fabrication base and panel-fee estimates for supported customer-panel configurations, removes manual PCB price overrides from the API and web form, and preserves separate assembly pricing. Documents the sampled pricing model and its coverage limits. |

</details>

### [tscircuit/core](https://github.com/tscircuit/core)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#5991](https://github.com/tscircuit/core/pull/5991) | 🐌 Tiny | Abse2001 | Updates generated solder paste for rectangular and rotated-rectangular SMT pads to preserve rounded corners, scaling the corner radius with the paste size and capping it to the paste dimensions. Adds a focused regression assertion for both paste shapes. |

</details>

### [tscircuit/tscircuit-desktop](https://github.com/tscircuit/tscircuit-desktop)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#71](https://github.com/tscircuit/tscircuit-desktop/pull/71) | 🐌 Tiny | Abse2001 | Adds compact animated tooltips to the circuit toolbar, including disabled-state explanations and behavior that hides the Edit Placement tooltip when the action becomes available. This is a focused UI improvement, not a change to tscircuitcore. |

</details>

### [tscircuit/trace-simplification-solver](https://github.com/tscircuit/trace-simplification-solver)

| PR # | Impact | Rating | Contributor | Description |
|------|--------|--------|-------------|-------------|
| [#87](https://github.com/tscircuit/trace-simplification-solver/pull/87) | 🐙 Minor | ⭐⭐ | AnasSarkiz | Fixes trace simplification to respect copper-clearance rules, retain necessary layer-transition vias, and avoid unsafe same-net via merges. The PR adds width-aware geometry checks, bounded shortcut searches, and regression coverage for pad clearance, via preservation, shared-via boundaries, and a full-board routing case. |

<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#88](https://github.com/tscircuit/trace-simplification-solver/pull/88) | 🐌 Tiny | AnasSarkiz | Adds focused solver reproductions for pad-clearance violations, unsafe shared-via merging, and a dropped terminal via, including a full T113-S3 board case. This PR contains tests, fixtures, and snapshots only; it does not implement the fixes described in the PR stack. |
| [#89](https://github.com/tscircuit/trace-simplification-solver/pull/89) | 🐌 Tiny | AnasSarkiz | Improves trace-solver visualization by assigning distinct colors and layer tags to copper segments and obstacles, and adds T113 full-board views showing individual layers, drills, and the captured Inner 1 ground pour. Solver clearance fixes described in the PR belong to stacked PR 87, not this PRs implementation diff. |

</details>

### [tscircuit/docs](https://github.com/tscircuit/docs)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#1098](https://github.com/tscircuit/docs/pull/1098) | 🐌 Tiny | AnasSarkiz | Documents the --panel-designs option in the tsci quote estimate JLCPCB options table, including its meaning and default value. |

</details>

### [tscircuit/circuit-json-to-tscircuit](https://github.com/tscircuit/circuit-json-to-tscircuit)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#242](https://github.com/tscircuit/circuit-json-to-tscircuit/pull/242) | 🐌 Tiny | rushabhcodes | Adds instance-name bindings for selected reusable-footprint text labels and safely serializes literal text, including special characters and newlines, across footprint text converters. Focused tests cover two instances, bound and unbound labels, and round-trip preservation of literal text. |
| [#253](https://github.com/tscircuit/circuit-json-to-tscircuit/pull/253) | 🐌 Tiny | rushabhcodes | Adds a focused failing reproduction for generated reusable TSX footprints that ignore explicit reference-text bindings, with assertions for silkscreen, fabrication, and copper labels across two named instances. No implementation fix is included; the separate LMG342X snapshot refresh is stated to reflect unchanged converter output. |

</details>

### [tscircuit/kicad-to-circuit-json](https://github.com/tscircuit/kicad-to-circuit-json)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Contributor | Description |
|------|--------|-------------|-------------|
| [#409](https://github.com/tscircuit/kicad-to-circuit-json/pull/409) | 🐌 Tiny | rushabhcodes | Fixes standalone KiCad footprint conversion so parsed reference fields and variables retain instance-reference bindings, while ordinary Circuit JSON text remains concrete. Adds focused binding tests and enables the previously failing reference-variable test. |
| [#433](https://github.com/tscircuit/kicad-to-circuit-json/pull/433) | 🐌 Tiny | rushabhcodes | Adds a focused KiCad footprint fixture and tests reproducing unresolved reference variables in fabrication labels; it does not fix the conversion. Also normalizes a TypeScript union for formatting. |

</details>

## Changes by Contributor

### [tscircuitbot](https://github.com/tscircuitbot)


<details>
<summary>🐌 Tiny Contributions (17)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6884](https://github.com/tscircuit/tscircuit/pull/6884) | 🐌 Tiny | Automated package version bump from 0.0.3397 to 0.0.3398; no implementation changes. |
| [#6883](https://github.com/tscircuit/tscircuit/pull/6883) | 🐌 Tiny | Automated dependency update; no implementation diff is available. |
| [#6881](https://github.com/tscircuit/tscircuit/pull/6881) | 🐌 Tiny | Updates the package version from 0.0.3396 to 0.0.3397; no implementation changes are included. |
| [#6880](https://github.com/tscircuit/tscircuit/pull/6880) | 🐌 Tiny | Automated update to tscircuit dependencies; no implementation changes are shown. |
| [#6878](https://github.com/tscircuit/tscircuit/pull/6878) | 🐌 Tiny | Automated package version bump from 0.0.3395 to 0.0.3396; no implementation changes. |
| [#6876](https://github.com/tscircuit/tscircuit/pull/6876) | 🐌 Tiny | Automated package version bump from 0.0.3394 to 0.0.3395; no implementation changes. |
| [#6874](https://github.com/tscircuit/tscircuit/pull/6874) | 🐌 Tiny | Updates the package version from 0.0.3393 to 0.0.3394; no implementation changes are included. |
| [#6875](https://github.com/tscircuit/tscircuit/pull/6875) | 🐌 Tiny | Updates the tscircuitcli dependency from 0.1.2516 to 0.1.2517; no implementation changes are shown. |
| [#6873](https://github.com/tscircuit/tscircuit/pull/6873) | 🐌 Tiny | Automated update of tscircuitcli packages; no implementation diff is available to assess. |
| [#6877](https://github.com/tscircuit/tscircuit/pull/6877) | 🐌 Tiny | Automated dependency update; no implementation changes are shown. |
| [#6129](https://github.com/tscircuit/cli/pull/6129) | 🐌 Tiny | Updates the CLI package version from 0.1.2516 to 0.1.2517; no other changes are shown. |
| [#3136](https://github.com/tscircuit/svg.tscircuit.com/pull/3136) | 🐌 Tiny | Updates the pinned tscircuit package from 0.0.3396 to 0.0.3397; no implementation changes are shown. |
| [#3135](https://github.com/tscircuit/svg.tscircuit.com/pull/3135) | 🐌 Tiny | Updates the tscircuit package version from 0.0.3395 to 0.0.3396; no implementation changes are shown. |
| [#3133](https://github.com/tscircuit/svg.tscircuit.com/pull/3133) | 🐌 Tiny | Updates the pinned tscircuit package from 0.0.3393 to 0.0.3394; no implementation changes are included. |
| [#3134](https://github.com/tscircuit/svg.tscircuit.com/pull/3134) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3394 to 0.0.3395; no project implementation changes are shown. |
| [#3132](https://github.com/tscircuit/svg.tscircuit.com/pull/3132) | 🐌 Tiny | Updates the tscircuit dependency from 0.0.3392 to 0.0.3393; no implementation changes are shown. |
| [#46](https://github.com/tscircuit/circuit-json-to-jlcpcb-quote/pull/46) | 🐌 Tiny | Updates the package version from 0.0.7 to 0.0.9; no implementation changes are included. |

</details>

### [Abse2001](https://github.com/Abse2001)


<details>
<summary>🐌 Tiny Contributions (2)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#5991](https://github.com/tscircuit/core/pull/5991) | 🐌 Tiny | Updates generated solder paste for rectangular and rotated-rectangular SMT pads to preserve rounded corners, scaling the corner radius with the paste size and capping it to the paste dimensions. Adds a focused regression assertion for both paste shapes. |
| [#71](https://github.com/tscircuit/tscircuit-desktop/pull/71) | 🐌 Tiny | Adds compact animated tooltips to the circuit toolbar, including disabled-state explanations and behavior that hides the Edit Placement tooltip when the action becomes available. This is a focused UI improvement, not a change to tscircuitcore. |

</details>

### [AnasSarkiz](https://github.com/AnasSarkiz)

| PRs # | Impact | Rating | Description |
|------|--------|--------|-------------|
| [#87](https://github.com/tscircuit/trace-simplification-solver/pull/87) | 🐙 Minor | ⭐⭐ | Fixes trace simplification to respect copper-clearance rules, retain necessary layer-transition vias, and avoid unsafe same-net via merges. The PR adds width-aware geometry checks, bounded shortcut searches, and regression coverage for pad clearance, via preservation, shared-via boundaries, and a full-board routing case. |

<details>
<summary>🐌 Tiny Contributions (6)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#6125](https://github.com/tscircuit/cli/pull/6125) | 🐌 Tiny | Adds --panel-designs to JLCPCB quote estimates, validates it as a positive integer, forwards the count to the quote estimator, and reports assumed single-design or partial pricing where applicable. |
| [#1098](https://github.com/tscircuit/docs/pull/1098) | 🐌 Tiny | Documents the --panel-designs option in the tsci quote estimate JLCPCB options table, including its meaning and default value. |
| [#88](https://github.com/tscircuit/trace-simplification-solver/pull/88) | 🐌 Tiny | Adds focused solver reproductions for pad-clearance violations, unsafe shared-via merging, and a dropped terminal via, including a full T113-S3 board case. This PR contains tests, fixtures, and snapshots only; it does not implement the fixes described in the PR stack. |
| [#89](https://github.com/tscircuit/trace-simplification-solver/pull/89) | 🐌 Tiny | Improves trace-solver visualization by assigning distinct colors and layer tags to copper segments and obstacles, and adds T113 full-board views showing individual layers, drills, and the captured Inner 1 ground pour. Solver clearance fixes described in the PR belong to stacked PR 87, not this PRs implementation diff. |
| [#44](https://github.com/tscircuit/circuit-json-to-jlcpcb-quote/pull/44) | 🐌 Tiny | Updates quote estimation for mixed-design panels, explicit PCB pricing, incomplete BOMs, and assumed single-design counts. Adds validation and partial-total labeling across estimator and web-form output, with focused tests for pricing and assembly edge cases. |
| [#47](https://github.com/tscircuit/circuit-json-to-jlcpcb-quote/pull/47) | 🐌 Tiny | Adds automatic JLCPCB fabrication base and panel-fee estimates for supported customer-panel configurations, removes manual PCB price overrides from the API and web form, and preserves separate assembly pricing. Documents the sampled pricing model and its coverage limits. |

</details>

### [rushabhcodes](https://github.com/rushabhcodes)


<details>
<summary>🐌 Tiny Contributions (4)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#242](https://github.com/tscircuit/circuit-json-to-tscircuit/pull/242) | 🐌 Tiny | Adds instance-name bindings for selected reusable-footprint text labels and safely serializes literal text, including special characters and newlines, across footprint text converters. Focused tests cover two instances, bound and unbound labels, and round-trip preservation of literal text. |
| [#253](https://github.com/tscircuit/circuit-json-to-tscircuit/pull/253) | 🐌 Tiny | Adds a focused failing reproduction for generated reusable TSX footprints that ignore explicit reference-text bindings, with assertions for silkscreen, fabrication, and copper labels across two named instances. No implementation fix is included; the separate LMG342X snapshot refresh is stated to reflect unchanged converter output. |
| [#409](https://github.com/tscircuit/kicad-to-circuit-json/pull/409) | 🐌 Tiny | Fixes standalone KiCad footprint conversion so parsed reference fields and variables retain instance-reference bindings, while ordinary Circuit JSON text remains concrete. Adds focused binding tests and enables the previously failing reference-variable test. |
| [#433](https://github.com/tscircuit/kicad-to-circuit-json/pull/433) | 🐌 Tiny | Adds a focused KiCad footprint fixture and tests reproducing unresolved reference variables in fabrication labels; it does not fix the conversion. Also normalizes a TypeScript union for formatting. |

</details>

### [seveibar](https://github.com/seveibar)


<details>
<summary>🐌 Tiny Contributions (1)</summary>

| PR # | Impact | Description |
|------|--------|-------------|
| [#3121](https://github.com/tscircuit/svg.tscircuit.com/pull/3121) | 🐌 Tiny | Adds a datasheet SVGPNG endpoint supporting TSX, file maps, and Circuit JSON, with page selection, manifests, cross-page links, and page metadata. Also adds URL-generation helpers, embedded SVG text handling for PNG rendering, and cache support for datasheet page headers. |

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
